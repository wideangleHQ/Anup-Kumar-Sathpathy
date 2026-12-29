import FadeContent from "@/components/react-bits/FadeContent";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { TextLink } from "@/components/ui/links";
import { media } from "@/content/home";
import { publishable } from "@/content/site";
import type { MediaItem } from "@/content/types";

const formatDate = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "UTC" });

/* Set like a front page: a masthead, a double rule, then the stories. */
export function MediaPreview() {
  const items = publishable(media.items);

  return (
    <section aria-labelledby="media-title" className="container-site section-space">
      <h2 id="media-title" className="text-page-title">
        {media.heading}
      </h2>
      <div aria-hidden className="mt-6 h-1.5 border-y border-navy-primary lg:mt-8" />

      {items.length > 0 ? (
        <>
          {items.map((item) => (
            <MediaEntry key={item.id} item={item} />
          ))}
          <div className="mt-6">
            <TextLink href={media.cta.href}>{media.cta.label}</TextLink>
          </div>
        </>
      ) : (
        <FadeContent className="grid-12 mt-8 gap-y-4 lg:mt-12">
          <p className="text-subheading font-serif text-navy-primary lg:col-span-5">
            {media.empty}
          </p>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="max-w-[58ch]">{media.emptyDetail}</p>
            <div className="mt-4">
              <TextLink href={media.cta.href}>{media.cta.label}</TextLink>
            </div>
          </div>
        </FadeContent>
      )}
    </section>
  );
}

function MediaEntry({ item }: { item: MediaItem }) {
  return (
    <article className="grid-12 gap-y-5 border-b border-border-subtle py-8 lg:py-10">
      {item.thumbnail && (
        <FadeContent effect="wipe" className="lg:order-last lg:col-span-4 lg:col-start-9">
          <EditorialImage
            image={item.thumbnail}
            ratio="aspect-video"
            sizes="(min-width: 1024px) 30vw, 90vw"
          />
        </FadeContent>
      )}
      <div className="text-supporting lg:col-span-2 lg:pt-2">
        <p className="font-medium text-navy-primary">{item.publication}</p>
        <time dateTime={item.date}>{formatDate.format(new Date(item.date))}</time>
      </div>
      <div className="lg:col-span-6">
        <h3 className="text-subheading">{item.title}</h3>
        {item.summary && <p className="mt-3 max-w-[58ch]">{item.summary}</p>}
        <div className="mt-2">
          <TextLink href={item.url} external>
            Read in {item.publication}
          </TextLink>
        </div>
      </div>
    </article>
  );
}
