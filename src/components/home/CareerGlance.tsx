import Image from "next/image";
import FadeContent from "@/components/react-bits/FadeContent";
import { TextLink } from "@/components/ui/links";
import { glance, hero } from "@/content/home";
import { publishable } from "@/content/site";
import type { CareerFact, GalleryItem } from "@/content/types";

const card = "group relative min-w-0 rounded-[2px]";
const zoom =
  "object-cover transition-transform duration-700 ease-editorial motion-safe:group-hover:scale-[1.035]";

/** A full-bleed photograph, or a patterned, labelled slot where one is still needed. */
function Photograph({
  item,
  pattern,
  tone,
  className,
}: {
  item: GalleryItem;
  pattern: string;
  tone: string;
  className: string;
}) {
  return (
    <div className={`${card} ${tone} ${className}`}>
      {item.image ? (
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 768px) 34vw, 50vw"
          className={zoom}
          style={{ objectPosition: item.image.position }}
        />
      ) : (
        <>
          <span aria-hidden className={`absolute inset-0 ${pattern}`} />
          <p className="absolute inset-x-3 bottom-2 text-[0.625rem] leading-tight lg:inset-x-5 lg:bottom-4 lg:text-xs">
            Photograph to be supplied
            <span className="block font-serif text-sm leading-tight lg:text-2xl">{item.subject}</span>
          </p>
        </>
      )}
    </div>
  );
}

/* Text and drawn lines follow the card's own colour */
const panelTones = {
  bronze: "bg-bronze text-navy-deep hover:border-navy-deep/60",
  navy: "bg-navy-deep text-ivory hover:border-bronze/60",
};

function Panel({
  facts,
  pattern,
  tone,
  className,
}: {
  facts: CareerFact[];
  pattern: string;
  tone: keyof typeof panelTones;
  className: string;
}) {
  return (
    <div
      className={`${card} flex flex-col justify-end border border-transparent p-3 transition-colors duration-500 lg:p-6 ${panelTones[tone]} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 ${pattern} ${tone === "navy" ? "text-bronze" : "text-navy-deep"}`}
      />
      <dl className="relative divide-y divide-current/25">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col py-2 first:pt-0 last:pb-0 lg:py-3">
            <dt className="order-2 mt-1 text-[0.625rem] leading-tight lg:text-[0.8125rem]">
              {fact.label}
              {fact.status === "unverified" && (
                <span> · Awaiting confirmation</span>
              )}
            </dt>
            <dd className="font-serif text-[clamp(1.5rem,min(7.5vw,4.6svh),2.25rem)] leading-[0.95] font-medium lining-nums md:text-[clamp(1.5rem,min(3.2vw,5.5svh),4.5rem)]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/*
 * One screen tall. The cards are placed on a twenty-row grid: two staggered
 * columns on phones, three from tablet up.
 */
export function CareerGlance() {
  const service = publishable(glance.service);
  const responsibility = publishable(glance.responsibility);
  const { portrait } = hero;

  return (
    <section
      aria-labelledby="glance-title"
      className="flex h-svh min-h-[36rem] flex-col overflow-clip bg-navy-primary text-ivory"
    >
      <div className="container-site flex min-h-0 flex-1 flex-col pt-[4.5rem] pb-3 lg:pt-24 lg:pb-8">
        <div className="grid-12 items-end gap-y-1">
          <div className="lg:col-span-8">
            <h2
              id="glance-title"
              className="text-ivory text-[clamp(1.5rem,min(8vw,4.6svh),2.5rem)] leading-[0.95] font-bold uppercase md:text-[clamp(2.25rem,min(5vw,8svh),5rem)]"
            >
              {glance.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[52ch] text-xs leading-snug text-ivory/80 lg:text-base lg:leading-relaxed">
              {glance.introduction}
            </p>
            <div className="tracking-[0.06em] uppercase max-lg:[&_a]:text-xs">
              <TextLink href={glance.cta.href}>{glance.cta.label}</TextLink>
            </div>
          </div>
        </div>

        <FadeContent className="mt-2 flex min-h-0 flex-1 flex-col lg:mt-6">
          <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[repeat(20,minmax(0,1fr))] gap-x-2 gap-y-[min(0.5rem,0.9svh)] lg:grid-cols-12 lg:gap-x-(--gutter)">
            <div
              className={`${card} col-start-1 row-[1/span_10] bg-surface-light text-bronze lg:col-span-5 lg:row-[1/span_20]`}
            >
              <span aria-hidden className="pattern-rings absolute inset-0" />
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 50vw"
                className={`object-bottom ${zoom} !object-contain`}
              />
            </div>
            <Panel
              facts={service}
              pattern="pattern-rings"
              tone="bronze"
              className="col-start-2 row-[1/span_9] lg:col-span-3 lg:col-start-6 lg:row-[1/span_13]"
            />
            <Photograph
              item={glance.photographs.operations}
              pattern="pattern-rails"
              tone="bg-surface-light text-navy-primary"
              className="col-start-2 row-[10/span_5] lg:col-span-3 lg:col-start-6 lg:row-[14/span_7]"
            />
            <Photograph
              item={glance.photographs.institution}
              pattern="pattern-grid"
              tone="bg-[#2c4557] text-ivory"
              className="col-start-2 row-[15/span_6] lg:col-span-4 lg:col-start-9 lg:row-[1/span_9]"
            />
            <Panel
              facts={responsibility}
              pattern="pattern-hatch"
              tone="navy"
              className="col-start-1 row-[11/span_10] lg:col-span-4 lg:col-start-9 lg:row-[10/span_11]"
            />
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
