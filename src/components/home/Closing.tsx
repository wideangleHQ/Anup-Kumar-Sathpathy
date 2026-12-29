import Image from "next/image";
import FadeContent from "@/components/react-bits/FadeContent";
import { ButtonLink, TextLink } from "@/components/ui/links";
import { closing } from "@/content/home";

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="bg-navy-primary text-ivory">
      <div className="container-site section-space">
        <FadeContent className="grid-12 items-center gap-y-10">
          <div className="relative aspect-video overflow-hidden rounded-[2px] lg:col-span-6">
            <Image
              src={closing.photograph.src}
              alt={closing.photograph.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="closing-title" className="text-page-title max-w-[19em] text-ivory">
              {closing.heading}
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3 border-t border-bronze pt-8">
              <ButtonLink href={closing.primary.href} variant="outline">
                {closing.primary.label}
              </ButtonLink>
              <TextLink href={closing.secondary.href}>{closing.secondary.label}</TextLink>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
