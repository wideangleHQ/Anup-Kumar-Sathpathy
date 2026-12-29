import Link from "next/link";
import { isDraft, navigation, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-ivory/75">
      <div className="container-site py-14 lg:py-20">
        <div className="grid-12 gap-y-10">
          <div className="lg:col-span-5">
            <p className="text-subheading font-serif text-ivory">{site.name}</p>
            {site.email && (
              <a href={`mailto:${site.email}`} className="mt-3 inline-flex min-h-11 items-center">
                {site.email}
              </a>
            )}
          </div>

          <nav aria-label="Footer" className="lg:col-span-6 lg:col-start-7">
            <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              {navigation.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex min-h-11 items-center text-[0.9375rem] transition-colors duration-300 hover:text-ivory"
                  >
                    <span className="nav-line">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="text-supporting grid-12 mt-12 gap-y-4 border-t border-ivory/15 pt-8">
          <p className="lg:col-span-5">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="max-w-[62ch] space-y-3 lg:col-span-6 lg:col-start-7">
            <p>{site.disclaimer}</p>
            {isDraft && (
              <p>Preliminary edition. Career details are awaiting confirmation.</p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
