import type {
  Achievement,
  CareerFact,
  Contribution,
  GalleryItem,
  ImageAsset,
  MediaItem,
  Milestone,
} from "./types";

/*
 * Preliminary homepage content. Factual records carry a status; the leads come
 * from docs/content-architecture.md §3.3 and none has been verified yet.
 */

export const hero = {
  eyebrow: "Public Service · Leadership · Experience",
  /** One entry per line on wide screens */
  headline: ["A Journey Defined", "by Service."],
  introduction:
    "A professional journey shaped by railway operations, institutional leadership and a commitment to public service.",
  primary: { href: "/career", label: "Explore the Journey" },
  secondary: { href: "/biography", label: "Discover Biography" },
  /* Source: src/assets/Images/Portrait Cutout.png, transparent margin cropped. */
  portrait: {
    src: "/assets/images/profile/profile-hero.png",
    width: 1021,
    height: 1409,
    alt: "Anup Kumar Satpathy, seated, in a cream jacket and maroon shirt",
  } as ImageAsset,
  /*
   * Supplied photographs, in the order of src/assets/Images/Hero Section/.
   * Web copies live in public/assets/images/gallery/.
   */
  gallery: [
    { id: "station-bouquet-welcome", subject: "Station welcome", image: { src: "/assets/images/gallery/station-bouquet-welcome.webp", width: 1200, height: 1600, alt: "Anup Kumar Satpathy receiving a bouquet on a station platform, with colleagues around", position: "50% 35%" } },
    { id: "garland-felicitation", subject: "Felicitation", image: { src: "/assets/images/gallery/garland-felicitation.webp", width: 1333, height: 1600, alt: "Anup Kumar Satpathy being garlanded at a felicitation ceremony", position: "50% 35%" } },
    { id: "platform-conversation", subject: "On the platform", image: { src: "/assets/images/gallery/platform-conversation.webp", width: 1200, height: 1600, alt: "Anup Kumar Satpathy speaking with people on a station platform, with police personnel nearby", position: "50% 35%" } },
    { id: "platform-inspection", subject: "Platform visit", image: { src: "/assets/images/gallery/platform-inspection.webp", width: 1280, height: 1600, alt: "Anup Kumar Satpathy with a group of officials on a station platform", position: "50% 35%" } },
    { id: "train-door-garland-welcome", subject: "Welcome at the coach", image: { src: "/assets/images/gallery/train-door-garland-welcome.webp", width: 1280, height: 1600, alt: "Anup Kumar Satpathy wearing a marigold garland beside a train door", position: "50% 35%" } },
    { id: "bouquets-beside-coach", subject: "Bouquets beside the train", image: { src: "/assets/images/gallery/bouquets-beside-coach.webp", width: 1086, height: 1448, alt: "Anup Kumar Satpathy receiving bouquets beside a railway coach", position: "50% 35%" } },
    { id: "minister-office-handshake", subject: "Office visit", image: { src: "/assets/images/gallery/minister-office-handshake.webp", width: 1024, height: 1536, alt: "Anup Kumar Satpathy shaking hands in a government office", position: "50% 35%" } },
  ] as GalleryItem[],
};

/* Proposal copy: the service affiliation is still to be verified (SRC-001). */
export const introduction = {
  heading: "A Professional Life in Public Service.",
  lead: "Anup Kumar Satpathy’s career belongs to the Indian Railway Traffic Service, whose members look after the operating and commercial work of the railways.",
  body: "The career presented here follows that work across zonal railways and into safety administration. It is told through postings and the responsibilities attached to them, so that the record can speak for itself.",
  cta: { href: "/biography", label: "Read the full biography" },
};

/*
 * The figures and designations are proposals awaiting verification (SRC-001),
 * including "30+ Years", which is only inferred from the 1993 batch.
 *
 * To fill a picture slot, save a licensed or approved file in
 * public/assets/images/glance/ and set image to { src, width, height, alt }.
 * 1000 px wide or more. Generic railway pictures are setting only and must not
 * suggest that the subject took part.
 */
export const glance = {
  heading: ["A Career Built", "Through Service."],
  introduction:
    "A professional journey spanning railway operations, commercial administration, divisional leadership and institutional responsibilities across Indian Railways.",
  cta: { href: "/career", label: "Explore Career Journey" },
  service: [
    { value: "1993", label: "IRTS batch", status: "unverified" },
    { value: "30+ Years", label: "Professional experience", status: "unverified" },
  ] as CareerFact[],
  responsibility: [
    { value: "Multiple Divisions", label: "Railway administration", status: "unverified" },
    { value: "Leadership", label: "Divisional and zonal responsibilities", status: "unverified" },
  ] as CareerFact[],
  photographs: {
    operations: {
      id: "operations",
      subject: "Flag-off",
      image: { src: "/assets/images/glance/green-flag-send-off.webp", width: 1600, height: 1200, alt: "Anup Kumar Satpathy waving a green flag from a platform dais beside a train", position: "35% 40%" },
    } as GalleryItem,
    institution: {
      id: "institution",
      subject: "Passengers",
      image: { src: "/assets/images/glance/passengers-on-platform.webp", width: 1600, height: 1600, alt: "Anup Kumar Satpathy speaking with passengers on a station platform", position: "45% 55%" },
    } as GalleryItem,
  },
};

export const career = {
  heading: "The Career Journey",
  introduction:
    "Selected stages, from entry into the service to the administration of railway safety.",
  cta: { href: "/career", label: "Explore the full career journey" },
  /* Listed in presumed order; confirm the sequence along with the dates. */
  milestones: [
    {
      id: "irts-1993",
      period: "1993",
      title: "Indian Railway Traffic Service",
      organisation: "Indian Railways",
      location: null,
      description:
        "Batch of 1993. The service staffs the traffic and commercial departments that plan, run and account for the movement of trains.",
      status: "unverified",
    },
    {
      id: "ner",
      period: null,
      title: "Service with North Eastern Railway",
      organisation: "North Eastern Railway",
      location: null,
      description:
        "A period of service in the zone headquartered at Gorakhpur. Designations held here will be added from appointment records.",
      status: "unverified",
    },
    {
      id: "secr",
      period: null,
      title: "Move to South East Central Railway",
      organisation: "South East Central Railway",
      location: null,
      description:
        "A transfer to the zone headquartered at Bilaspur, one of the principal freight-carrying regions of the network.",
      status: "unverified",
    },
    {
      id: "pcso",
      period: null,
      title: "Principal Chief Safety Officer",
      organisation: null,
      location: null,
      description:
        "The officer who heads the safety department of a zonal railway, responsible for inspection, inquiry and safe working practice.",
      status: "unverified",
    },
  ] as Milestone[],
};

/*
 * Proposed subject areas, not verified claims of individual accomplishment.
 * Keep the wording general until specific responsibilities are confirmed.
 * Pictures: save licensed files in public/assets/images/contributions/ and set
 * photograph.image to { src, width, height, alt }.
 */
export const contributions = {
  eyebrow: "Areas of Contribution",
  heading: ["Contributing Beyond", "the Designation."],
  introduction:
    "An overview of professional domains associated with a career in railway administration, operational management, institutional leadership and public service.",
  items: [
    {
      id: "operations",
      title: "Railway Operations",
      description:
        "Professional experience associated with railway operations, traffic management and operational administration.",
      photograph: { id: "c-operations", subject: "Anup Kumar Satpathy with officials during a visit to a station platform", image: { src: "/assets/images/contributions/platform-inspection.webp", width: 1600, height: 900, alt: "Anup Kumar Satpathy with officials during a visit to a station platform", position: "65% 50%" } },
    },
    {
      id: "commercial",
      title: "Commercial & Logistics Management",
      description:
        "Commercial administration, freight-related operations and logistics management.",
      photograph: { id: "c-commercial", subject: "Anup Kumar Satpathy receiving a bouquet beside a train", image: { src: "/assets/images/contributions/station-bouquet-welcome.webp", width: 1200, height: 1600, alt: "Anup Kumar Satpathy receiving a bouquet beside a train", position: "50% 40%" } },
    },
    {
      id: "divisional",
      title: "Divisional Administration",
      description:
        "Professional responsibilities associated with divisional management, coordination and institutional administration.",
      photograph: { id: "c-divisional", subject: "Anup Kumar Satpathy being garlanded at a ceremony", image: { src: "/assets/images/contributions/garland-felicitation.webp", width: 1600, height: 1600, alt: "Anup Kumar Satpathy being garlanded at a ceremony", position: "55% 30%" } },
    },
    {
      id: "safety",
      title: "Railway Safety",
      description:
        "Professional domain associated with railway safety administration and operational safety.",
      photograph: { id: "c-safety", subject: "Anup Kumar Satpathy shaking hands in a government office", image: { src: "/assets/images/contributions/office-handshake.webp", width: 711, height: 889, alt: "Anup Kumar Satpathy shaking hands in a government office", position: "60% 40%" } },
    },
    {
      id: "infrastructure",
      title: "Infrastructure & Passenger Services",
      description:
        "Professional exposure to railway infrastructure, passenger services and service delivery.",
      photograph: { id: "c-infrastructure", subject: "Anup Kumar Satpathy wearing a garland at a train door among well-wishers", image: { src: "/assets/images/contributions/train-door-garland-welcome.webp", width: 1600, height: 900, alt: "Anup Kumar Satpathy wearing a garland at a train door among well-wishers", position: "50% 45%" } },
    },
  ] as Contribution[],
};

export const achievements = {
  heading: "Achievements and Recognition",
  introduction:
    "A register of professional recognition, listed with its year and issuing authority.",
  empty:
    "Entries will be published once each has been confirmed against its certificate or issuing authority.",
  cta: { href: "/achievements", label: "View achievements" },
  items: [] as Achievement[],
};

export const media = {
  heading: "Media and Publications",
  empty: "The press archive is being compiled.",
  emptyDetail:
    "Coverage, interviews and published writing will be listed here under their original headlines, with the publication, the date and a link to the source.",
  cta: { href: "/media", label: "Explore media and publications" },
  items: [] as MediaItem[],
};

/* Proposed editorial copy (architecture.md §4, Section 08). Not a quotation. */
export const closing = {
  photograph: { src: "/assets/images/closing/bouquets-beside-coach.webp", width: 1072, height: 603, alt: "Anup Kumar Satpathy being welcomed with bouquets beside a train" } as ImageAsset,
  heading:
    "Service is not defined by a designation, but by the responsibility it carries.",
  primary: { href: "/biography", label: "Read the biography" },
  secondary: { href: "/contact", label: "Professional correspondence" },
};
