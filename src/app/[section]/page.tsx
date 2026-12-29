import type { Metadata } from "next";
import { TextLink } from "@/components/ui/links";
import { navigation } from "@/content/site";

/*
 * Holding page, so navigation resolves until the inner pages are built. A real
 * route such as app/biography/page.tsx takes precedence over this one; delete
 * this file when the last of them exists.
 */
export const dynamicParams = false;

const pages = navigation.filter(({ href }) => href !== "/");
const labelFor = (section: string) =>
  pages.find(({ href }) => href === `/${section}`)?.label;

export function generateStaticParams() {
  return pages.map(({ href }) => ({ section: href.slice(1) }));
}

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: labelFor((await params).section), robots: { index: false } };
}

export default async function HoldingPage({ params }: Props) {
  const { section } = await params;
  return (
    <main
      id="main"
      className="container-site flex min-h-[75svh] flex-col items-start justify-center py-32"
    >
      <h1 className="text-page-title">{labelFor(section)}</h1>
      <p className="mt-5 max-w-[44ch]">This page is in preparation.</p>
      <div className="mt-4">
        <TextLink href="/">Return to the homepage</TextLink>
      </div>
    </main>
  );
}
