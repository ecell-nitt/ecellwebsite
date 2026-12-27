"use client";

import { useEffect } from "react";

const REQUIRED = [
  "years of legacy",
  "e-summit",
  "headstart",
  "startups incubated",
];

function findImpactGrid(): HTMLElement | null {
  const candidates = document.querySelectorAll<HTMLElement>("div, dl, ul, ol, section");
  let best: HTMLElement | null = null;
  let bestDepth = -1;

  for (let i = 0; i < candidates.length; i++) {
    const el = candidates[i];
    const text = (el.textContent || "").toLowerCase();
    if (text.length > 1200) continue;

    let hasAll = true;
    for (let k = 0; k < REQUIRED.length; k++) {
      if (text.indexOf(REQUIRED[k]) === -1) {
        hasAll = false;
        break;
      }
    }
    if (!hasAll) continue;

    const kids = Array.from(el.children) as HTMLElement[];
    if (kids.length < 4 || kids.length > 8) continue;

    const matched: HTMLElement[] = [];
    let ok = true;
    for (let k = 0; k < REQUIRED.length; k++) {
      const key = REQUIRED[k];
      let hit: HTMLElement | null = null;
      let count = 0;
      for (let j = 0; j < kids.length; j++) {
        if ((kids[j].textContent || "").toLowerCase().indexOf(key) !== -1) {
          hit = kids[j];
          count++;
        }
      }
      if (count !== 1 || !hit || matched.indexOf(hit) !== -1) {
        ok = false;
        break;
      }
      matched.push(hit);
    }

    if (ok && matched.length === 4) {
      let depth = 0;
      let p: HTMLElement | null = el;
      while (p) {
        depth++;
        p = p.parentElement;
      }
      if (depth > bestDepth) {
        best = el;
        bestDepth = depth;
      }
    }
  }
  return best;
}

function tagImpactElements(): boolean {
  const grid = findImpactGrid();
  if (!grid) return false;

  grid.setAttribute("data-impact-grid", "4");

  // Clear any old inline layout overrides so CSS @media rules take full control
  ["display", "flex-direction", "flex-wrap", "justify-content", "align-items", "grid-template-columns", "gap", "width", "max-width"].forEach((prop) => {
    grid.style.removeProperty(prop);
  });

  const kids = Array.from(grid.children) as HTMLElement[];
  for (let i = 0; i < kids.length; i++) {
    const card = kids[i];
    const t = (card.textContent || "").toLowerCase();
    let isStatCard = false;
    for (let k = 0; k < REQUIRED.length; k++) {
      if (t.indexOf(REQUIRED[k]) !== -1) {
        isStatCard = true;
        break;
      }
    }
    if (!isStatCard) continue;

    card.setAttribute("data-impact-card", "1");
    ["flex", "width", "min-width", "max-width", "margin-left", "margin-right", "margin-top", "padding-left", "padding-right", "text-align", "align-self"].forEach((prop) => {
      card.style.removeProperty(prop);
    });

    const nodes = Array.from(card.querySelectorAll<HTMLElement>("*"));
    let bigEl: HTMLElement | null = null;
    let bigSize = 0;

    for (let nIdx = 0; nIdx < nodes.length; nIdx++) {
      const n = nodes[nIdx];
      const full = (n.textContent || "").trim();
      if (!full || full.length > 14 || !/\d/.test(full)) continue;
      if (/2005|2025|since|edition|founded/i.test(full)) continue;

      const fs = parseFloat(window.getComputedStyle(n).fontSize || "0");
      if (fs > bigSize) {
        bigSize = fs;
        bigEl = n;
      }
    }

    if (bigEl) {
      const parent = bigEl.parentElement;
      if (
        parent &&
        parent !== card &&
        parent.children.length <= 3 &&
        (parent.textContent || "").trim().length <= 12 &&
        !/[a-z]{3,}/i.test((parent.textContent || "").trim())
      ) {
        parent.setAttribute("data-impact-num", "1");
        parent.style.removeProperty("font-size");
        const parts = Array.from(parent.children) as HTMLElement[];
        for (let pIdx = 0; pIdx < parts.length; pIdx++) {
          const pt = (parts[pIdx].textContent || "").trim();
          if (pt === "+") {
            parts[pIdx].style.setProperty("font-size", "0.62em", "important");
            parts[pIdx].style.setProperty("vertical-align", "baseline", "important");
          } else {
            parts[pIdx].style.setProperty("font-size", "1em", "important");
            parts[pIdx].style.setProperty("line-height", "1.05", "important");
          }
        }
      } else {
        bigEl.setAttribute("data-impact-num", "1");
        bigEl.style.removeProperty("font-size");
      }
    }

    for (let sIdx = 0; sIdx < nodes.length; sIdx++) {
      const s = nodes[sIdx];
      if (s.children.length > 0) continue;
      if (bigEl && (s === bigEl || bigEl.contains(s))) continue;
      const st = (s.textContent || "").trim().toLowerCase();
      if (!st) continue;
      if (REQUIRED.some((k) => st.indexOf(k) !== -1)) {
        s.setAttribute("data-impact-label", "1");
      } else if (/since 2005|2025 edition|founded & backed/i.test(st)) {
        s.setAttribute("data-impact-sub", "1");
      }
    }
  }

  return true;
}

export default function ImpactRowLock() {
  useEffect(() => {
    if (tagImpactElements()) return;

    let done = false;
    const observer = new MutationObserver(() => {
      if (!done && tagImpactElements()) {
        done = true;
        observer.disconnect();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const timer = window.setTimeout(() => {
      tagImpactElements();
      observer.disconnect();
    }, 4000);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return null;
}