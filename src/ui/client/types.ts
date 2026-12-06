export interface T3Status {
  readonly configuredOrigin: string | null;
  readonly discoveredOrigin: string | null;
  readonly effectiveOrigin: string | null;
  readonly serverVersion: string | null;
  readonly pid: number | null;
  readonly connected: boolean;
  readonly authenticated: boolean;
  readonly paired: boolean;
  readonly authPolicy: string | null;
  readonly lastError: string | null;
  readonly projectCount: number;
  readonly providerCount: number;
}

export interface TunnelStatus {
  readonly mode: "off" | "quick" | "named" | "external";
  readonly status: string;
  readonly publicUrl: string | null;
  readonly namedHostname: string | null;
  readonly externalUrl: string | null;
  readonly hasNamedToken: boolean;
  readonly protocol: "auto" | "http2" | "quic";
  readonly activeProtocol: string | null;
  readonly autoStart: boolean;
  readonly readyConnections: number | null;
  readonly cloudflaredAvailable: boolean;
  readonly cloudflaredVersion: string | null;
  readonly lastError: string | null;
  readonly deviceSlug?: string;
  readonly suggestedHostname?: string;
}

export interface AccessKeyStatus {
  readonly enabled: boolean;
  readonly hasKey: boolean;
  readonly envOverrideActive: boolean;
}

export interface ServiceStatus {
  readonly installed: boolean;
  readonly running: boolean;
  readonly manager: string;
  readonly pid: number | null;
  readonly cliInstalled: boolean;
  readonly cliPath: string | null;
  readonly unitPath?: string | null;
}

export interface ProjectSummary {
  readonly projectId: string;
  readonly title: string;
  readonly workspaceRoot: string;
}

export interface ProviderSummary {
  readonly instanceId: string;
  readonly displayName?: string;
  readonly driver: string;
  readonly status: string;
}

export interface ReinsStatusResponse {
  readonly proxyOrigin: string;
  readonly t3: T3Status;
  readonly tunnel: TunnelStatus;
  readonly accessKey: AccessKeyStatus;
  readonly service: ServiceStatus | null;
  readonly projects: ProjectSummary[];
  readonly providers: ProviderSummary[];
}

export interface SetupGuidesResponse {
  readonly cloudflare: {
    readonly defaultAiPrompt: string;
    readonly modes: ReadonlyArray<{
      readonly id: "quick" | "named_dashboard" | "named_cli" | "external";
      readonly label: string;
      readonly badge: string;
    }>;
  };
  readonly feishu: {
    readonly permissionsJson: string;
    readonly eventKeys: ReadonlyArray<{ readonly key: string; readonly note: string }>;
    readonly commandCheatsheet: ReadonlyArray<{ readonly cmd: string; readonly desc: string }>;
    readonly defaultAiPrompt: string;
  };
}

export interface EntryFieldSchema {
  readonly name: string;
  readonly label: string;
  readonly type: "text" | "password" | "number" | "select" | "textarea";
  readonly placeholder?: string;
  readonly help?: string;
  readonly default?: string | number;
  readonly options?: string[];
}

export interface EntrySchema {
  readonly name: string;
  readonly label: string;
  readonly fields: EntryFieldSchema[];
}

export interface EntryItem {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
  readonly enabled: boolean;
  readonly runtimeStatus?: string;
  readonly webhookUrl: string;
  readonly projectId?: string | null;
  readonly providerInstanceId?: string | null;
}

export interface EntryInspectResponse {
  readonly triggers: unknown[];
  readonly deliveries: unknown[];
}

export interface EntrySimulateResponse {
  readonly plan: unknown;
  readonly card: unknown;
}
