import FadeContent from "@/components/react-bits/FadeContent";
import { TextLink } from "@/components/ui/links";
import { achievements } from "@/content/home";
import { publishable } from "@/content/site";

export function Achievements() {
  const items = publishable(achievements.items);

  return (
    <section aria-labelledby="achievements-title" className="bg-pure-white">
      <div className="container-site section-space">
        <div className="grid-12 gap-y-8">
        <div className="lg:col-span-5">
          <h2 id="achievements-title" className="text-section max-w-[16ch]">
            {achievements.heading}
          </h2>
          <p className="mt-5 max-w-[38ch]">{achievements.introduction}</p>
        </div>

        <FadeContent className="lg:col-span-6 lg:col-start-7">
          {items.length > 0 ? (
            <ul className="border-b border-border-subtle">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-x-8 gap-y-2 border-t border-border-subtle py-7 sm:grid-cols-[5rem_1fr]"
                >
                  <p className="text-subheading font-serif text-navy-primary lining-nums">
                    {item.year}
                  </p>
                  <div>
                    <h3 className="text-card-title font-medium">{item.title}</h3>
                    <p className="mt-1 text-[0.9375rem] font-medium">{item.issuer}</p>
                    <p className="mt-3 max-w-[54ch]">{item.description}</p>
                    {item.status === "unverified" && (
                      <p className="text-supporting mt-3">Awaiting confirmation</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-subheading max-w-[30em] border-t border-navy-primary pt-7 font-serif text-navy-primary">
              {achievements.empty}
            </p>
          )}
          <div className="mt-6">
            <TextLink href={achievements.cta.href}>{achievements.cta.label}</TextLink>
          </div>
        </FadeContent>
        </div>
      </div>
    </section>
  );
}
