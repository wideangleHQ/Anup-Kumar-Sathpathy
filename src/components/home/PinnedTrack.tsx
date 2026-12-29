"use client";

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";

/* Below this, or with reduced motion, the row stays an ordinary swipe track. */
const PIN_QUERY =
  "(min-width: 48rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

interface PinnedTrackProps {
  /** Stays on screen above the row */
  header: ReactNode;
  /** The cards, each an li.pin-card */
  children: ReactNode;
  count: number;
  label: string;
}

/*
 * Vertical scroll drives the row sideways while its stage is stuck to the top.
 * Native position: sticky does the pinning, so the page can never be trapped.
 */
export function PinnedTrack({ header, children, count, label }: PinnedTrackProps) {
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const current = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const travel = useRef(0);

  useEffect(() => {
    const root = outer.current!;
    const pin = stage.current!;
    const window_ = view.current!;
    const row = track.current!;
    const cards = Array.from(row.children) as HTMLElement[];
    const query = window.matchMedia(PIN_QUERY);
    let frame = 0;

    const render = () => {
      frame = 0;
      if (!("pinned" in root.dataset)) return;
      const progress = travel.current
        ? clamp(-root.getBoundingClientRect().top / travel.current)
        : 0;
      const x = -progress * travel.current;
      row.style.setProperty("--x", `${x.toFixed(1)}px`);

      const width = document.documentElement.clientWidth;
      const left = window_.getBoundingClientRect().left;
      for (const card of cards) {
        const start = left + card.offsetLeft - row.offsetLeft + x;
        card.style.setProperty("--in", clamp((width - start) / (card.offsetWidth * 0.6)).toFixed(3));
        const drift = (start + card.offsetWidth / 2 - width / 2) / width;
        card.style.setProperty("--drift", Math.max(-1, Math.min(1, drift)).toFixed(3));
      }

      current.current!.textContent = String(Math.round(progress * (count - 1)) + 1).padStart(2, "0");
      bar.current!.style.scale = `${progress} 1`;
    };

    const request = () => {
      frame ||= requestAnimationFrame(render);
    };

    const measure = () => {
      if (query.matches) {
        root.dataset.pinned = "";
        window_.scrollLeft = 0;
        travel.current = Math.max(0, row.scrollWidth - window_.clientWidth);
        root.style.height = `${pin.offsetHeight + travel.current}px`;
        request();
      } else {
        delete root.dataset.pinned;
        root.style.height = "";
      }
    };

    const resize = new ResizeObserver(measure);
    resize.observe(window_);
    resize.observe(row);
    query.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", request, { passive: true });
    measure();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      query.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", request);
    };
  }, [count]);

  // Left and right arrows move one card while pinned; unpinned, the browser scrolls the row.
  const onKeyDown = (event: KeyboardEvent) => {
    const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!direction || !("pinned" in outer.current!.dataset)) return;
    event.preventDefault();
    window.scrollBy({ top: (direction * travel.current) / (count - 1), behavior: "smooth" });
  };

  return (
    <div ref={outer}>
      <div ref={stage} className="pin-stage">
        <div className="container-site flex min-h-0 flex-1 flex-col pt-16 pb-12 lg:pt-24 lg:pb-8">
          {header}
          <div
            ref={view}
            role="region"
            aria-label={label}
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="pin-view mt-8 lg:mt-10"
          >
            <ul ref={track} className="pin-track">
              {children}
            </ul>
          </div>
          <div aria-hidden className="pin-status mt-5 items-center gap-5 text-sm tabular-nums">
            <p>
              <span ref={current}>01</span> / {String(count).padStart(2, "0")}
            </p>
            <span className="h-px flex-1 bg-navy-primary/20">
              <span ref={bar} className="block h-full origin-left scale-x-0 bg-bronze" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
