const THEME_BOOT_SCRIPT = `<script>(function(){try{var m=localStorage.getItem("t3-reins-theme");var d=m==="dark"||(!m&&matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");document.documentElement.dataset.theme="dark";}}catch(e){}})();</script>`;

export function renderLoginPageHtml(options: {
  readonly nextPath: string;
  readonly publicUrl: string | null;
  readonly accessKeyEnabled: boolean;
}): string {
  const bootPayload = JSON.stringify({
    nextPath: options.nextPath || "/",
    publicUrl: options.publicUrl ?? null,
    accessKeyEnabled: Boolean(options.accessKeyEnabled),
  });
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>T3 Reins · Access Key Gate</title>
  ${THEME_BOOT_SCRIPT}
  <link rel="stylesheet" href="/reins/assets/theme.css?v=0.3.0" />
</head>
<body>
  <div id="root"></div>
  <script>window.__REINS_LOGIN__ = ${bootPayload};</script>
  <script src="/reins/assets/reins-login.js?v=0.3.0" defer></script>
</body>
</html>`;
}

export function renderControlPanelHtml(): string {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>T3 Reins · Control Plane</title>
  ${THEME_BOOT_SCRIPT}
  <link rel="stylesheet" href="/reins/assets/theme.css?v=0.3.0" />
</head>
<body>
  <div id="root"></div>
  <script>window.__REINS_BOOT__ = { ready: true };</script>
  <script src="/reins/assets/reins-app.js?v=0.3.0" defer></script>
</body>
</html>`;
}
