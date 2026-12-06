// @effect-diagnostics globalFetch:off globalDate:off globalTimers:off nodeBuiltinImport:off -- Feishu protocol client runs over native WebSocket outside Effect fibers
import { frameHeader, marshalPbFrame, unmarshalPbFrame, type PbFrame } from "./protobuf.ts";

export interface FeishuWSResponse {
  readonly code: number;
  readonly headers?: Record<string, string>;
  readonly data?: Uint8Array;
}

export type FeishuWSEventHandler = (
  msgType: string,
  payload: Uint8Array,
) => Promise<FeishuWSResponse | null>;

interface EndpointResponse {
  readonly code?: number;
  readonly msg?: string;
  readonly data?: {
    readonly URL?: string;
    readonly ClientConfig?: {
      readonly PingInterval?: number;
    };
  };
}

const FEISHU_WS_ENDPOINT = "https://open.feishu.cn/callback/ws/endpoint";

export class FeishuWSClient {
  private readonly appId: string;
  private readonly appSecret: string;
  private readonly onEvent: FeishuWSEventHandler;
  private readonly onConnect: (() => void) | undefined;
  private readonly onStatus: ((status: string) => void) | undefined;
  private stopped = false;
  private ws: WebSocket | null = null;
  private seq = 1n;
  private lastRecvAt = 0;

  constructor(opts: {
    readonly appId: string;
    readonly appSecret: string;
    readonly onEvent: FeishuWSEventHandler;
    readonly onConnect?: () => void;
    readonly onStatus?: (status: string) => void;
  }) {
    this.appId = opts.appId;
    this.appSecret = opts.appSecret;
    this.onEvent = opts.onEvent;
    this.onConnect = opts.onConnect;
    this.onStatus = opts.onStatus;
  }

  start(): void {
    void this.runLoop();
  }

  stop(): void {
    this.stopped = true;
    this.onStatus?.("stopped");
    if (this.ws) {
      try {
        this.ws.close(1000, "stopped");
      } catch {
        // Ignore close errors during teardown.
      }
      this.ws = null;
    }
  }

  private async runLoop(): Promise<void> {
    let backoffMs = 2_000;
    while (!this.stopped) {
      try {
        this.onStatus?.("connecting");
        const { wsUrl, serviceId, pingSec } = await this.fetchEndpoint();
        if (this.stopped) return;
        backoffMs = 2_000;
        await this.serveSession(wsUrl, serviceId, pingSec);
      } catch (error) {
        if (this.stopped) return;
        const msg = error instanceof Error ? error.message : String(error);
        this.onStatus?.(`reconnecting: ${msg}`);
        await sleepMs(backoffMs);
        backoffMs = Math.min(backoffMs * 2, 20_000);
        continue;
      }
      if (!this.stopped) {
        await sleepMs(1_000);
      }
    }
  }

  private async fetchEndpoint(): Promise<{
    readonly wsUrl: string;
    readonly serviceId: number;
    readonly pingSec: number;
  }> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    try {
      const resp = await fetch(FEISHU_WS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          locale: "zh",
        },
        body: JSON.stringify({ AppID: this.appId, AppSecret: this.appSecret }),
        signal: controller.signal,
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const parsed = (await resp.json()) as EndpointResponse;
      if (parsed.code !== 0 || !parsed.data?.URL) {
        throw new Error(`Feishu ws endpoint error ${parsed.code ?? -1}: ${parsed.msg ?? "empty"}`);
      }
      const u = new URL(parsed.data.URL);
      const serviceId = Number.parseInt(u.searchParams.get("service_id") ?? "0", 10) || 0;
      const pingSec = parsed.data.ClientConfig?.PingInterval || 90;
      return {
        wsUrl: parsed.data.URL,
        serviceId,
        pingSec,
      };
    } finally {
      clearTimeout(timer);
    }
  }

  private serveSession(wsUrl: string, serviceId: number, pingSec: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const socket = new WebSocket(wsUrl);
      socket.binaryType = "arraybuffer";
      this.ws = socket;
      this.lastRecvAt = Date.now();

      const pingIntervalSec = Math.min(Math.max(pingSec, 15), 30);
      const pingMs = pingIntervalSec * 1_000;
      const idleTimeoutMs = (pingIntervalSec * 2 + 20) * 1_000;
      let pingTimer: ReturnType<typeof setInterval> | null = null;
      let settled = false;

      const cleanup = () => {
        if (pingTimer) {
          clearInterval(pingTimer);
          pingTimer = null;
        }
        if (this.ws === socket) {
          this.ws = null;
        }
      };

      const finish = (err?: Error) => {
        if (settled) return;
        settled = true;
        cleanup();
        if (err) reject(err);
        else resolve();
      };

      socket.addEventListener("open", () => {
        if (this.stopped) {
          socket.close(1000, "stopped");
          return;
        }
        this.lastRecvAt = Date.now();
        this.onStatus?.("connected");
        this.onConnect?.();

        pingTimer = setInterval(() => {
          if (this.stopped || socket.readyState !== WebSocket.OPEN) return;
          if (Date.now() - this.lastRecvAt > idleTimeoutMs) {
            try {
              socket.close(4000, "read watchdog timeout");
            } catch {
              // Ignore.
            }
            return;
          }
          this.seq += 1n;
          const pingFrame = marshalPbFrame({
            seqId: this.seq,
            service: serviceId,
            method: 0,
            headers: [{ key: "type", value: "ping" }],
          });
          try {
            socket.send(pingFrame);
          } catch {
            try {
              socket.close(4001, "ping failed");
            } catch {
              // Ignore.
            }
          }
        }, pingMs);
      });

      socket.addEventListener("message", (event) => {
        this.lastRecvAt = Date.now();
        void this.handleMessage(socket, event.data);
      });

      socket.addEventListener("error", () => {
        this.onStatus?.("error");
        finish(new Error("Feishu WebSocket error"));
      });

      socket.addEventListener("close", () => {
        if (!this.stopped) {
          this.onStatus?.("disconnected");
        }
        finish();
      });
    });
  }

  private async handleMessage(socket: WebSocket, raw: unknown): Promise<void> {
    let bytes: Uint8Array;
    if (raw instanceof ArrayBuffer) {
      bytes = new Uint8Array(raw);
    } else if (ArrayBuffer.isView(raw)) {
      bytes = new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
    } else if (typeof raw === "string") {
      bytes = new TextEncoder().encode(raw);
    } else {
      return;
    }

    let frame: PbFrame;
    try {
      frame = unmarshalPbFrame(bytes);
    } catch {
      return;
    }

    if (frame.method === 0) {
      return;
    }

    if (frame.method === 1) {
      const msgType = frameHeader(frame, "type");
      const startMs = Date.now();
      let ack: FeishuWSResponse = { code: 200 };
      try {
        const res = await this.onEvent(msgType, frame.payload);
        if (res) ack = res;
      } catch {
        ack = { code: 500 };
      }
      const elapsedMs = Date.now() - startMs;
      const responsePayload: Record<string, unknown> = {
        code: ack.code,
        ...(ack.headers ? { headers: ack.headers } : {}),
        ...(ack.data && ack.data.length > 0
          ? { data: Buffer.from(ack.data).toString("base64") }
          : {}),
      };
      const reply = marshalPbFrame({
        seqId: frame.seqId,
        logId: frame.logId,
        service: frame.service,
        method: frame.method,
        headers: [...frame.headers, { key: "biz_rt", value: String(elapsedMs) }],
        payload: new TextEncoder().encode(JSON.stringify(responsePayload)),
      });
      if (socket.readyState === WebSocket.OPEN) {
        try {
          socket.send(reply);
        } catch {
          // Ignore send failure on closing socket.
        }
      }
    }
  }
}

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
