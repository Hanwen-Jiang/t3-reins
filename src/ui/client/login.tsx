import { useEffect, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { Toaster, toast } from "./components/ToastHost";
import { apiJson, applyThemeMode, initThemeMode } from "./api";

declare global {
  interface Window {
    __REINS_LOGIN__?: {
      nextPath: string;
      publicUrl: string | null;
      accessKeyEnabled: boolean;
    };
  }
}

function LoginApp() {
  const boot = window.__REINS_LOGIN__ ?? {
    nextPath: "/",
    publicUrl: null,
    accessKeyEnabled: true,
  };
  const [theme, setTheme] = useState<"light" | "dark">(() => initThemeMode());
  const [keyInput, setKeyInput] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    applyThemeMode(theme);
  }, [theme]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const key = keyInput.trim();
    if (!key) {
      setError("请输入 Access Key");
      return;
    }
    setError(undefined);
    setLoading(true);
    try {
      await apiJson("/api/reins/auth/login", {
        method: "POST",
        body: JSON.stringify({ key }),
      });
      toast.success("验证通过，正在进入 T3 Code");
      window.location.assign(boot.nextPath || "/");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "密钥无效";
      setError(msg);
      toast.error("验证失败", { description: msg });
      setLoading(false);
    }
  }

  return (
    <div className="reins-login-page">
      <div className="reins-login-wrap">
        <Card>
          <CardHeader
            title="解锁远程访问"
            titleAs="h2"
            description="输入本机 T3 Reins 设置的 Access Key 即可进入 T3 Code。"
            icon={<span className="reins-brand-mark">T3</span>}
            action={
              <SegmentedControl
                aria-label="界面主题"
                size="sm"
                value={theme}
                onChange={(v) => setTheme(v as "light" | "dark")}
                options={[
                  { value: "light", label: "浅色" },
                  { value: "dark", label: "深色" },
                ]}
              />
            }
          >
            <div className="reins-row">
              <Badge tone="info" dot>
                T3 Reins Remote Gate
              </Badge>
              {!boot.accessKeyEnabled && <Badge tone="warning">密钥尚未启用</Badge>}
            </div>
          </CardHeader>
          <CardContent>
            <form id="login-form" onSubmit={(e) => void onSubmit(e)} className="reins-stack">
              <TextField
                label="Access Key"
                type="password"
                value={keyInput}
                onChange={(e) => {
                  setKeyInput(e.target.value);
                  if (error) setError(undefined);
                }}
                placeholder="t3_ak_..."
                autoComplete="current-password"
                error={error}
                required
                autoFocus
              />
              <Button type="submit" loading={loading}>
                验证并进入 T3 Code
              </Button>
            </form>
          </CardContent>
          <CardFooter>
            <span>原生代理网关 · 免改端安全鉴权</span>
            <a href="/reins" style={{ marginInlineStart: "auto", color: "var(--aui-primary)" }}>
              控制面板 →
            </a>
          </CardFooter>
        </Card>
      </div>
      <Toaster position="bottom-right" />
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(<LoginApp />);
}
