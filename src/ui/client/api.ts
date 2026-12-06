export async function apiJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    if (res.status === 401 && !window.location.pathname.startsWith("/reins/login")) {
      window.location.href = `/reins/login?next=${encodeURIComponent(window.location.pathname)}`;
      throw new Error("需要 Access Key 鉴权");
    }
    throw new Error(data.error || `请求失败 (${res.status})`);
  }
  return data;
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

export function initThemeMode(): "light" | "dark" {
  try {
    const saved = localStorage.getItem("t3-reins-theme");
    if (saved === "dark" || saved === "light") {
      applyThemeMode(saved);
      return saved;
    }
  } catch {
    // Ignore storage read errors.
  }
  const prefersDark =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-color-scheme: dark)").matches;
  const initial = prefersDark ? "dark" : "light";
  applyThemeMode(initial);
  return initial;
}

export function applyThemeMode(mode: "light" | "dark"): void {
  const root = document.documentElement;
  if (mode === "dark") {
    root.classList.add("dark");
    root.setAttribute("data-theme", "dark");
  } else {
    root.classList.remove("dark");
    root.setAttribute("data-theme", "light");
  }
  try {
    localStorage.setItem("t3-reins-theme", mode);
  } catch {
    // Ignore storage write errors.
  }
}
