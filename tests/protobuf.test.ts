import { describe, expect, it } from "vitest";
import { frameHeader, marshalPbFrame, unmarshalPbFrame } from "../src/entries/feishu/protobuf.ts";

describe("feishu protobuf pbbp2.Frame", () => {
  it("round-trips 64-bit seqId/logId, headers, payload metadata, and binary payload", () => {
    const payload = new TextEncoder().encode(JSON.stringify({ hello: "world", count: 42 }));
    const encoded = marshalPbFrame({
      seqId: 9007199254740993n,
      logId: 123456789012345678n,
      service: 33554433,
      method: 1,
      headers: [
        { key: "type", value: "event" },
        { key: "message_id", value: "msg_abc123" },
      ],
      payloadEncoding: "utf8",
      payloadType: "json",
      payload,
      logIdNew: "log-new-999",
    });

    const decoded = unmarshalPbFrame(encoded);
    expect(decoded.seqId).toBe(9007199254740993n);
    expect(decoded.logId).toBe(123456789012345678n);
    expect(decoded.service).toBe(33554433);
    expect(decoded.method).toBe(1);
    expect(frameHeader(decoded, "type")).toBe("event");
    expect(frameHeader(decoded, "message_id")).toBe("msg_abc123");
    expect(frameHeader(decoded, "missing")).toBe("");
    expect(decoded.payloadEncoding).toBe("utf8");
    expect(decoded.payloadType).toBe("json");
    expect(decoded.logIdNew).toBe("log-new-999");
    expect(new TextDecoder().decode(decoded.payload)).toBe(new TextDecoder().decode(payload));
  });

  it("encodes wsResponse ACK data as base64 UTF-8 JSON inside protobuf payload", () => {
    const ackDataBytes = new TextEncoder().encode(JSON.stringify({ toast: { content: "ok" } }));
    const responsePayload = {
      code: 200,
      headers: { biz: "openreins" },
      data: Buffer.from(ackDataBytes).toString("base64"),
    };
    const ackFrame = marshalPbFrame({
      seqId: 7n,
      logId: 8n,
      service: 1,
      method: 1,
      headers: [{ key: "biz_rt", value: "3" }],
      payload: new TextEncoder().encode(JSON.stringify(responsePayload)),
    });

    const parsedFrame = unmarshalPbFrame(ackFrame);
    const json = JSON.parse(new TextDecoder().decode(parsedFrame.payload)) as {
      code: number;
      headers: Record<string, string>;
      data: string;
    };
    expect(json.code).toBe(200);
    expect(json.headers).toEqual({ biz: "openreins" });
    expect(Buffer.from(json.data, "base64").toString("utf8")).toBe('{"toast":{"content":"ok"}}');
  });
});
