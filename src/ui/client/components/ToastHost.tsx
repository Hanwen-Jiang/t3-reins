import { useEffect, useState, type ReactNode } from "react";

export interface ToastOptions {
  readonly description?: ReactNode;
  readonly duration?: number;
}

type ToastTone = "default" | "success" | "error";

interface ToastEntry {
  readonly id: number;
  readonly tone: ToastTone;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  readonly duration: number;
}

let nextId = 1;
let entries: ToastEntry[] = [];
const listeners = new Set<() => void>();

function emit() {
  for (const fn of listeners) fn();
}

function dismissToast(id: number) {
  entries = entries.filter((item) => item.id !== id);
  emit();
}

function pushToast(tone: ToastTone, title: ReactNode, options?: ToastOptions): number {
  const id = nextId++;
  const duration = options?.duration ?? 3600;
  entries = [...entries.slice(-3), { id, tone, title, description: options?.description, duration }];
  emit();
  if (duration > 0 && Number.isFinite(duration)) {
    window.setTimeout(() => dismissToast(id), duration);
  }
  return id;
}

export const toast = Object.assign(
  (title: ReactNode, options?: ToastOptions) => pushToast("default", title, options),
  {
    success: (title: ReactNode, options?: ToastOptions) => pushToast("success", title, options),
    error: (title: ReactNode, options?: ToastOptions) => pushToast("error", title, options),
    dismiss: (id?: number) => {
      if (id === undefined) {
        entries = [];
        emit();
      } else {
        dismissToast(id);
      }
    },
  },
);

const TONE_COLOR: Record<ToastTone, string> = {
  default: "#3b82f6",
  success: "#22c55e",
  error: "#ef4444",
};

export function Toaster({ position = "bottom-right" }: { readonly position?: "bottom-right" }) {
  const [, setTick] = useState(0);

  useEffect(() => {
    const onUpdate = () => setTick((n) => n + 1);
    listeners.add(onUpdate);
    return () => {
      listeners.delete(onUpdate);
    };
  }, []);

  if (entries.length === 0) return null;

  return (
    <div
      data-position={position}
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        right: 20,
        bottom: 20,
        zIndex: 80,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        width: "min(360px, calc(100vw - 32px))",
        pointerEvents: "none",
      }}
    >
      {entries.map((item) => (
        <div
          key={item.id}
          onClick={() => dismissToast(item.id)}
          style={{
            pointerEvents: "auto",
            cursor: "pointer",
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            padding: "11px 14px",
            borderRadius: "var(--aui-radius)",
            background: "var(--reins-shot-bg)",
            color: "var(--reins-ink)",
            border: "1px solid var(--reins-border)",
            boxShadow: "0 10px 28px rgba(15, 23, 42, 0.16)",
            fontSize: 13.5,
            lineHeight: 1.45,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              marginTop: 6,
              flexShrink: 0,
              background: TONE_COLOR[item.tone],
            }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600 }}>{item.title}</div>
            {item.description && (
              <div style={{ fontSize: 12.5, color: "var(--reins-muted)", marginTop: 2 }}>
                {item.description}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
