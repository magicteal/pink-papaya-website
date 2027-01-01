"use client";

import * as React from "react";
import FeedbackCard from "./FeedbackCard";
import { feedback as feedbackData } from "@/data/feedback";

export type TestimonialsCarouselHandle = {
  prev: () => void;
  next: () => void;
};

const GAP = 24;
const LOOP_SECONDS = 45; // time for two full sets to drift past
const RESUME_MS = 2800; // pause after an arrow tap or swipe before drifting again

/**
 * Endless testimonial strip. It drifts slowly on its own; the arrows glide the next or previous
 * card into the exact centre, and it can be dragged or swiped by hand. One position value drives
 * everything, so arrows, swipes and the drift never fight each other.
 */
const TestimonialsCarousel = React.forwardRef<TestimonialsCarouselHandle, { className?: string }>(
  function TestimonialsCarousel({ className }, ref) {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const trackRef = React.useRef<HTMLDivElement>(null);

    // Four copies so the strip always fills the screen while it wraps.
    const items = React.useMemo(() => [...feedbackData, ...feedbackData, ...feedbackData, ...feedbackData], []);

    const pos = React.useRef(0); // px scrolled to the left
    const anim = React.useRef<{ from: number; to: number; start: number; dur: number } | null>(null);
    const drag = React.useRef<{ x: number; y: number; pos: number; t: number; moved: boolean; axis?: "x" | "y" } | null>(null);
    const hovered = React.useRef(false);
    const resumeAt = React.useRef(0);
    const reduced = React.useRef(false);

    const metrics = React.useCallback(() => {
      const track = trackRef.current;
      const card = track?.firstElementChild as HTMLElement | null;
      const w = card?.offsetWidth ?? 360;
      const step = w + GAP;
      const loop = feedbackData.length * step;
      const center = (containerRef.current?.clientWidth ?? 0) / 2;
      return { w, step, loop, center };
    }, []);

    const wrap = React.useCallback(
      (p: number) => {
        const { loop } = metrics();
        if (!loop) return p;
        return ((p % loop) + loop) % loop;
      },
      [metrics]
    );

    /** Glide so card `index` (may be fractional-free, any integer) sits in the centre. */
    const glideToIndex = React.useCallback(
      (index: number) => {
        const { w, step, center } = metrics();
        const target = index * step + w / 2 - center;
        anim.current = { from: pos.current, to: target, start: performance.now(), dur: 550 };
        resumeAt.current = performance.now() + 550 + RESUME_MS;
      },
      [metrics]
    );

    const currentIndex = React.useCallback(() => {
      const { w, step, center } = metrics();
      return (pos.current + center - w / 2) / step;
    }, [metrics]);

    React.useImperativeHandle(ref, () => ({
      next: () => glideToIndex(Math.floor(currentIndex() + 0.02) + 1),
      prev: () => glideToIndex(Math.ceil(currentIndex() - 0.02) - 1),
    }));

    // One animation loop for drift, glides and wrapping.
    React.useEffect(() => {
      reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let raf = 0;
      let last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(64, now - last);
        last = now;
        const track = trackRef.current;
        if (track) {
          const a = anim.current;
          if (a) {
            const t = Math.min(1, (now - a.start) / a.dur);
            const ease = 1 - Math.pow(1 - t, 3);
            pos.current = a.from + (a.to - a.from) * ease;
            if (t >= 1) anim.current = null;
          } else if (!drag.current && !hovered.current && !reduced.current && now >= resumeAt.current) {
            const { loop } = metrics();
            pos.current += ((2 * loop) / LOOP_SECONDS) * (dt / 1000);
          }
          // Keep the value small without a visible jump (every copy is identical).
          if (!anim.current && !drag.current) pos.current = wrap(pos.current);
          track.style.transform = `translate3d(${-pos.current}px,0,0)`;
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [metrics, wrap]);

    // Finger / mouse dragging.
    const onPointerDown = (e: React.PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      anim.current = null;
      drag.current = { x: e.clientX, y: e.clientY, pos: pos.current, t: performance.now(), moved: false };
    };
    const onPointerMove = (e: React.PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.axis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        d.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (d.axis === "x") (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
      }
      if (d.axis === "y") {
        drag.current = null; // a vertical scroll: let the page have it
        return;
      }
      if (d.axis === "x") {
        d.moved = true;
        pos.current = d.pos - dx;
      }
    };
    const endDrag = (e: React.PointerEvent) => {
      const d = drag.current;
      drag.current = null;
      if (!d || !d.moved) return;
      const dx = e.clientX - d.x;
      const velocity = dx / Math.max(1, performance.now() - d.t); // px per ms
      const idx = currentIndex();
      // Snap to the nearest card, nudged in the direction of a quick flick.
      const target = Math.abs(velocity) > 0.35 || Math.abs(dx) > 60 ? (dx < 0 ? Math.floor(idx) + 1 : Math.ceil(idx) - 1) : Math.round(idx);
      glideToIndex(target);
    };

    return (
      <div className={className}>
        <div
          ref={containerRef}
          className="relative overflow-hidden pt-8 pb-16 -mt-4 -mb-10 touch-pan-y select-none cursor-grab active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") hovered.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") hovered.current = false;
            if (drag.current) endDrag(e);
          }}
          onDragStart={(e) => e.preventDefault()}
        >
          {/* Soft edge fades */}
          <div className="absolute inset-y-0 left-0 w-6 sm:w-24 md:w-40 bg-gradient-to-r from-white via-white/70 to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-6 sm:w-24 md:w-40 bg-gradient-to-l from-white via-white/70 to-transparent z-20 pointer-events-none" />

          <div ref={trackRef} className="flex gap-6 will-change-transform">
            {items.map((fb, idx) => (
              <div key={idx} className="flex-shrink-0 w-[min(300px,80vw)] sm:w-[360px] lg:w-[400px]">
                <FeedbackCard feedback={fb} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);

export default TestimonialsCarousel;
