"use client";

import React from "react";

export interface InitiativeItem {
  id: string;
  title: string;
  description: string;
  tag?: string;
  href?: string;
}

export function Initiatives({ items = [] }: { items?: InitiativeItem[] }) {
  return (
    <section className="w-full max-w-full overflow-x-clip px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 max-w-full flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950/90 p-4 text-white sm:p-6"
            >
              <div className="min-w-0 space-y-2.5">
                {item.tag && (
                  <span className="inline-flex max-w-full flex-wrap items-center rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs font-medium text-amber-300 break-words">
                    {item.tag}
                  </span>
                )}
                <h3 className="min-w-0 text-lg font-semibold leading-snug tracking-tight break-words sm:text-xl">
                  {item.title}
                </h3>
                <p className="min-w-0 text-sm leading-relaxed text-zinc-300 [overflow-wrap:anywhere] sm:text-base">
                  {item.description}
                </p>
              </div>
              {item.href && (
                <a
                  href={item.href}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-amber-300 hover:text-amber-200"
                >
                  Explore <span aria-hidden="true">→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export const InitiativesSection = Initiatives;
export default Initiatives;
