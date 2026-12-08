"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide scroll motion, applied automatically to every page section:
 *  - Reveal: each content block of a section rises and fades in as it enters the viewport;
 *    items of a grid (cards, tiles, lists) come in one after another.
 *  - Parallax: large still photos drift gently against the scroll.
 *
 * It only touches elements that start below the fold (so nothing on screen flickers on load),
 * skips anything motion/react already animates (inline opacity/transform), and leaves carousels,
 * absolutely-positioned decoration and the first (hero) section alone. Honors reduced motion.
 */

const REVEALED = "data-pp-rv";
const PARALLAX = "data-pp-px";

function isManaged(el: HTMLElement) {
  return el.style.opacity !== "" || el.style.transform !== "";
}

function isSkippable(el: HTMLElement) {
  if (el.hasAttribute(REVEALED)) return true;
  if (el.closest("[data-pp-no-rv]")) return true; // animates itself already
  const cs = getComputedStyle(el);
  if (cs.position === "absolute" || cs.position === "fixed") return true;
  if (cs.display === "none" || cs.display === "contents") return true;
  if (el.offsetHeight === 0 || el.offsetWidth === 0) return true;
  if (isManaged(el)) return true;
  return false;
}

function containsGrid(el: HTMLElement) {
  return el.querySelector(".grid") !== null;
}

function isGrid(el: HTMLElement) {
  return el.classList.contains("grid") && el.children.length > 1;
}

function isCarousel(el: HTMLElement) {
  return el.getAttribute("aria-roledescription") === "carousel" || el.closest('[aria-roledescription="carousel"]') !== null;
}

/** Collect reveal targets under `el`: leaves are blocks with no grid inside; grids contribute their items. */
function collect(el: HTMLElement, out: HTMLElement[][], depth = 0) {
  const kids = Array.from(el.children) as HTMLElement[];
  const group: HTMLElement[] = [];
  for (const kid of kids) {
    if (isSkippable(kid)) continue;
    if (isCarousel(kid) || depth > 6) {
      group.push(kid);
    } else if (isGrid(kid)) {
      const items = (Array.from(kid.children) as HTMLElement[]).filter((c) => !isSkippable(c));
      if (items.length) out.push(items);
    } else if (containsGrid(kid) || kid.querySelector("[data-pp-no-rv]")) {
      collect(kid, out, depth + 1);
    } else {
      group.push(kid);
    }
  }
  if (group.length) out.push(group);
}

/** Descend through single-child wrappers to the element whose children are the section's blocks. */
function contentRoot(section: HTMLElement) {
  let el: HTMLElement = section;
  for (let i = 0; i < 4; i++) {
    const kids = (Array.from(el.children) as HTMLElement[]).filter((k) => {
      const p = getComputedStyle(k).position;
      return p !== "absolute" && p !== "fixed";
    });
    if (kids.length === 1 && !isGrid(kids[0])) el = kids[0];
    else break;
  }
  return el;
}

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Elements waiting to be revealed. Checked every scroll frame (rather than with an
    // IntersectionObserver) so a fast fling or the very bottom of the page never leaves one hidden.
    const waiting = new Set<HTMLElement>();
    const reveal = (el: HTMLElement) => {
      waiting.delete(el);
      el.classList.add("pp-rv-in");
      const done = () => {
        el.classList.remove("pp-rv", "pp-rv-in");
        el.style.removeProperty("--pp-rv-d");
      };
      el.addEventListener("transitionend", done, { once: true });
      setTimeout(done, 1900);
    };

    const parallaxed = new Set<HTMLImageElement>();

    const scan = () => {
      const vh = window.innerHeight;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main section, footer"));
      sections.forEach((section, si) => {
        if (si === 0 && section.tagName === "SECTION") return; // the hero has its own entrance
        if (section.closest("[data-pp-no-rv]")) return;
        const groups: HTMLElement[][] = [];
        collect(contentRoot(section), groups);
        for (const group of groups) {
          let i = 0;
          for (const el of group) {
            if (el.hasAttribute(REVEALED)) continue;
            el.setAttribute(REVEALED, "");
            if (el.getBoundingClientRect().top < vh * 0.92) continue; // already on screen: leave it be
            el.style.setProperty("--pp-rv-d", `${Math.min(i, 6) * 90}ms`);
            el.classList.add("pp-rv");
            waiting.add(el);
            i++;
          }
        }

        // Large still photos: soft parallax.
        section.querySelectorAll<HTMLImageElement>('img[data-nimg="fill"]').forEach((img) => {
          if (img.hasAttribute(PARALLAX)) return;
          img.setAttribute(PARALLAX, "");
          const box = img.parentElement;
          if (!box || box.offsetHeight < 280) return;
          if (img.closest('button, [aria-roledescription="carousel"], [role="dialog"], [data-pp-no-px]')) return;
          // Hover zooms use the separate `scale` property, so they compose with this transform.
          if (/(^|\s)(-?translate|transform-|-?rotate)/.test(img.className)) return;
          if (isManaged(img) || (box && isManaged(box))) return;
          img.classList.add("pp-px");
          parallaxed.add(img);
        });
      });
      tick();
    };

    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      const atBottom = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      waiting.forEach((el) => {
        if (!el.isConnected) return void waiting.delete(el);
        if (atBottom || el.getBoundingClientRect().top < vh * 0.9) reveal(el);
      });
      parallaxed.forEach((img) => {
        if (!img.isConnected) {
          parallaxed.delete(img);
          return;
        }
        const r = img.parentElement!.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2); // -1 … 1
        img.style.transform = `translate3d(0, ${(-p * 4.5).toFixed(2)}%, 0) scale(1.12)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    let pending: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      clearTimeout(pending);
      pending = setTimeout(scan, 160);
    };
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });

    // Let the page transition settle before the first pass.
    const first = setTimeout(scan, 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      clearTimeout(first);
      clearTimeout(pending);
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      // Never leave anything hidden behind.
      document.querySelectorAll<HTMLElement>(".pp-rv").forEach((el) => el.classList.remove("pp-rv", "pp-rv-in"));
    };
  }, [pathname]);

  return null;
}
