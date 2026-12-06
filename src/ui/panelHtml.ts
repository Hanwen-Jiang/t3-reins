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
  <title>T3 Reins · 访问密钥验证</title>
  <link rel="stylesheet" href="/reins/assets/theme.css" />
</head>
<body>
  <div id="root"></div>
  <script>window.__REINS_LOGIN__ = ${bootPayload};</script>
  <script src="/reins/assets/reins-login.js" defer></script>
</body>
</html>`;
}

export function renderControlPanelHtml(): string {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>T3 Reins · 官方 T3 Code 无侵入外挂控制台</title>
  <link rel="stylesheet" href="/reins/assets/theme.css" />
</head>
<body>
  <div id="root"></div>
  <script>window.__REINS_BOOT__ = { ready: true };</script>
  <script src="/reins/assets/reins-app.js" defer></script>
</body>
</html>`;
}
