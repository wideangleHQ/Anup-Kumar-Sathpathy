"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { List } from "@phosphor-icons/react/dist/ssr/List";
import { X } from "@phosphor-icons/react/dist/ssr/X";
import { navigation, site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The drawer belongs to small screens: close it if a foldable or window widens.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const onChange = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  const closeMenu = () => menu.current?.close();
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ease-editorial ${
        scrolled ? "border-border-subtle bg-ivory" : "border-transparent"
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between lg:h-20">
        <Wordmark />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-8 xl:gap-10">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current(href)}
                  className="group flex min-h-11 items-center text-[length:var(--text-nav)] text-navy-primary"
                >
                  <span className="nav-line">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-haspopup="dialog"
          className="-mr-3 flex size-12 items-center justify-center text-navy-primary lg:hidden"
        >
          <span className="sr-only">Open menu</span>
          <List size={26} weight="light" aria-hidden />
        </button>
      </div>

      {/* Native modal dialog: focus trap, Escape and focus return are built in. */}
      <dialog ref={menu} aria-label="Menu" className="menu-dialog bg-ivory">
        <div className="flex min-h-full flex-col">
          <div className="container-site flex h-16 shrink-0 items-center justify-between">
            <Wordmark onClick={closeMenu} />
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-3 flex size-12 items-center justify-center text-navy-primary"
            >
              <span className="sr-only">Close menu</span>
              <X size={26} weight="light" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-site pt-6 pb-10">
            <ul className="border-t border-border-subtle">
              {navigation.map(({ href, label }) => (
                <li key={href} className="border-b border-border-subtle">
                  <Link
                    href={href}
                    onClick={closeMenu}
                    aria-current={current(href)}
                    className="group flex min-h-16 items-center font-serif text-[1.75rem] text-navy-primary"
                  >
                    <span className="nav-line">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </header>
  );
}

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex min-h-11 items-center font-serif text-[1.3125rem] leading-none font-semibold text-navy-primary lg:text-2xl"
    >
      {site.name}
    </Link>
  );
}
