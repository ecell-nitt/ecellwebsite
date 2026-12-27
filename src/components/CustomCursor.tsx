"use client";

import { useEffect, useRef } from "react";

const POOL_SIZE = 18;
const GOLD_DOTS = ["#fff9e6", "#f5cd84", "#ffe39c", "#ffd470"];
const LOCK_ID = "sukuna-cursor-lock";

const CURSOR_LOCK_CSS = `
/* === SUKUNA HARDWARE CURSOR & GPU SPARKLE POOL (DESKTOP ONLY) === */
@media (pointer: fine), (any-pointer: fine) {
  html:not(#_s1):not(#_s2):not(#_s3),
  html:not(#_s1):not(#_s2):not(#_s3) body,
  html:not(#_s1):not(#_s2):not(#_s3) body *,
  html:not(#_s1):not(#_s2):not(#_s3) body *::before,
  html:not(#_s1):not(#_s2):not(#_s3) body *::after {
    cursor: url("/cursors/sukuna/arrow-40.png?v=4") 6 4, auto !important;
  }

  html:not(#_s1):not(#_s2):not(#_s3) body a,
  html:not(#_s1):not(#_s2):not(#_s3) body a *,
  html:not(#_s1):not(#_s2):not(#_s3) body button,
  html:not(#_s1):not(#_s2):not(#_s3) body button *,
  html:not(#_s1):not(#_s2):not(#_s3) body [role="button"],
  html:not(#_s1):not(#_s2):not(#_s3) body [role="button"] *,
  html:not(#_s1):not(#_s2):not(#_s3) body [role="link"],
  html:not(#_s1):not(#_s2):not(#_s3) body [role="link"] *,
  html:not(#_s1):not(#_s2):not(#_s3) body select,
  html:not(#_s1):not(#_s2):not(#_s3) body label,
  html:not(#_s1):not(#_s2):not(#_s3) body summary,
  html:not(#_s1):not(#_s2):not(#_s3) body .cursor-pointer,
  html:not(#_s1):not(#_s2):not(#_s3) body .cursor-pointer *,
  html:not(#_s1):not(#_s2):not(#_s3) body .solar-object,
  html:not(#_s1):not(#_s2):not(#_s3) body .solar-object *,
  html:not(#_s1):not(#_s2):not(#_s3) body .speaker-face button,
  html:not(#_s1):not(#_s2):not(#_s3) body .speaker-face button *,
  html:not(#_s1):not(#_s2):not(#_s3) body .site-toggle,
  html:not(#_s1):not(#_s2):not(#_s3) body .site-toggle *,
  html:not(#_s1):not(#_s2):not(#_s3) body [data-dragging]:not([data-dragging="false"]),
  html:not(#_s1):not(#_s2):not(#_s3) body [data-dragging]:not([data-dragging="false"]) *,
  html:not(#_s1):not(#_s2):not(#_s3) body .cursor-grabbing,
  html:not(#_s1):not(#_s2):not(#_s3) body .cursor-grabbing * {
    cursor: url("/cursors/sukuna/hand-42.png?v=4") 11 10, pointer !important;
  }

  html:not(#_s1):not(#_s2):not(#_s3) body input[type="text"],
  html:not(#_s1):not(#_s2):not(#_s3) body input[type="email"],
  html:not(#_s1):not(#_s2):not(#_s3) body input[type="search"],
  html:not(#_s1):not(#_s2):not(#_s3) body input[type="tel"],
  html:not(#_s1):not(#_s2):not(#_s3) body input[type="password"],
  html:not(#_s1):not(#_s2):not(#_s3) body input[type="url"],
  html:not(#_s1):not(#_s2):not(#_s3) body input[type="number"],
  html:not(#_s1):not(#_s2):not(#_s3) body textarea,
  html:not(#_s1):not(#_s2):not(#_s3) body [contenteditable="true"] {
    cursor: text !important;
  }
}

.sukuna-sparks-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 2147483640;
  contain: strict;
}
.sukuna-spark {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  opacity: 0;
  transform-origin: center;
  will-change: transform, opacity;
}
.sukuna-spark-dot {
  width: 5px;
  height: 5px;
  margin-left: -2.5px;
  margin-top: -2.5px;
  border-radius: 50%;
  background-image: none;
}
.sukuna-spark-star {
  width: 14px;
  height: 14px;
  margin-left: -7px;
  margin-top: -7px;
  background-image: none;
  clip-path: polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%);
}
.sukuna-spark-flame {
  width: 16px;
  height: 3.5px;
  margin-left: -8px;
  margin-top: -1.75px;
  border-radius: 999px;
  background-color: transparent;
  background-image: linear-gradient(90deg, #ff3b3b 0%, #ff7a33 55%, #ffd166 100%);
}

@media (pointer: coarse) and (any-pointer: coarse), (prefers-reduced-motion: reduce) {
  .sukuna-sparks-layer {
    display: none !important;
  }
}
`;

export default function CustomCursor() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasFine =
      matchMedia("(pointer: fine)").matches ||
      matchMedia("(any-pointer: fine)").matches;
    if (!hasFine) return;

    // Guarantee Sukuna cursor stylesheet is ALWAYS the very last <style> in <head>
    let styleEl = document.getElementById(LOCK_ID) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = LOCK_ID;
      styleEl.textContent = CURSOR_LOCK_CSS;
    }
    document.head.appendChild(styleEl);

    // Preload both hardware cursor PNGs (cache-busted)
    const p1 = new Image();
    p1.src = "/cursors/sukuna/arrow-40.png?v=4";
    const p2 = new Image();
    p2.src = "/cursors/sukuna/hand-42.png?v=4";

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        styleEl?.remove();
      };
    }

    const layer = layerRef.current;
    if (!layer) {
      return () => {
        styleEl?.remove();
      };
    }

    // Fixed recycled pool of compositor-only nodes (no canvas, no rAF loop)
    const nodes: HTMLSpanElement[] = [];
    const anims: (Animation | null)[] = new Array(POOL_SIZE).fill(null);
    for (let i = 0; i < POOL_SIZE; i++) {
      const el = document.createElement("span");
      el.className = "sukuna-spark sukuna-spark-dot";
      layer.appendChild(el);
      nodes.push(el);
    }

    let cursorIdx = 0;
    let lastX = -999;
    let lastY = -999;
    let lastTime = 0;

    function emit(x: number, y: number, dx: number, dy: number, kind: "dot" | "star" | "spark") {
      const i = cursorIdx;
      cursorIdx = (cursorIdx + 1) % POOL_SIZE;
      const el = nodes[i];
      anims[i]?.cancel();

      const angle = Math.atan2(dy, dx);
      let startScale = 1;
      let duration = 480;
      let endDx = 0;
      let endDy = 0;
      let rot = 0;
      let spin = 0;

      if (kind === "star") {
        el.className = "sukuna-spark sukuna-spark-star";
        el.style.backgroundColor = GOLD_DOTS[(Math.random() * GOLD_DOTS.length) | 0];
        const a = Math.random() * Math.PI * 2;
        const r = 14 + Math.random() * 18;
        endDx = Math.cos(a) * r - dx * 0.16;
        endDy = Math.sin(a) * r - dy * 0.16 - 9;
        rot = Math.random() * 90;
        spin = (Math.random() - 0.5) * 140;
        startScale = 0.85 + Math.random() * 0.45;
        duration = 580;
      } else if (kind === "spark") {
        el.className = "sukuna-spark sukuna-spark-flame";
        el.style.backgroundColor = "";
        endDx = -dx * 0.48 + (Math.random() - 0.5) * 16;
        endDy = -dy * 0.48 + (Math.random() - 0.5) * 16;
        rot = (angle * 180) / Math.PI;
        startScale = 0.95 + Math.random() * 0.45;
        duration = 340;
      } else {
        el.className = "sukuna-spark sukuna-spark-dot";
        el.style.backgroundColor = GOLD_DOTS[(Math.random() * GOLD_DOTS.length) | 0];
        endDx = (Math.random() - 0.5) * 18 - dx * 0.1;
        endDy = -11 - Math.random() * 15;
        startScale = 0.8 + Math.random() * 0.55;
        duration = 480;
      }

      const ox = x + (Math.random() - 0.5) * 7;
      const oy = y + (Math.random() - 0.5) * 7;

      anims[i] = el.animate(
        [
          { transform: `translate3d(${ox}px, ${oy}px, 0) rotate(${rot}deg) scale(${startScale})`, opacity: 0.95 },
          { transform: `translate3d(${ox + endDx}px, ${oy + endDy}px, 0) rotate(${rot + spin}deg) scale(0)`, opacity: 0 },
        ],
        {
          duration,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "none",
        },
      );
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const x = e.clientX;
      const y = e.clientY;
      if (lastX < -500) {
        lastX = x;
        lastY = y;
        lastTime = performance.now();
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < 8) return;

      const now = performance.now();
      const dt = now - lastTime;
      const minGap = dist >= 30 ? 16 : dist >= 16 ? 24 : 36;
      if (dt < minGap) return;

      lastX = x;
      lastY = y;
      lastTime = now;

      if (dist >= 30) {
        emit(x, y, dx, dy, Math.random() < 0.62 ? "spark" : "star");
        if (dist >= 44) {
          emit(x - dx * 0.4, y - dy * 0.4, dx, dy, Math.random() < 0.5 ? "star" : "dot");
        }
      } else if (dist >= 16) {
        emit(x, y, dx, dy, Math.random() < 0.55 ? "star" : "dot");
      } else {
        emit(x, y, dx, dy, Math.random() < 0.3 ? "star" : "dot");
      }
    }

    function onPointerDown(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.random() * 0.25;
        const mag = 26 + Math.random() * 14;
        emit(e.clientX, e.clientY, Math.cos(a) * mag, Math.sin(a) * mag, i % 2 === 0 ? "star" : "spark");
      }
    }

    function resetPoint() {
      lastX = -999;
      lastY = -999;
    }

    function onVisibility() {
      if (document.hidden) resetPoint();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true, capture: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true, capture: true });
    window.addEventListener("blur", resetPoint);
    document.addEventListener("visibilitychange", onVisibility);
    document.documentElement.addEventListener("pointerleave", resetPoint);

    return () => {
      window.removeEventListener("pointermove", onPointerMove, { capture: true });
      window.removeEventListener("pointerdown", onPointerDown, { capture: true });
      window.removeEventListener("blur", resetPoint);
      document.removeEventListener("visibilitychange", onVisibility);
      document.documentElement.removeEventListener("pointerleave", resetPoint);
      for (const a of anims) a?.cancel();
      layer.replaceChildren();
      styleEl?.remove();
    };
  }, []);

  return <div ref={layerRef} className="sukuna-sparks-layer" aria-hidden />;
}