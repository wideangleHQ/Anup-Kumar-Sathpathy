import Image from "next/image";
import SplitText from "@/components/react-bits/SplitText";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { hero } from "@/content/home";
import CircularCarousel from "@/components/react-bits/CircularCarousel";

/*
 * Layers, back to front: gallery, portrait, words.
 * On desktop the introduction and links flank the head, which lets the portrait
 * rise to the headline. On smaller screens they come before it.
 */
export function Hero() {
  const { portrait } = hero;

  return (
    <section className="hero flex flex-col overflow-clip pt-20">
      <div className="container-site text-center">
        <p className="text-[0.6875rem] font-medium tracking-[0.12em] text-navy-primary uppercase sm:text-xs">
          {hero.eyebrow}
        </p>
        <h1 className="hero-title mt-3 uppercase lg:mt-2">
          <SplitText lines={hero.headline} />
        </h1>
      </div>

      <div className="relative isolate flex min-h-0 flex-1 flex-col">
        <div className="hero-details container-site pointer-events-none z-30 lg:absolute lg:inset-x-0 lg:top-6">
          <div className="flex flex-col items-center gap-3 pt-3 text-center *:pointer-events-auto lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-(--gutter) lg:pt-0 lg:text-left">
            <p className="max-w-[42ch] text-charcoal/85 lg:col-span-4 xl:col-span-3">{hero.introduction}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-x-7 max-md:[&_a]:gap-2 max-md:[&_a]:text-[0.8125rem] max-md:[&_a:first-child]:px-3 max-[25rem]:gap-x-3 max-[25rem]:[&_a]:text-xs max-[25rem]:[&_a:last-child_svg]:hidden lg:col-span-3 lg:col-start-10 lg:flex-col lg:items-end">
              <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
              <TextLink href={hero.secondary.href}>{hero.secondary.label}</TextLink>
            </div>
          </div>
        </div>

        <div className="hero-stage">
          <CircularCarousel items={hero.gallery} label="Photographs" />
          <div className="hero-portrait">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="(min-width: 1024px) 45vw, 96vw"
              preload
              className="h-full w-auto max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
