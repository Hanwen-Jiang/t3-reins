import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { CodeBlock } from "@/components/ui/code-block-clean";
import { AlertDialog } from "@/components/ui/dialog-clean";
import { toast } from "../components/ToastHost";
import { apiJson } from "../api";
import type { EntryItem, ReinsStatusResponse } from "../types";

export interface DoctorTabProps {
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

export function DoctorTab({ status, entries, onReload }: DoctorTabProps) {
  const svc = status?.service;
  const [logsText, setLogsText] = useState("点击「刷新日志」加载后台输出...");
  const [uninstallOpen, setUninstallOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function loadLogs(notify = false) {
    try {
      const logs = await apiJson<LogsResponse>("/api/reins/service/logs");
      setLogsText(
        `=== stdout (${logs.logOutPath}) ===\n${logs.stdout || "(empty)"}\n\n=== stderr (${logs.logErrPath}) ===\n${logs.stderr || "(empty)"}`,
      );
      if (notify) toast.success("运行日志已刷新");
    } catch (err) {
      if (notify) toast.error("读取日志失败", { description: err instanceof Error ? err.message : String(err) });
    }
  }

  useEffect(() => {
    void loadLogs(false);
  }, []);

  async function installService() {
    setBusy(true);
    try {
      await apiJson("/api/reins/service/install", { method: "POST", body: "{}" });
      toast.success("已注册开机常驻服务");
      setTimeout(() => void onReload(), 900);
    } catch (err) {
      toast.error("安装失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setBusy(false);
    }
  }

  async function restartService() {
    setBusy(true);
    try {
      await apiJson("/api/reins/service/restart", { method: "POST", body: "{}" });
      toast.success("正在重启后台服务");
      setTimeout(() => void onReload(), 1200);
    } catch (err) {
      toast.error("重启失败", { description: err instanceof Error ? err.message : String(err) });
    } finally {
      setBusy(false);
    }
  }

  async function uninstallService() {
    await apiJson("/api/reins/service/uninstall", { method: "POST", body: "{}" });
    toast("已停止并卸载常驻服务");
    setTimeout(() => void onReload(), 800);
  }

  const activeEntries = entries.filter((e) => e.enabled).length;

  return (
    <div className="reins-stack">
      <Card>
        <CardHeader
          title="组件健康诊断"
          titleAs="h2"
          description="实时检查代理网关、T3 Code 连接、公网隧道、密钥锁与接入点。"
          action={
            <Button variant="secondary" size="sm" onClick={() => void onReload().then(() => toast.success("诊断已刷新"))}>
              重新检测
            </Button>
          }
        />
        <CardContent>
          <div className="reins-kv-grid">
            <div className="reins-kv-box">
              <span className="reins-kv-label">本地网关地址</span>
              <span className="reins-kv-val">{status?.proxyOrigin || "—"}</span>
              <Badge tone="success" dot style={{ alignSelf: "flex-start" }}>
                在线监听
              </Badge>
            </div>
            <div className="reins-kv-box">
              <span className="reins-kv-label">官方 T3 Code RPC</span>
              <span className="reins-kv-val">{status?.t3.effectiveOrigin || "未发现"}</span>
              <Badge tone={status?.t3.connected ? "success" : "warning"} dot style={{ alignSelf: "flex-start" }}>
                {status?.t3.connected ? "已连接" : "未连接"}
              </Badge>
            </div>
            <div className="reins-kv-box">
              <span className="reins-kv-label">Cloudflare 隧道</span>
              <span className="reins-kv-val">{status?.tunnel.publicUrl || "仅本地访问"}</span>
              <Badge
                tone={status?.tunnel.status === "running" ? "success" : "neutral"}
                dot
                style={{ alignSelf: "flex-start" }}
              >
                {status?.tunnel.mode || "off"} · {status?.tunnel.status || "stopped"}
              </Badge>
            </div>
            <div className="reins-kv-box">
              <span className="reins-kv-label">远程密钥锁 &amp; 接入点</span>
              <span className="reins-kv-val">
                在线接入点 {activeEntries} / {entries.length}
              </span>
              <Badge tone={status?.accessKey.enabled ? "success" : "warning"} dot style={{ alignSelf: "flex-start" }}>
                {status?.accessKey.enabled ? "Access Key 已开启" : "Access Key 未开启"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader
          title="系统常驻守护服务"
          titleAs="h2"
          description="注册为 macOS launchd / Linux systemd 用户服务，开机自启、崩溃自动拉起。"
          action={
            <Badge tone={svc?.running ? "success" : svc?.installed ? "warning" : "neutral"} live={Boolean(svc?.running)} dot={!svc?.running}>
              {svc?.running ? "运行中" : svc?.installed ? "已安装未运行" : "未安装"}
            </Badge>
          }
        />
        <CardContent>
          <div className="reins-stack">
            <div className="reins-kv-grid">
              <div className="reins-kv-box">
                <span className="reins-kv-label">服务管理器</span>
                <span className="reins-kv-val">{svc?.manager || "—"}</span>
              </div>
              <div className="reins-kv-box">
                <span className="reins-kv-label">进程 PID</span>
                <span className="reins-kv-val">{svc?.pid ?? "—"}</span>
              </div>
              <div className="reins-kv-box">
                <span className="reins-kv-label">全局 CLI</span>
                <span className="reins-kv-val">{svc?.cliInstalled ? svc.cliPath : "未链接"}</span>
              </div>
            </div>
            <CodeBlock
              language="bash"
              filename="daemon-logs"
              maxHeight={260}
              code={logsText}
              onCopy={() => toast.success("日志已复制")}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button size="sm" loading={busy} onClick={() => void installService()}>
            安装并启用开机常驻
          </Button>
          <Button variant="secondary" size="sm" loading={busy} onClick={() => void restartService()}>
            重启服务
          </Button>
          <Button variant="ghost" size="sm" onClick={() => void loadLogs(true)}>
            刷新日志
          </Button>
          <AlertDialog
            open={uninstallOpen}
            onOpenChange={setUninstallOpen}
            trigger={
              <Button variant="destructive" size="sm" style={{ marginInlineStart: "auto" }}>
                卸载服务
              </Button>
            }
            title="停止并卸载后台常驻服务？"
            description="卸载后 T3 Reins 将不会在开机时自动运行。"
            confirmLabel="确认卸载"
            cancelLabel="取消"
            onConfirm={uninstallService}
          />
        </CardFooter>
      </Card>
    </div>
  );
}
