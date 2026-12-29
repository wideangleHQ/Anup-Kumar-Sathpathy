/** "unverified" records are shown only while the site is a draft (see site.ts). */
export type Status = "unverified" | "verified";

export interface ImageAsset {
  /** Path below /public, e.g. "/assets/images/profile/profile-hero.webp" */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position, for keeping a face in frame when cropped */
  position?: string;
}

export interface GalleryItem {
  id: string;
  /** What the picture should show; also the label of an empty slot */
  subject: string;
  /** Licensed or approved photograph, 4:5. null renders a labelled empty slot. */
  image: ImageAsset | null;
}

export interface CareerFact {
  label: string;
  value: string;
  status: Status;
}

export interface Milestone {
  id: string;
  /** Verified year or range. null renders "Date to be confirmed". */
  period: string | null;
  title: string;
  organisation: string | null;
  location: string | null;
  description: string;
  status: Status;
}

export interface Contribution {
  id: string;
  title: string;
  description: string;
  /** Cards without a picture leave this out */
  photograph?: GalleryItem;
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  issuer: string;
  description: string;
  status: Status;
}

export interface MediaItem {
  id: string;
  title: string;
  publication: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  summary?: string;
  url: string;
  thumbnail?: ImageAsset;
  status: Status;
}
