import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

interface LinkProps {
  href: string;
  children: ReactNode;
}

const buttonStyles = {
  navy: "border-navy-primary/50 text-navy-primary hover:border-navy-primary hover:bg-navy-primary hover:text-ivory",
  outline: "border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory hover:text-navy-deep",
};

export function ButtonLink({
  href,
  children,
  variant = "navy",
}: LinkProps & { variant?: keyof typeof buttonStyles }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-3 rounded-[2px] border px-6 text-[0.9375rem] font-medium transition-colors duration-300 ease-editorial ${buttonStyles[variant]}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}

export function TextLink({
  href,
  children,
  external = false,
}: LinkProps & { external?: boolean }) {
  const className =
    "group inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium";
  const label = <span className="link-line">{children}</span>;

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
      <span className="sr-only">(opens in a new tab)</span>
      <ArrowUpRight size={18} weight="light" aria-hidden />
    </a>
  ) : (
    <Link href={href} className={className}>
      {label}
      <Arrow />
    </Link>
  );
}

function Arrow() {
  return (
    <ArrowRight
      size={18}
      weight="light"
      aria-hidden
      className="shrink-0 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
    />
  );
}
