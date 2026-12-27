"use client";

import { useEffect } from "react";

export default function MobileHeroEnhancer() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("main > section:first-child");
    if (!hero) return;

    hero.setAttribute("data-mobile-hero", "1");

    // Tag background <img> / wrapper inside hero so CSS dims ONLY the bg on mobile
    const bgImg = hero.querySelector<HTMLImageElement>("img");
    if (bgImg) {
      bgImg.setAttribute("data-mobile-hero-bg", "1");
    }

    // Inject mobile-only editorial fill once (never visible on desktop)
    if (hero.querySelector('[data-mobile-hero-extras="1"]')) return;

    const tagline = Array.from(hero.querySelectorAll<HTMLElement>("p")).find((p) =>
      /bold ideas find capital|fostering entrepreneurship/i.test(p.textContent || "")
    );
    const anchor = tagline || hero.querySelector("h1");
    if (!anchor || !anchor.parentElement) return;

    const extras = document.createElement("div");
    extras.setAttribute("data-mobile-hero-extras", "1");
    extras.innerHTML = `
      <p class="mhe-desc">
        Fostering student founders, startups, and entrepreneurial ambition at NIT Trichy since 2005.
      </p>
      <div class="mhe-pills">
        <span>EST. 2005</span>
        <span class="mhe-dot">·</span>
        <span>5,000+ PARTICIPANTS</span>
        <span class="mhe-dot">·</span>
        <span>50+ STARTUPS</span>
      </div>
      <div class="mhe-actions">
        <a href="#initiatives" class="mhe-btn-primary">Explore Initiatives</a>
        <a href="#members" class="mhe-btn-ghost">Meet the Team</a>
      </div>
    `;

    anchor.insertAdjacentElement("afterend", extras);
  }, []);

  return null;
}