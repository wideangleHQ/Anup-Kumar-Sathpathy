"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Adapted from React Bits "FadeContent" and the wipe option of "AnimatedContent"
 * (https://reactbits.dev, © David Haz, MIT + Commons Clause).
 *
 * GSAP + ScrollTrigger are replaced by one IntersectionObserver and the CSS
 * transitions in globals.css. Content is hidden only when scripting is enabled
 * and motion is welcome.
 */
interface FadeContentProps {
  children: ReactNode;
  effect?: "fade" | "wipe";
  /** Milliseconds */
  delay?: number;
  className?: string;
}

export default function FadeContent({
  children,
  effect = "fade",
  delay = 0,
  className,
}: FadeContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal content already scrolled past, e.g. after a reload.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          element.dataset.shown = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={effect}
      className={className}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
