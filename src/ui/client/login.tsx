import { useEffect, useState, type FormEvent } from "react";
import { createRoot } from "react-dom/client";
import { Badge } from "@/components/ui/badge-clean";
import { Button } from "@/components/ui/button-clean";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card-clean";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { TextField } from "@/components/ui/text-field-clean";
import { apiJson, applyThemeMode, initThemeMode } from "./api";
import { Toaster, toast } from "./components/ToastHost";
import { UI_TEXT, applyLocale, initLocale, type Locale } from "./i18n";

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
  const [locale, setLocale] = useState<Locale>(() => initLocale());
  const [keyInput, setKeyInput] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const t = UI_TEXT[locale];
  const tl = t.login;

  useEffect(() => {
    applyThemeMode(theme);
  }, [theme]);

  useEffect(() => {
    applyLocale(locale);
  }, [locale]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const key = keyInput.trim();
    if (!key) {
      setError(tl.emptyErr);
      return;
    }
    setError(undefined);
    setLoading(true);
    try {
      await apiJson("/api/reins/auth/login", {
        method: "POST",
        body: JSON.stringify({ key }),
      });
      toast.success(tl.okToast);
      window.location.assign(boot.nextPath || "/");
    } catch (err) {
      const msg = err instanceof Error ? err.message : tl.invalidErr;
      setError(msg);
      toast.error(tl.failToast, { description: msg });
      setLoading(false);
    }
  }

  return (
    <div className="reins-login-page">
      <div className="reins-login-wrap">
        <Card>
          <CardHeader
            title={tl.title}
            titleAs="h2"
            description={tl.desc}
            icon={<span className="reins-brand-mark">T3</span>}
            action={
              <div className="reins-row">
                <SegmentedControl
                  aria-label="Language"
                  size="sm"
                  value={locale}
                  onChange={(v) => setLocale(v as Locale)}
                  options={[
                    { value: "en", label: "EN" },
                    { value: "zh", label: "中文" },
                  ]}
                />
                <SegmentedControl
                  aria-label="Theme"
                  size="sm"
                  value={theme}
                  onChange={(v) => setTheme(v as "light" | "dark")}
                  options={[
                    { value: "light", label: t.light },
                    { value: "dark", label: t.dark },
                  ]}
                />
              </div>
            }
          >
            <div className="reins-row">
              <Badge tone="info" dot>
                {tl.gateBadge}
              </Badge>
              {!boot.accessKeyEnabled && <Badge tone="warning">{tl.disabledBadge}</Badge>}
            </div>
          </CardHeader>
          <CardContent>
            <form id="login-form" onSubmit={(e) => void onSubmit(e)} className="reins-stack">
              <TextField
                label={tl.label}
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
                {tl.submit}
              </Button>
            </form>
          </CardContent>
          <CardFooter>
            <span>{tl.footLeft}</span>
            <a href="/reins" style={{ marginInlineStart: "auto", color: "var(--aui-primary)" }}>
              {tl.footLink}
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
