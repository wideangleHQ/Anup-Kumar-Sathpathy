import FadeContent from "@/components/react-bits/FadeContent";
import { TextLink } from "@/components/ui/links";
import { career } from "@/content/home";
import { publishable } from "@/content/site";
import type { Milestone } from "@/content/types";

export function CareerPreview() {
  const milestones = publishable(career.milestones);

  return (
    <section id="career" aria-labelledby="career-title" className="container-site section-space">
      <div className="grid-12 gap-y-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 id="career-title" className="text-section">
              {career.heading}
            </h2>
            <p className="mt-5 max-w-[36ch]">{career.introduction}</p>
            <div className="mt-4">
              <TextLink href={career.cta.href}>{career.cta.label}</TextLink>
            </div>
          </div>
        </div>

        {milestones.length > 0 && (
          <ol className="timeline lg:col-span-7 lg:col-start-6">
            {milestones.map((milestone) => (
              <TimelineItem key={milestone.id} milestone={milestone} />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

function TimelineItem({ milestone }: { milestone: Milestone }) {
  const { period, title, organisation, location, description } = milestone;
  // Skip the organisation when the title already names it.
  const place = [organisation && !title.includes(organisation) && organisation, location]
    .filter(Boolean)
    .join(", ");

  return (
    <li className="timeline-item">
      <FadeContent className="md:grid md:grid-cols-[10rem_1fr] md:gap-x-8">
        {period ? (
          <p className="text-section font-serif leading-none text-navy-primary lining-nums">
            {period}
          </p>
        ) : (
          <p className="text-supporting md:pt-2">Date to be confirmed</p>
        )}
        <div className="mt-2 md:mt-0">
          <h3 className="text-card-title font-medium">{title}</h3>
          {place && <p className="mt-1 text-[0.9375rem] font-medium">{place}</p>}
          <p className="mt-3 max-w-[54ch]">{description}</p>
        </div>
      </FadeContent>
    </li>
  );
}
