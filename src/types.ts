export type TunnelMode = "off" | "quick" | "named" | "external";
export type TunnelProtocol = "auto" | "http2" | "quic";
export type TunnelRuntimeState = "stopped" | "starting" | "running" | "error";

export interface TunnelConfigInput {
  readonly mode: TunnelMode;
  readonly namedToken?: string;
  readonly namedHostname?: string;
  readonly externalUrl?: string;
  readonly autoStart?: boolean;
  readonly protocol?: TunnelProtocol;
}

export interface TunnelStatus {
  readonly mode: TunnelMode;
  readonly status: TunnelRuntimeState;
  readonly publicUrl: string | null;
  readonly namedHostname: string | null;
  readonly externalUrl: string | null;
  readonly hasNamedToken: boolean;
  readonly autoStart: boolean;
  readonly protocol: TunnelProtocol;
  readonly activeProtocol: string | null;
  readonly pid: number | null;
  readonly readyConnections: number | null;
  readonly lastError: string | null;
  readonly cloudflaredAvailable: boolean;
  readonly cloudflaredVersion: string | null;
  readonly cloudflaredPath: string | null;
  readonly deviceSlug: string;
  readonly suggestedHostname: string;
}

export interface AccessKeyStatus {
  readonly enabled: boolean;
  readonly configured: boolean;
  readonly envOverrideActive: boolean;
  readonly updatedAt: string | null;
}

export interface AccessKeyConfigureInput {
  readonly enabled?: boolean;
  readonly customKey?: string;
  readonly generate?: boolean;
  readonly clear?: boolean;
}

export interface AccessKeyConfigureResult {
  readonly status: AccessKeyStatus;
  readonly generatedKey: string | null;
}

export type EntryKind = "feishu" | "webhook" | "telegram" | "slack";
export type EntryPhase = "accepted" | "question" | "result" | "failed";
export type EntryFieldType = "text" | "password" | "select" | "number" | "boolean" | "textarea";

export interface EntryField {
  readonly name: string;
  readonly label: string;
  readonly type: EntryFieldType;
  readonly required?: boolean;
  readonly secret?: boolean;
  readonly default?: unknown;
  readonly options?: ReadonlyArray<string>;
  readonly min?: number;
  readonly max?: number;
  readonly placeholder?: string;
  readonly help?: string;
}

export interface EntrySchema {
  readonly name: EntryKind;
  readonly label: string;
  readonly description: string;
  readonly supportsWs: boolean;
  readonly fields: ReadonlyArray<EntryField>;
}

export interface EntryConnection {
  readonly id: string;
  readonly kind: EntryKind;
  readonly name: string;
  readonly enabled: boolean;
  readonly projectId: string | null;
  readonly providerInstanceId: string | null;
  readonly model: string | null;
  readonly config: Record<string, unknown>;
  readonly hasSecret: boolean;
  readonly webhookUrl: string;
  readonly runsPerHour: number;
  readonly runtimeStatus?: string;
  readonly createdAt: number;
  readonly updatedAt: number;
}

export interface StoredEntryConnection extends EntryConnection {
  readonly secretHash: string;
}

export interface EntryCreateInput {
  readonly kind: EntryKind;
  readonly name: string;
  readonly projectId?: string | null;
  readonly providerInstanceId?: string | null;
  readonly model?: string | null;
  readonly config?: Record<string, unknown>;
  readonly runsPerHour?: number;
}

export interface EntryCreateResult {
  readonly entry: EntryConnection;
  readonly secret: string | null;
}

export interface EntryUpdateInput {
  readonly id: string;
  readonly name?: string;
  readonly enabled?: boolean;
  readonly projectId?: string | null;
  readonly providerInstanceId?: string | null;
  readonly model?: string | null;
  readonly config?: Record<string, unknown>;
  readonly runsPerHour?: number;
}

export interface EntryTrigger {
  readonly id: string;
  readonly connectionId: string;
  readonly kind: EntryKind;
  readonly dedupKey: string;
  readonly state: string;
  readonly reason: string | null;
  readonly threadId: string | null;
  readonly runId: string | null;
  readonly sourceRef: string | null;
  readonly instruction: string | null;
  readonly materials: string | null;
  readonly createdAt: number;
  readonly updatedAt: number;
}

export interface EntryDelivery {
  readonly id: string;
  readonly connectionId: string;
  readonly triggerId: string;
  readonly phase: EntryPhase;
  readonly state: string;
  readonly attempts: number;
  readonly receipt: string | null;
  readonly lastError: string | null;
  readonly payloadJson: string | null;
  readonly createdAt: number;
  readonly updatedAt: number;
}

export interface EnqueueTriggerInput {
  readonly id: string;
  readonly connectionId: string;
  readonly kind: EntryKind;
  readonly dedupKey: string;
  readonly state: string;
  readonly reason: string | null;
  readonly threadId: string | null;
  readonly runId: string | null;
  readonly sourceRef: string | null;
  readonly instruction: string | null;
  readonly materials: string | null;
  readonly runsPerHour: number;
}

export interface EnqueueTriggerResult {
  readonly trigger: EntryTrigger;
  readonly added: boolean;
  readonly rateLimited: boolean;
}

export interface T3ProjectSummary {
  readonly projectId: string;
  readonly title: string;
  readonly workspaceRoot: string;
  readonly defaultModelSelection?: T3ModelSelection | null;
}

export interface T3ProviderModel {
  readonly slug: string;
  readonly name: string;
  readonly shortName?: string;
  readonly isDefault?: boolean;
}

export interface T3ProviderSummary {
  readonly instanceId: string;
  readonly driver: string;
  readonly displayName?: string | null;
  readonly enabled: boolean;
  readonly installed: boolean;
  readonly status: string;
  readonly auth?: { readonly label?: string } | null;
  readonly models: ReadonlyArray<T3ProviderModel>;
}

export interface T3ModelSelection {
  readonly instanceId: string;
  readonly model: string;
  readonly options?: ReadonlyArray<{ readonly id: string; readonly value: unknown }>;
}

export interface T3ThreadSummary {
  readonly id: string;
  readonly projectId: string;
  readonly title: string;
  readonly updatedAt?: string;
}

export interface T3ThreadRun {
  readonly id: string;
  readonly ordinal: number;
  readonly status: string;
  readonly errorMessage?: string | null;
}

export interface T3ConversationMessage {
  readonly id: string;
  readonly role: string;
  readonly text: string;
  readonly runId?: string | null;
  readonly createdAt?: string;
}

export interface T3TurnItem {
  readonly id: string;
  readonly type: string;
  readonly runId?: string | null;
  readonly text?: string | null;
  readonly label?: string | null;
  readonly toolName?: string | null;
  readonly status?: string | null;
  readonly [key: string]: unknown;
}

export interface T3ThreadProjection {
  readonly thread: T3ThreadSummary;
  readonly runs: ReadonlyArray<T3ThreadRun>;
  readonly messages: ReadonlyArray<T3ConversationMessage>;
  readonly turnItems: ReadonlyArray<T3TurnItem>;
}

export interface T3DomainEvent {
  readonly type: string;
  readonly threadId: string;
  readonly payload: Record<string, unknown>;
}

export interface RawAttachmentInput {
  readonly name: string;
  readonly mimeType: string;
  readonly bytes: Uint8Array;
  readonly isImage: boolean;
}

export type RuntimeMode = "approval-required" | "full-access" | "auto-accept-edits";

export interface StartOrContinueInput {
  readonly projectId?: string | null;
  readonly threadId?: string | null;
  readonly title?: string;
  readonly prompt: string;
  readonly rawAttachments?: ReadonlyArray<RawAttachmentInput>;
  readonly requestedHarness?: string | null;
  readonly requestedModel?: string | null;
  readonly effort?: string | null;
  readonly runtimeMode?: RuntimeMode;
  readonly interactionMode?: "default" | "plan";
  readonly sendMode?: "auto" | "queue" | "steer" | "restart";
  readonly freshContext?: boolean;
}

export interface StartOrContinueResult {
  readonly threadId: string;
  readonly runId: string | null;
  readonly projectId: string;
  readonly workspaceRoot: string;
  readonly providerInstanceId: string;
  readonly model: string;
}

export interface T3DiscoveryStatus {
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

export type ProviderApprovalDecision = "accept" | "acceptForSession" | "decline" | "cancel";

export interface ProviderApprovalOption {
  readonly decision: ProviderApprovalDecision;
  readonly label: string;
  readonly warning?: string;
}

export interface UserInputQuestionOption {
  readonly label: string;
  readonly description: string;
  readonly value?: string;
  readonly preview?: string;
}

export interface UserInputQuestion {
  readonly id: string;
  readonly header: string;
  readonly question: string;
  readonly options: ReadonlyArray<UserInputQuestionOption>;
  readonly multiSelect?: boolean;
  readonly minSelections?: number;
  readonly allowCustomAnswer?: boolean;
}

export interface T3Bridge {
  getDiscoveryStatus(): Promise<T3DiscoveryStatus>;
  listProjects(): Promise<ReadonlyArray<T3ProjectSummary>>;
  createProject?(input: {
    readonly title: string;
    readonly workspaceRoot: string;
  }): Promise<T3ProjectSummary>;
  resolveProject(projectIdOrName?: string | null): Promise<T3ProjectSummary>;
  listProviders(refresh?: boolean): Promise<ReadonlyArray<T3ProviderSummary>>;
  resolveModelSelection(input: {
    readonly requestedHarness?: string | null;
    readonly requestedModel?: string | null;
    readonly effort?: string | null;
  }): Promise<T3ModelSelection>;
  listThreads(projectId?: string | null): Promise<ReadonlyArray<T3ThreadSummary>>;
  getThreadProjection(threadId: string): Promise<T3ThreadProjection>;
  startOrContinueThread(input: StartOrContinueInput): Promise<StartOrContinueResult>;
  respondToRuntimeRequest(input: {
    readonly threadId: string;
    readonly requestId: string;
    readonly decision?: unknown;
    readonly feedback?: string;
    readonly answers?: Record<string, unknown>;
  }): Promise<void>;
  dismissUserInput(input: { readonly threadId: string; readonly requestId: string }): Promise<void>;
  interruptThread(threadId: string): Promise<void>;
  forceStopThread(threadId: string): Promise<void>;
  watchThread(threadId: string): Promise<void>;
  onDomainEvent(listener: (event: T3DomainEvent) => void): () => void;
}
