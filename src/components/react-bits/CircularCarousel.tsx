"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type KeyboardEvent } from "react";
import type { GalleryItem } from "@/content/types";

/*
 * Adapted from React Bits "CircularCarousel" (https://reactbits.dev, © David Haz,
 * MIT + Commons Clause). Kept: CSS 3D placement, drag with momentum, spring snap,
 * slow drift, sideways wheel, and sleeping when off screen.
 *
 * Changed: the closed ring is a shallow arc whose geometry lives in globals.css
 * (.arc), so it is correct in the server HTML and needs no measuring; panels use
 * next/image. Arrow keys step through it; keyboard focus pauses the drift.
 */
const DRIFT = 0.12; // panels per second
const SPRING = 60;
const REACH = 4.7; // panels either side of the centre before they fade out
const MIN_PANELS = 12;

const tones = ["bg-[#c9c3b7]", "bg-[#a9b0b3]", "bg-[#d8d3c8]", "bg-[#c6b99f]"];

/** Signed distance from the centre, wrapped so the row has no end. */
const offset = (index: number, position: number, count: number) =>
  ((((index - position + count / 2) % count) + count) % count) - count / 2;

const visibility = (distance: number) =>
  Math.min(1, Math.max(0, (REACH - Math.abs(distance)) / 0.8));

interface CircularCarouselProps {
  items: readonly GalleryItem[];
  label: string;
}

export default function CircularCarousel({ items, label }: CircularCarouselProps) {
  const copies = Math.ceil(MIN_PANELS / items.length);
  const panels = Array.from({ length: copies }, () => items).flat();

  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const motion = useRef<{ step(by: number): void }>(null);

  useEffect(() => {
    const view = viewport.current;
    const row = track.current;
    if (!view || !row) return;

    const nodes = Array.from(row.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let position = 0;
    let velocity = 0;
    let target: number | null = null;
    let drag: { id: number; x: number; time: number } | null = null;
    let focused = false;
    let holdUntil = 0;
    let visible = true;
    let frame = 0;
    let last = 0;

    const perPixel = () => 1 / (nodes[0].offsetWidth * 1.117);

    const render = () => {
      nodes.forEach((node, i) => {
        const d = offset(i, position, nodes.length);
        const opacity = visibility(d);
        node.style.setProperty("--d", d.toFixed(4));
        node.style.opacity = opacity.toFixed(3);
        node.style.visibility = opacity ? "" : "hidden";
      });
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const autoplay = !focused && !reduced.matches && !drag;
      const cruise = autoplay && target === null && now > holdUntil ? DRIFT : 0;

      if (target !== null && reduced.matches) {
        position = target;
        velocity = 0;
        target = null;
      } else if (target !== null) {
        // Critically damped spring, in small steps for stability
        for (let left = dt; left > 0; left -= 1 / 240) {
          const h = Math.min(left, 1 / 240);
          velocity += (SPRING * (target - position) - 2 * Math.sqrt(SPRING) * velocity) * h;
          position += velocity * h;
        }
        if (Math.abs(target - position) < 0.0005 && Math.abs(velocity) < 0.002) {
          position = target;
          velocity = 0;
          target = null;
        }
      } else if (!drag) {
        velocity += (cruise - velocity) * (1 - Math.exp(-dt / 0.6));
        position += velocity * dt;
      }

      render();

      const busy =
        autoplay ||
        drag !== null ||
        target !== null ||
        Math.abs(velocity) > 0.001;
      frame = busy && visible ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };

    const wake = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };

    const settle = (to: number) => {
      target = Math.round(to);
      holdUntil = performance.now() + 2500;
      wake();
    };

    motion.current = {
      step: (by) => settle((target ?? position) + by),
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, time: performance.now() };
      target = null;
      velocity = 0;
      view.setPointerCapture(event.pointerId);
      wake();
    };

    const onMove = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      const now = performance.now();
      const delta = (drag.x - event.clientX) * perPixel();
      position += delta;
      velocity = velocity * 0.6 + (delta / Math.max((now - drag.time) / 1000, 0.004)) * 0.4;
      drag.x = event.clientX;
      drag.time = now;
    };

    const onUp = (event: PointerEvent) => {
      if (drag?.id !== event.pointerId) return;
      const flung = performance.now() - drag.time < 80 ? velocity : 0;
      drag = null;
      settle(position + Math.max(-3, Math.min(3, flung * 0.35)));
    };

    const onFocus = () => {
      focused = view.matches(":focus-visible");
    };

    const onBlur = () => {
      focused = false;
      wake();
    };

    let wheelTimer = 0;
    const onWheel = (event: WheelEvent) => {
      // Sideways only, so the gallery never traps vertical page scrolling
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      target = null;
      velocity = 0;
      position += event.deltaX * perPixel();
      holdUntil = performance.now() + 2500;
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => settle(position), 140);
      wake();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    observer.observe(view);

    view.addEventListener("pointerdown", onDown);
    view.addEventListener("pointermove", onMove);
    view.addEventListener("pointerup", onUp);
    view.addEventListener("pointercancel", onUp);
    view.addEventListener("wheel", onWheel, { passive: false });
    view.addEventListener("focus", onFocus);
    view.addEventListener("blur", onBlur);
    reduced.addEventListener("change", wake);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(wheelTimer);
      observer.disconnect();
      view.removeEventListener("pointerdown", onDown);
      view.removeEventListener("pointermove", onMove);
      view.removeEventListener("pointerup", onUp);
      view.removeEventListener("pointercancel", onUp);
          view.removeEventListener("wheel", onWheel);
    view.removeEventListener("focus", onFocus);
    view.removeEventListener("blur", onBlur);
      reduced.removeEventListener("change", wake);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") motion.current?.step(1);
    else if (event.key === "ArrowLeft") motion.current?.step(-1);
    else return;
    event.preventDefault();
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <div ref={viewport} className="arc" tabIndex={0}>
        <ul ref={track} className="arc-track">
          {panels.map((item, i) => {
            const d = offset(i, 0, panels.length);
            const opacity = visibility(d);
            return (
              <li
                key={i}
                aria-hidden={i >= items.length || undefined}
                className={`arc-panel ${tones[(i % items.length) % tones.length]}`}
                style={
                  {
                    "--d": d,
                    opacity,
                    visibility: opacity ? undefined : "hidden",
                  } as CSSProperties
                }
              >
                {item.image ? (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1770px) 336px, (min-width: 1024px) 19vw, (min-width: 768px) 272px, 44vw"
                    draggable={false}
                    className="object-cover"
                    style={{ objectPosition: item.image.position }}
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-3 text-navy-primary lg:p-5">
                    <p className="text-supporting">Image to be supplied</p>
                    <p className="font-serif text-lg leading-tight font-medium lg:text-2xl">
                      {item.subject}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

    </div>
  );
}
