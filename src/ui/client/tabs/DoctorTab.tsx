import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { apiJson, copyText } from "../api";
import { toast } from "../components/ToastHost";
import { UI_TEXT, type Locale } from "../i18n";
import type { ReinsStatusResponse } from "../types";

export interface DoctorTabProps {
  readonly locale: Locale;
  readonly status: ReinsStatusResponse | null;
  readonly onReload: () => Promise<void>;
}

interface LogsResponse {
  readonly logOutPath: string;
  readonly logErrPath: string;
  readonly stdout: string;
  readonly stderr: string;
}

export function DoctorTab({ locale, status, onReload }: DoctorTabProps) {
  const td = UI_TEXT[locale].doctor;
  const cancelLabel = UI_TEXT[locale].connect.cancel;
  const svc = status?.service;

  const [stream, setStream] = useState<"stdout" | "stderr">("stdout");
  const [logsData, setLogsData] = useState<LogsResponse | null>(null);
  const [uninstallOpen, setUninstallOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function loadLogs(notify = false) {
    try {
      const logs = await apiJson<LogsResponse>("/api/reins/service/logs");
      setLogsData(logs);
      if (notify) toast.success(td.logsUpdated);
    } catch (err) {
      if (notify) toast.error("Failed", { description: err instanceof Error ? err.message : String(err) });
    }
  }

  useEffect(() => {
    void loadLogs(false);
  }, []);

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

  const activeLogText =
    stream === "stdout" ? logsData?.stdout || td.emptyLog : logsData?.stderr || td.emptyLog;
  const activeLogPath = stream === "stdout" ? logsData?.logOutPath : logsData?.logErrPath;

  return (
    <div className="reins-stack" style={{ flex: 1 }}>
      <div className="reins-section-label">
        <span>{td.sectionService}</span>
      </div>
      <div className="reins-group">
        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <div className="reins-setting-title">
              <span
                className="reins-led"
                data-state={svc?.running ? "ok" : svc?.installed ? "warn" : "off"}
              />
              <span>{td.daemonLabel}</span>
              <Badge
                size="sm"
                tone={svc?.running ? "success" : svc?.installed ? "warning" : "neutral"}
              >
                {svc?.running ? td.svcRunning : svc?.installed ? td.svcInstalled : td.svcUninstalled}
              </Badge>
            </div>
            <div className="reins-setting-sub reins-mono">
              {svc?.manager || "—"} · PID {svc?.pid ?? "—"}
            </div>
          </div>

          <div className="reins-setting-ctrl">
            <Button variant="secondary" size="sm" loading={busy} onClick={() => void installService()}>
              {td.installBtn}
            </Button>
            <Button variant="secondary" size="sm" loading={busy} onClick={() => void restartService()}>
              {td.restartBtn}
            </Button>
            <AlertDialog
              open={uninstallOpen}
              onOpenChange={setUninstallOpen}
              trigger={
                <Button variant="destructive" size="sm">
                  {td.uninstallBtn}
                </Button>
              }
              title={td.uninstallTitle}
              description={td.uninstallDesc}
              confirmLabel={td.uninstallConfirm}
              cancelLabel={cancelLabel}
              onConfirm={uninstallService}
            />
          </div>
        </div>

        <div className="reins-setting-row">
          <div className="reins-setting-meta">
            <div className="reins-setting-title">
              <span className="reins-led" data-state="ok" />
              <span>{td.proxyLabel}</span>
              <Badge size="sm" tone="success">
                {td.proxyOnline}
              </Badge>
            </div>
            <div className="reins-setting-sub reins-mono">
              {status?.proxyOrigin || "—"} · {svc?.cliInstalled ? svc.cliPath : td.svcCliMissing} ·{" "}
              {td.rpcLabel}: {status?.t3.effectiveOrigin || "—"}
            </div>
          </div>
        </div>
      </div>

      <div className="reins-log-panel dark" data-theme="dark">
        <div className="reins-log-bar">
          <SegmentedControl
            aria-label="Log stream"
            variant="tray"
            size="sm"
            value={stream}
            onChange={(v) => setStream(v as "stdout" | "stderr")}
            options={[
              { value: "stdout", label: td.stdoutTab },
              { value: "stderr", label: td.stderrTab },
            ]}
          />
          <span className="reins-log-path" title={activeLogPath}>
            {activeLogPath || ""}
          </span>
          <div className="reins-row">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void copyText(activeLogText).then(() => toast.success(td.logsCopied))}
            >
              {td.copyLogsBtn}
            </Button>
            <Button variant="secondary" size="sm" onClick={() => void loadLogs(true)}>
              {td.logsBtn}
            </Button>
          </div>
        </div>
        <pre className="reins-log-pre">{activeLogText}</pre>
      </div>
    </div>
  );
}
