"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

export interface MemberItem {
  id?: string | number;
  name: string;
  role?: string;
  team?: string;
  department?: string;
  image?: string;
  photo?: string;
  avatar?: string;
  img?: string;
}

export interface MembersCarouselProps {
  members?: MemberItem[];
  label?: string;
}

export function MembersCarousel({ members = [], label }: MembersCarouselProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridTopRef = useRef<HTMLDivElement | null>(null);

  const normalized = useMemo(
    () =>
      (Array.isArray(members) ? members : []).map((m, idx) => ({
        key: String(m?.id ?? `${m?.name ?? "member"}-${idx}`),
        name: m?.name ?? "Member",
        role: m?.role ?? "Member",
        team: m?.team ?? m?.department ?? label ?? "Core",
        image: m?.image ?? m?.photo ?? m?.avatar ?? m?.img ?? "/icons/icon-192.png",
      })),
    [members, label]
  );

  const teams = useMemo(
    () => ["All", ...Array.from(new Set(normalized.map((m) => m.team)))],
    [normalized]
  );
  const [activeTeam, setActiveTeam] = useState("All");

  const visibleMembers = useMemo(
    () => (activeTeam === "All" ? normalized : normalized.filter((m) => m.team === activeTeam)),
    [normalized, activeTeam]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      if (!sectionRef.current) return;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const jumpToTeam = (team: string) => {
    setActiveTeam(team);
    requestAnimationFrame(() => {
      const target = gridTopRef.current;
      if (target && typeof target.getBoundingClientRect === "function") {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      id="members"
      className="w-full max-w-full overflow-x-clip px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {label && (
          <h3 className="mb-4 text-lg font-semibold tracking-tight text-white sm:text-xl">
            {label}
          </h3>
        )}

        <div className="sticky top-16 z-20 -mx-4 mb-6 flex gap-2 overflow-x-auto bg-zinc-950/85 px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:flex-wrap sm:overflow-visible sm:rounded-xl sm:border sm:border-white/10 sm:px-3">
          {teams.map((team) => {
            const active = activeTeam === team;
            return (
              <button
                key={team}
                type="button"
                onClick={() => jumpToTeam(team)}
                className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                  active ? "bg-amber-400 text-zinc-950" : "bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {team}
              </button>
            );
          })}
        </div>

        <div ref={gridTopRef} id="members-grid-top" className="scroll-mt-28" />

        <div
          key={activeTeam}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 motion-safe:animate-[fadeIn_180ms_ease-out]"
        >
          {visibleMembers.map((member, idx) => (
            <div
              key={member.key}
              className="group min-w-0 overflow-hidden rounded-xl border border-white/10 bg-zinc-900/70 transition-transform duration-200 ease-out motion-safe:hover:-translate-y-0.5"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-zinc-800">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
                  loading={idx < 4 ? "eager" : "lazy"}
                  className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <div className="min-w-0 p-3 sm:p-4">
                <p className="truncate text-sm font-semibold text-white sm:text-base">{member.name}</p>
                <p className="truncate text-xs text-zinc-400 sm:text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const MembersSection = MembersCarousel;
export default MembersCarousel;
