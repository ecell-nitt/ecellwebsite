"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createNoteCarousel, rosette, slotStyle } from "@/components/noteCarousel";
import type { TeamMember } from "@/content/ecell";

const pad = (n: number) => String(n).padStart(2, "0");
const SPREAD = 80;
const CORE_ORDER = ["bavin", "tejas", "hem", "kaif", "tulsi"];

function getCoreRank(name: string): number {
  const s = name.trim().toLowerCase();
  for (let i = 0; i < CORE_ORDER.length; i++) {
    if (new RegExp(`\\b${CORE_ORDER[i]}\\b`, "i").test(s)) return i;
  }
  return 999;
}

export default function MembersCarousel({ members, label }: { members: TeamMember[]; label: string }) {
  const sortedMembers = useMemo(() => {
    const isCore =
      /\bcore\b/i.test(label) ||
      members.filter((m) => getCoreRank(m.name) < 999).length >= 3;

    const list = [...members];
    if (isCore) {
      list.sort((a, b) => {
        const ra = getCoreRank(a.name);
        const rb = getCoreRank(b.name);
        if (ra !== rb) return ra - rb;
        return a.name.localeCompare(b.name, "en", { sensitivity: "base", numeric: true });
      });
    } else {
      list.sort((a, b) =>
        a.name.localeCompare(b.name, "en", { sensitivity: "base", numeric: true })
      );
    }
    return list;
  }, [members, label]);

  const N = sortedMembers.length;
  const wrap = (o: number) => ((((o + N / 2) % N) + N) % N) - N / 2;
  const [{ active, bounded }, setPosition] = useState({ active: 0, bounded: false });
  const stage = useRef<HTMLDivElement>(null);
  const ctrl = useRef<ReturnType<typeof createNoteCarousel> | null>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || N === 0) return;
    const c = createNoteCarousel(el, {
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      onChange: (nextActive, nextBounded) => setPosition({ active: nextActive, bounded: nextBounded }),
      spread: SPREAD,
    });
    ctrl.current = c;
    return () => {
      c.dispose();
      ctrl.current = null;
    };
  }, [N]);

  // Quick jump to any member index using the shortest carousel path
  const jumpTo = (targetIndex: number) => {
    if (!ctrl.current || N === 0) return;
    const clamped = Math.max(0, Math.min(N - 1, targetIndex));
    let delta = clamped - active;
    if (!bounded) {
      if (delta > N / 2) delta -= N;
      if (delta < -N / 2) delta += N;
    }
    if (delta !== 0) ctrl.current.step(delta);
  };

  if (N === 0) return null;

  return (
    <div className="note-scene mt-[clamp(1.5rem,4vw,3rem)] max-w-full overflow-x-clip">
      <div
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        className="note-stage member-stage relative touch-pan-y select-none outline-none focus-visible:ring-1 focus-visible:ring-champagne/60"
        style={{ "--rosette": rosette } as CSSProperties}
      >
        <div aria-hidden className="note-floor" />
        {sortedMembers.map((m, i) => {
          const o = wrap(i);
          const dist = Math.abs(Math.round(o));
          const st = slotStyle(o, SPREAD);
          const activeDist = Math.min(
            Math.abs(i - active),
            N - Math.abs(i - active)
          );
          const shouldLoadEager = activeDist <= 2;

          return (
            <div
              key={m.name}
              data-offset={o}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}: ${m.name}, ${m.role}`}
              aria-hidden={o !== 0}
              className={`note-slot ${o === 0 ? "is-front" : ""}`}
              style={{
                transform: st.transform,
                opacity: st.opacity,
                zIndex: st.zIndex,
                willChange: dist <= 2 ? "transform, opacity" : "auto",
              }}
            >
              <article className="member-note">
                <p className="note-microprint" aria-hidden>
                  {"E-CELL NIT TRICHY \u00B7 BACKED BY IDEAS \u00B7 ".repeat(4)}
                </p>
                <div className="flex items-start justify-between gap-3">
                  <p className="note-issuer">E-Cell {"\u00B7"} NIT Trichy</p>
                  <span className="note-denom" aria-hidden>
                    {pad(i + 1)}
                  </span>
                </div>
                <div className="member-portrait">
                  <Image
                    src={m.photo}
                    alt={`Portrait of ${m.name}`}
                    fill
                    sizes="(max-width: 640px) 220px, 260px"
                    loading={shouldLoadEager ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                  />
                </div>
                <h4 className="member-name">{m.name}</h4>
                <p className="member-role">{m.role}</p>
                <div className="member-foot">
                  <p className="note-serial" aria-hidden>
                    EC {"\u00B7"} TEAM {"\u00B7"} {pad(i + 1)}
                  </p>
                  <span className="note-seal" aria-hidden>
                    {"\u20B9"}
                  </span>
                </div>
                <span aria-hidden className="note-shade" style={{ opacity: st.shade }} />
              </article>
            </div>
          );
        })}
      </div>

      {/* Quick prev/next + fast skip controls */}
      <div className="mt-[clamp(1.25rem,3vw,2.2rem)] flex items-center justify-center gap-3 sm:gap-5">
        {N > 6 && (
          <button
            type="button"
            disabled={bounded && active === 0}
            onClick={() => jumpTo(bounded ? Math.max(0, active - 4) : (active - 4 + N) % N)}
            aria-label={`Jump back 4 in ${label}`}
            className="note-arrow text-xs font-semibold tracking-wider disabled:opacity-35"
          >
            -4
          </button>
        )}
        <button
          type="button"
          disabled={bounded && active === 0}
          onClick={() => ctrl.current?.step(-1)}
          aria-label="Previous member"
          className="note-arrow"
        >
          {"\u2190"}
        </button>
        <p aria-live="polite" className="min-w-[5.5rem] text-center text-[0.8rem] font-medium tracking-[0.24em] text-ivory/70 tabular-nums">
          <span className="text-champagne">{pad(active + 1)}</span> / {pad(N)}
          <span className="sr-only">: {sortedMembers[active]?.name}, {sortedMembers[active]?.role}</span>
        </p>
        <button
          type="button"
          disabled={bounded && active === N - 1}
          onClick={() => ctrl.current?.step(1)}
          aria-label="Next member"
          className="note-arrow"
        >
          {"\u2192"}
        </button>
        {N > 6 && (
          <button
            type="button"
            disabled={bounded && active === N - 1}
            onClick={() => jumpTo(bounded ? Math.min(N - 1, active + 4) : (active + 4) % N)}
            aria-label={`Jump forward 4 in ${label}`}
            className="note-arrow text-xs font-semibold tracking-wider disabled:opacity-35"
          >
            +4
          </button>
        )}
      </div>

      {/* Compact single-tap member jump strip for large rosters */}
      {N > 5 && (
        <div
          className="mx-auto mt-4 flex max-w-4xl items-center gap-1.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:overflow-visible"
          role="tablist"
          aria-label={`Quick jump in ${label}`}
        >
          {sortedMembers.map((m, i) => {
            const isCurrent = i === active;
            const firstName = m.name.split(" ")[0];
            return (
              <button
                key={m.name}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => jumpTo(i)}
                className={`shrink-0 rounded-full border px-2.5 py-1 text-[0.72rem] font-medium transition-colors duration-150 ${
                  isCurrent
                    ? "border-champagne bg-champagne text-ink"
                    : "border-ivory/15 bg-ivory/5 text-ivory/75 hover:border-champagne/50 hover:text-champagne"
                }`}
              >
                {firstName}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}