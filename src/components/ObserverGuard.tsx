"use client";

import { useEffect } from "react";

export function ObserverGuard() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const OrigRO = window.ResizeObserver;
    if (OrigRO && !(OrigRO as unknown as { __guarded?: boolean }).__guarded) {
      class SafeResizeObserver extends OrigRO {
        constructor(cb: ResizeObserverCallback) {
          super((entries, observer) => {
            const valid = entries.filter((e) => e && e.target && e.target.isConnected);
            if (valid.length === 0) return;
            try {
              cb(valid, observer);
            } catch {
              // Swallow detached-node ResizeObserver faults
            }
          });
        }
        override observe(target: Element, options?: ResizeObserverOptions) {
          if (!target || !(target instanceof Element) || !target.isConnected) return;
          try {
            super.observe(target, options);
          } catch {}
        }
      }
      (SafeResizeObserver as unknown as { __guarded?: boolean }).__guarded = true;
      window.ResizeObserver = SafeResizeObserver;
    }

    const onError = (event: ErrorEvent) => {
      const msg = event?.message || "";
      if (msg.includes("ResizeObserver") || msg.includes("getBoundingClientRect")) {
        event.preventDefault();
      }
    };
    window.addEventListener("error", onError);
    return () => window.removeEventListener("error", onError);
  }, []);

  return null;
}
