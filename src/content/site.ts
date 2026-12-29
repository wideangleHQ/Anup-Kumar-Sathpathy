import type { Status } from "./types";

/**
 * While true: unverified records are visible, the site is noindexed and the
 * footer says the edition is preliminary. Set to false for launch, and every
 * record still marked "unverified" disappears from the page.
 */
export const isDraft: boolean = true;

export function publishable<T extends { status: Status }>(records: readonly T[]): T[] {
  return records.filter((record) => isDraft || record.status === "verified");
}

export const site = {
  name: "Anup Kumar Satpathy",
  disclaimer:
    "This is an independent personal professional website. It is not an official website of Indian Railways or the Government of India.",
  /** Set only once an address is approved for publication. */
  email: null as string | null,
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/biography", label: "Biography" },
  { href: "/career", label: "Career Journey" },
  { href: "/achievements", label: "Achievements" },
  { href: "/media", label: "Media" },
  { href: "/contact", label: "Contact" },
];
