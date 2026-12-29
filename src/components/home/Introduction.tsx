import FadeContent from "@/components/react-bits/FadeContent";
import { TextLink } from "@/components/ui/links";
import { introduction } from "@/content/home";

export function Introduction() {
  return (
    <section aria-labelledby="introduction-title" className="bg-ivory text-charcoal">
      <div className="container-site grid-12 section-space gap-y-7">
        <h2 id="introduction-title" className="text-section lg:col-span-5">
          {introduction.heading}
        </h2>
        <FadeContent className="lg:col-span-7 lg:col-start-6">
          <p className="text-subheading max-w-[34em] font-serif text-navy-primary">
            {introduction.lead}
          </p>
          <p className="mt-6 max-w-[60ch] lg:mt-8">{introduction.body}</p>
          <div className="mt-6 text-navy-primary">
            <TextLink href={introduction.cta.href}>{introduction.cta.label}</TextLink>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
