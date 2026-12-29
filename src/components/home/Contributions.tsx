import Image from "next/image";
import { contributions } from "@/content/home";
import type { GalleryItem } from "@/content/types";
import { PinnedTrack } from "./PinnedTrack";

/* Varied widths across the horizontal track for an editorial rhythm. */
const designs = [
  { card: "md:w-[min(42rem,56vw)]", pattern: "pattern-rails" },
  { card: "md:w-[min(36rem,46vw)]", pattern: "" },
  { card: "md:w-[min(40rem,52vw)]", pattern: "pattern-hatch" },
  { card: "md:w-[min(38rem,48vw)]", pattern: "pattern-grid" },
  { card: "md:w-[min(42rem,56vw)]", pattern: "pattern-rings" },
];

function Media({ item, pattern }: { item: GalleryItem; pattern: string }) {
  return (
    <div className="pin-media absolute inset-0 overflow-hidden bg-navy-deep">
      {item.image ? (
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 768px) 56vw, 84vw"
          className="object-cover"
          style={{ objectPosition: item.image.position }}
        />
      ) : (
        <span aria-hidden className={`absolute inset-0 text-ivory/25 ${pattern}`} />
      )}
    </div>
  );
}

export function Contributions() {
  const { items } = contributions;

  return (
    <section aria-labelledby="contributions-title" className="bg-ivory">
      <PinnedTrack
        label="Areas of professional contribution"
        count={items.length}
        header={
          <div className="grid-12 items-end gap-y-4">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 text-xs font-medium tracking-[0.12em] text-navy-primary uppercase">
                <span aria-hidden className="h-px w-8 bg-bronze" />
                {contributions.eyebrow}
              </p>
              <h2
                id="contributions-title"
                className="mt-3 text-[clamp(2rem,min(1.2rem+3.6vw,8svh),4.5rem)] leading-none font-semibold"
              >
                {contributions.heading.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>
            <p className="max-w-[48ch] text-charcoal/85 lg:col-span-4 lg:col-start-9">
              {contributions.introduction}
            </p>
          </div>
        }
      >
        {items.map((item, i) => {
          const design = designs[i % designs.length];
          return (
            <li
              key={item.id}
              className={`pin-card relative flex min-h-[24rem] w-[84vw] shrink-0 overflow-hidden rounded-[2px] bg-navy-deep text-ivory md:min-h-[26rem] ${design.card}`}
            >
              {item.photograph ? (
                <Media item={item.photograph} pattern={design.pattern} />
              ) : (
                design.pattern && (
                  <span aria-hidden className={`absolute inset-0 text-ivory/20 ${design.pattern}`} />
                )
              )}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgb(16 33 45 / 0.92) 0%, rgb(16 33 45 / 0.58) 45%, rgb(16 33 45 / 0.14) 100%)",
                }}
              />
              <article className="relative z-10 flex w-full flex-col justify-between gap-10 p-6 lg:p-8">
                <p
                  aria-hidden
                  className="font-serif text-4xl leading-none text-bronze lining-nums drop-shadow-sm"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <div className="pin-copy">
                  <h3 className="font-serif text-[clamp(1.75rem,min(1rem+1.8vw,5.5svh),3rem)] leading-[1.05] font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-ivory/90">{item.description}</p>
                </div>
              </article>
            </li>
          );
        })}
      </PinnedTrack>
    </section>
  );
}
