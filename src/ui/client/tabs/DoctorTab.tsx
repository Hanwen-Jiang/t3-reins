import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { CodeBlock } from "@/components/ui/code-block-clean";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { apiJson } from "../api";
import { toast } from "../components/ToastHost";
import { UI_TEXT, type Locale } from "../i18n";
import type { EntryItem, ReinsStatusResponse } from "../types";

export interface DoctorTabProps {
  readonly locale: Locale;
  readonly status: ReinsStatusResponse | null;
  readonly entries: EntryItem[];
  readonly onReload: () => Promise<void>;
}

interface LogsResponse {
  readonly logOutPath: string;
  readonly logErrPath: string;
  readonly stdout: string;
  readonly stderr: string;
}

export function DoctorTab({ locale, status, entries, onReload }: DoctorTabProps) {
  const td = UI_TEXT[locale].doctor;
  const cancelLabel = UI_TEXT[locale].connect.cancel;
  const svc = status?.service;

  const [logsText, setLogsText] = useState<string>(td.logsInit);
  const [hasLoadedLogs, setHasLoadedLogs] = useState(false);
  const [uninstallOpen, setUninstallOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function loadLogs(notify = false) {
    try {
      const logs = await apiJson<LogsResponse>("/api/reins/service/logs");
      setLogsText(
        `=== stdout (${logs.logOutPath}) ===\n${logs.stdout || "(empty)"}\n\n=== stderr (${logs.logErrPath}) ===\n${logs.stderr || "(empty)"}`,
      );
      setHasLoadedLogs(true);
      if (notify) toast.success(td.logsUpdated);
    } catch (err) {
      if (notify) toast.error("Failed", { description: err instanceof Error ? err.message : String(err) });
    }
  }

  useEffect(() => {
    void loadLogs(false);
  }, []);

  useEffect(() => {
    if (!hasLoadedLogs) setLogsText(td.logsInit);
  }, [locale, hasLoadedLogs, td.logsInit]);

  async function installService() {
    setBusy(true);
    try {
      await apiJson("/api/reins/service/install", { method: "POST", body: "{}" });
      toast.success(td.installToast);
      setTimeout(() => void onReload(), 900);
    } catch (err) {
      toast.error("Failed", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setBusy(false);
    }
  }

  async function restartService() {
    setBusy(true);
    try {
      await apiJson("/api/reins/service/restart", { method: "POST", body: "{}" });
      toast.success(td.restartToast);
      setTimeout(() => void onReload(), 1200);
    } catch (err) {
      toast.error("Failed", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setBusy(false);
    }
  }

  async function uninstallService() {
    await apiJson("/api/reins/service/uninstall", { method: "POST", body: "{}" });
    toast(td.uninstallToast);
    setTimeout(() => void onReload(), 800);
  }

  const activeEntries = entries.filter((e) => e.enabled).length;

  return (
    <div className="reins-stack">
      <Card>
        <CardHeader
          title={td.healthTitle}
          titleAs="h2"
          description={td.healthDesc}
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void onReload().then(() => toast.success(td.recheckToast))}
            >
              {td.recheck}
            </Button>
          }
        />
        <CardContent>
          <div className="reins-kv-grid">
            <div className="reins-kv-box">
              <div className="reins-kv-top">
                <span className="reins-kv-label">{td.proxyLabel}</span>
                <Badge size="sm" tone="success" dot>
                  {td.proxyOnline}
                </Badge>
              </div>
              <span className="reins-kv-val reins-mono">{status?.proxyOrigin || "—"}</span>
            </div>
            <div className="reins-kv-box">
              <div className="reins-kv-top">
                <span className="reins-kv-label">{td.rpcLabel}</span>
                <Badge size="sm" tone={status?.t3.connected ? "success" : "warning"} dot>
                  {status?.t3.connected ? td.rpcConnected : td.rpcDisconnected}
                </Badge>
              </div>
              <span className="reins-kv-val reins-mono">{status?.t3.effectiveOrigin || td.rpcMissing}</span>
            </div>
            <div className="reins-kv-box">
              <div className="reins-kv-top">
                <span className="reins-kv-label">{td.tunnelLabel}</span>
                <Badge size="sm" tone={status?.tunnel.status === "running" ? "success" : "neutral"} dot>
                  {status?.tunnel.mode || "off"} · {status?.tunnel.status || "stopped"}
                </Badge>
              </div>
              <span className="reins-kv-val reins-mono">{status?.tunnel.publicUrl || td.tunnelLocalOnly}</span>
            </div>
            <div className="reins-kv-box">
              <div className="reins-kv-top">
                <span className="reins-kv-label">{td.akEntriesLabel}</span>
                <Badge size="sm" tone={status?.accessKey.enabled ? "success" : "warning"} dot>
                  {status?.accessKey.enabled ? td.akOn : td.akOff}
                </Badge>
              </div>
              <span className="reins-kv-val">
                {td.onlinePrefix}
                {activeEntries} / {entries.length}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader
          title={td.daemonTitle}
          titleAs="h2"
          description={td.daemonDesc}
          action={
            <Badge
              tone={svc?.running ? "success" : svc?.installed ? "warning" : "neutral"}
              live={Boolean(svc?.running)}
              dot={!svc?.running}
            >
              {svc?.running ? td.svcRunning : svc?.installed ? td.svcInstalled : td.svcUninstalled}
            </Badge>
          }
        />
        <CardContent>
          <div className="reins-stack">
            <div className="reins-kv-grid">
              <div className="reins-kv-box">
                <span className="reins-kv-label">{td.svcManager}</span>
                <span className="reins-kv-val reins-mono">{svc?.manager || "—"}</span>
              </div>
              <div className="reins-kv-box">
                <span className="reins-kv-label">{td.svcPid}</span>
                <span className="reins-kv-val reins-mono">{svc?.pid ?? "—"}</span>
              </div>
              <div className="reins-kv-box">
                <span className="reins-kv-label">{td.svcCli}</span>
                <span className="reins-kv-val reins-mono">{svc?.cliInstalled ? svc.cliPath : td.svcCliMissing}</span>
              </div>
            </div>
            <CodeBlock
              language="bash"
              filename="daemon-logs"
              maxHeight={300}
              code={logsText}
              onCopy={() => toast.success(td.logsCopied)}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button size="sm" loading={busy} onClick={() => void installService()}>
            {td.installBtn}
          </Button>
          <Button variant="secondary" size="sm" loading={busy} onClick={() => void restartService()}>
            {td.restartBtn}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => void loadLogs(true)}>
            {td.logsBtn}
          </Button>
          <AlertDialog
            open={uninstallOpen}
            onOpenChange={setUninstallOpen}
            trigger={
              <Button variant="destructive" size="sm" style={{ marginInlineStart: "auto" }}>
                {td.uninstallBtn}
              </Button>
            }
            title={td.uninstallTitle}
            description={td.uninstallDesc}
            confirmLabel={td.uninstallConfirm}
            cancelLabel={cancelLabel}
            onConfirm={uninstallService}
          />
        </CardFooter>
      </Card>
    </div>
  );
}
