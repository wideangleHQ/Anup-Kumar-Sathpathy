# DESIGN SYSTEM — ANUP KUMAR SATPATHY

**Project:** Personal Professional Portfolio  
**Design Direction:** The Distinguished Statesman × The Editorial Journal  
**Document:** design.md  
**Version:** 2.0  
**Status:** Approved visual direction / implementation specification

---

# 01. DESIGN VISION

## 1.1 Core Concept

Create a premium, sophisticated and timeless personal portfolio for Anup Kumar Satpathy, Indian Railway Traffic Service, 1993 Batch.

The website must communicate:

- Professional distinction.
- Institutional leadership.
- Public service.
- Administrative experience.
- Operational excellence.
- Professional achievements.
- Railway safety and development.

The website must feel like a combination of:

1. An international executive portfolio.
2. A luxury editorial publication.
3. A distinguished professional biography.
4. A carefully curated historical archive.

### Core creative statement

**A Journey Defined by Service.**

The design should establish authority through simplicity, typography, photography, composition and storytelling.

It must not resemble a generic corporate website, government portal or AI-generated landing page.

## 1.2 Design Philosophy

The following principles govern every design decision:

- Premium without being extravagant.
- Minimal without feeling empty.
- Professional without looking bureaucratic.
- Editorial without compromising usability.
- Creative without sacrificing readability.
- Sophisticated without unnecessary decoration.
- Modern without following short-lived design trends.

Every visual element must have a clear purpose.

---

# 02. VISUAL IDENTITY

## 2.1 Primary Design Direction

**The Distinguished Statesman**

Use this as the primary design language throughout the website.

Characteristics:

- Large editorial typography.
- Warm ivory backgrounds.
- Deep navy identity.
- Restrained bronze accents.
- Authentic professional photography.
- Asymmetrical layouts.
- Spacious compositions.
- Fine borders and dividers.
- Controlled visual hierarchy.

## 2.2 Secondary Design Direction

**The Editorial Journal**

Use for biography, career, achievements and media sections.

Characteristics:

- Magazine-inspired layouts.
- Large photographic compositions.
- Editorial image and text arrangements.
- Carefully structured content.
- Strong typography.
- Distinctive section transitions.

## 2.3 Supporting Direction

**The Editorial Journey**

Use selectively for:

- Hero transitions.
- Major career milestones.
- Featured achievements.
- Full-width photographic sections.

Do not make the entire website dark or cinematic.

---

# 03. COLOUR DESIGN SYSTEM

Establish a consistent colour system using CSS variables or the project's existing token architecture.

## 3.1 Primary Colour Palette

| Token | Hex | Purpose |
|---|---|---|
| Primary Navy | #172B3A | Primary identity |
| Deep Navy | #10212D | Dark backgrounds |
| Warm Ivory | #F6F3EC | Primary background |
| Pure White | #FFFFFF | Content surfaces |
| Muted Bronze | #A78B61 | Accent details |
| Charcoal | #1F2937 | Main text |
| Secondary Text | #68717A | Descriptions |
| Border | #DED8CD | Dividers and borders |
| Light Surface | #EFECE4 | Alternate sections |

## 3.2 Colour Distribution

Recommended approximate visual balance:

- 55% Warm Ivory / White.
- 25% Navy.
- 15% Photography.
- 5% Bronze accents.

This is a visual guideline, not a rigid mathematical restriction.

## 3.3 Colour Rules

1. Ivory is the dominant background.
2. Navy is the primary identity colour.
3. Bronze is a secondary accent, never a dominant colour.
4. Body text must maintain excellent readability.
5. Use consistent colours across all pages.
6. Do not introduce random colours for individual sections.
7. Do not use neon, glowing or highly saturated gradients.
8. Avoid unnecessary gradients and colour overlays.

## 3.4 Dark Sections

Dark navy is permitted for:

- Hero variations.
- Selected editorial transitions.
- Featured career stories.
- Closing section.
- Footer.

Use sufficient contrast for all text and controls.

---

# 04. TYPOGRAPHY SYSTEM

Typography is one of the most important parts of this website.

The website must have an editorial personality rather than the appearance of a standard SaaS or corporate template.

## 4.1 Primary Heading Typeface

**Cormorant Garamond**

Use for:

- Main hero headlines.
- Page titles.
- Editorial section headings.
- Featured statements.
- Large milestone numbers.
- Selected quotations.

Recommended weights:

- Regular 400.
- Medium 500.
- SemiBold 600, only where required.

Preferred style:

- Elegant serif.
- Natural letterforms.
- Refined proportions.
- Moderate line lengths.
- Comfortable line height.

## 4.2 Primary Body Typeface

**Manrope**

Use for:

- Paragraphs.
- Navigation.
- Buttons.
- Metadata.
- Timeline information.
- Descriptions.
- Labels.
- UI elements.

Recommended weights:

- Regular 400.
- Medium 500.
- SemiBold 600.
- Bold 700, sparingly.

## 4.3 Typography Scale

Use a fluid type system with `clamp()`.

| Element | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| Hero heading | 76–96px | 56–72px | 42–54px |
| Page heading | 60–72px | 48–56px | 38–46px |
| Section heading | 42–52px | 36–44px | 30–36px |
| Subheading | 24–30px | 22–26px | 20–24px |
| Card heading | 22–26px | 20–24px | 19–22px |
| Body | 17–18px | 16–18px | 16px |
| Supporting text | 14–15px | 14px | 13–14px |
| Navigation | 13–14px | 13px | 14px |

## 4.4 Typography Rules

- Use serif typography for major editorial statements.
- Use sans-serif typography for all functional interface elements.
- Avoid using more than two primary font families.
- Avoid excessive bold text.
- Maintain consistent heading hierarchy.
- Avoid unnecessary uppercase text.
- Use uppercase primarily for small navigation labels and metadata.
- Keep paragraphs readable and avoid excessively wide text blocks.
- Never use letter spacing as a substitute for proper typography.

### Line-height

| Content | Recommended line-height |
|---|---|
| Hero heading | 0.98–1.12 |
| Section headings | 1.05–1.2 |
| Paragraphs | 1.6–1.8 |
| Metadata | 1.4–1.5 |

Load font files efficiently and avoid unnecessary font weights.

Use local font files or an approved font provider. Include suitable fallback fonts.

---

# 05. SPACING & DIMENSION SYSTEM

Spacing must be consistent across the entire website.

Do not assign arbitrary margins and paddings independently to every section.

Use a defined spacing scale.

## 5.1 Base Spacing Scale

Base unit: 4px.

| Token | Value |
|---|---:|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-5 | 20px |
| space-6 | 24px |
| space-8 | 32px |
| space-10 | 40px |
| space-12 | 48px |
| space-16 | 64px |
| space-20 | 80px |
| space-24 | 96px |
| space-28 | 112px |
| space-32 | 128px |

Use these tokens consistently.

## 5.2 Main Container

Recommended maximum content width:

- Standard desktop: 1440px.
- Reading content: 760–860px.
- Editorial text and image sections: 1200–1320px.
- Full-width photography: viewport width.

### Horizontal page padding

| Screen | Padding |
|---|---:|
| Small mobile | 20px |
| Large mobile | 24px |
| Tablet | 32px |
| Laptop | 48px |
| Desktop | 64px |
| Large desktop | 80–96px |

Use responsive container padding rather than hardcoded section-specific values.

## 5.3 Vertical Section Spacing

| Section type | Desktop | Mobile |
|---|---:|---:|
| Major sections | 104–144px | 64–80px |
| Compact sections | 64–88px | 40–56px |
| Heading to content | 28–40px | 20–28px |
| Paragraph spacing | 16–24px | 14–20px |
| Card internal padding | 24–32px | 18–24px |

## 5.4 Whitespace Rules

Whitespace is intentional and must improve visual hierarchy.

Avoid:

- Excessive empty vertical gaps.
- Uneven section spacing.
- Large unused areas without visual purpose.
- Text floating without a clear alignment.
- Inconsistent container widths.
- Excessive padding inside small content blocks.

Whitespace must feel controlled, not accidental.

---

# 06. GRID & LAYOUT SYSTEM

## 6.1 Desktop Grid

Use a 12-column editorial grid.

Guidelines:

- Consistent column gaps.
- Flexible column spans.
- Asymmetrical content compositions.
- Large image areas.
- Balanced text-to-image ratios.

Do not force every section into identical columns.

## 6.2 Editorial Layout Patterns

Approved patterns:

1. 5/7 text-image split.
2. 6/6 balanced split.
3. 4/8 editorial split.
4. Full-width photographic section.
5. Asymmetrical image collage.
6. Vertical timeline.
7. Wide content with narrow supporting metadata.
8. Magazine-style image and text grid.

Each section should have a visual purpose and a clear hierarchy.

## 6.3 Layout Consistency

- Maintain common alignment points.
- Keep text and images aligned intentionally.
- Use consistent content containers.
- Use full-width layouts selectively.
- Avoid repeating the exact same layout for every section.

---

# 07. RESPONSIVE DESIGN SYSTEM

Responsive behaviour is mandatory.

The website must be designed for:

- Small mobile.
- Large mobile.
- Tablet.
- Laptop.
- Desktop.
- Large desktop.
- Foldable devices.

Use content-driven breakpoints rather than designing for specific device brands.

## 7.1 Suggested Breakpoints

| Breakpoint | Width |
|---|---:|
| Small mobile | 360px |
| Mobile | 480px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1280px |
| Large desktop | 1440px |
| Wide screens | 1600px+ |

## 7.2 Mobile Layout Rules

- Hero becomes a vertical editorial composition.
- Portrait must remain visually prominent.
- Navigation collapses into an accessible mobile menu.
- Two-column sections become one column.
- Timeline becomes vertical.
- Images use appropriate mobile crops.
- Typography scales fluidly.
- Buttons become comfortably touchable.
- No horizontal overflow.
- Avoid excessively long text lines.
- Maintain consistent side padding.

Do not simply shrink the desktop layout.

## 7.3 Tablet Layout Rules

- Maintain editorial composition where space permits.
- Adjust column ratios.
- Reduce oversized headings.
- Reposition images where required.
- Maintain generous but controlled spacing.
- Avoid awkward intermediate layouts.

## 7.4 Large Screen Rules

- Prevent excessively wide text blocks.
- Use maximum-width containers.
- Preserve visual balance.
- Scale hero typography carefully.
- Avoid stretching images unnaturally.

## 7.5 Foldable Devices

- Support narrow and expanded viewport states.
- Do not rely on device-specific dimensions.
- Ensure content reflows naturally.
- Prevent clipped navigation and image layouts.

## 7.6 Responsive Quality Requirement

Every section must be tested independently at:

360px, 390px, 480px, 768px, 1024px, 1280px, 1440px and 1920px.

Fix overflow, clipping, awkward text wrapping and unbalanced spacing.

---

# 08. NAVIGATION DESIGN

## Primary navigation

- Home
- Biography
- Journey
- Achievements
- Media
- Contact

## Navigation appearance

- Minimal and refined.
- Name-based identity.
- Small, well-spaced navigation links.
- Subtle active-page indication.
- No unnecessary decorative icons.

## Scroll behaviour

- Transparent or visually integrated over the hero where appropriate.
- Transition to an ivory or navy background after scrolling.
- Maintain sufficient contrast.
- Avoid large or distracting sticky headers.

## Mobile navigation

- Simple menu interaction.
- Accessible keyboard behaviour.
- Clear close action.
- Proper focus management.
- No excessive animation.

---

# 09. HOMEPAGE DESIGN SYSTEM

## 9.1 Hero Section

Primary direction: Editorial Portrait.

Composition:

- Large authentic professional portrait.
- Oversized serif headline.
- Name and professional designation.
- IRTS 1993 Batch identification.
- Short introduction.
- One primary CTA.
- Subtle railway-inspired imagery where appropriate.

Preferred headline:

**A Journey Defined by Service.**

Supporting copy:

"A professional journey shaped by railway operations, institutional leadership and a commitment to public service."

Design guidelines:

- Use an asymmetrical composition.
- Prioritise the portrait and headline.
- Maintain excellent readability.
- Avoid unnecessary content.
- Keep the hero responsive.
- Avoid placing too many buttons over the portrait.
- Do not use a fabricated portrait.

## 9.2 Introduction

Editorial biography layout with:

- Refined heading.
- Professional introduction.
- Authentic portrait.
- Link to complete biography.

## 9.3 Career at a Glance

Use large typography and verified information.

Avoid decorative statistic cards.

## 9.4 Career Timeline

- Clear chronological structure.
- Fine vertical line.
- Restrained milestone markers.
- Clear designation hierarchy.
- Supporting descriptions.
- Responsive layout.

## 9.5 Professional Contributions

Four content areas:

1. Railway Operations.
2. Commercial & Logistics Management.
3. Railway Safety.
4. Infrastructure & Passenger Services.

Use appropriate editorial imagery and meaningful descriptions.

## 9.6 Achievements

Use an elegant archive layout.

Include:

- Award name.
- Year.
- Issuing authority.
- Supporting description.
- Certificate or official evidence where available.

## 9.7 Media

Use an editorial publication grid.

Include original publication links and attribution.

## 9.8 Closing Section

Create a visually strong but restrained ending.

Use professional photography, a short concluding statement and clear navigation.

---

# 10. PHOTOGRAPHY & IMAGE SYSTEM

Photography is a major part of the brand identity.

## Priority

1. Authentic professional portrait.
2. Approved official event photographs.
3. Career milestone photographs.
4. Railway infrastructure photography.
5. Railway operations.
6. Logistics and freight photography.
7. Award photographs and documents.

## Image treatment

- Natural colour grading.
- Editorial cropping.
- Consistent visual quality.
- Appropriate image resolutions.
- Subtle contrast adjustments.
- Avoid excessive filters.
- Avoid artificial sharpening.

## Image ratios

| Use | Aspect ratio |
|---|---|
| Main hero | 4:5 or 3:4 |
| Editorial image | 4:3 |
| Wide feature | 16:9 |
| Gallery portrait | 3:4 |
| Gallery landscape | 4:3 |
| Media thumbnail | 16:9 |

Use responsive image sources and appropriate object positioning.

Never stretch images.

Do not use AI-generated imagery as evidence of real people, events, awards or achievements.

Illustrative railway photographs must not imply personal involvement in an event or project without evidence.

---

# 11. UI COMPONENT SYSTEM

## 11.1 Buttons

### Primary

- Navy background.
- White text.
- Manrope medium.
- Restrained corner radius.
- Subtle hover transition.

### Secondary

- Transparent or ivory background.
- Fine navy or bronze border.
- Clear hover state.

Button height:

- Desktop: 46–52px.
- Mobile: 46–52px.

Avoid oversized pill buttons and excessive button variants.

## 11.2 Borders

- Use thin borders.
- Prefer subtle ivory/grey borders.
- Bronze is reserved for selected highlights.
- Avoid thick decorative outlines.

## 11.3 Cards

Cards should be used only when content benefits from grouping.

Preferred:

- Flat editorial blocks.
- Image-led layouts.
- Minimal surfaces.
- Subtle separation.

Avoid wrapping every paragraph or section inside a card.

## 11.4 Timeline

- Thin line.
- Small milestone markers.
- Clear dates.
- Strong designation hierarchy.
- Restrained descriptions.

## 11.5 Media Components

- Large thumbnails.
- Publication metadata.
- Clear article title.
- Simple link treatment.
- Consistent image ratios.

## 11.6 Form Components

- Minimal input styling.
- Clear labels.
- Accessible focus states.
- Proper validation messages.
- Comfortable spacing.
- No unnecessary icons.

---

# 12. ANTI-AI-SLOP & DESIGN RESTRICTIONS

This section is mandatory.

The website must not look like a generic AI-generated portfolio.

## 12.1 Avoid Generic AI Website Patterns

Strictly avoid:

- Generic gradient hero sections.
- Purple/blue AI-style gradients.
- Glassmorphism.
- Glowing borders.
- Neon accents.
- Excessive floating elements.
- Random decorative circles.
- Unnecessary background blobs.
- Repeated rounded cards.
- Overly symmetrical template layouts.
- Excessive pills and chips.
- Fake dashboard-style statistics.
- Unnecessary icon collections.
- Generic stock photography.
- Artificial testimonial sections.
- Fake professional quotations.
- Repeated three-column feature grids.
- Unnecessary decorative badges.
- Oversized animated cursors.
- Excessive parallax.
- Unnecessary 3D objects.
- Decorative elements without a clear purpose.

## 12.2 Avoid Overuse of Icons

Do not use Lucide or other icon libraries for every navigation item, heading or feature.

Use text labels and typography wherever possible.

Icons should appear only when they improve usability.

## 12.3 Avoid Unnecessary Containers

Not every piece of content needs:

- A card.
- A border.
- A shadow.
- A background.
- Rounded corners.

Use editorial spacing and alignment instead.

## 12.4 Avoid Template Repetition

Do not repeat the same section composition throughout the website.

Use variation through:

- Image placement.
- Column ratios.
- Typography.
- Background transitions.
- Content hierarchy.
- Editorial storytelling.

The visual language must remain consistent while layouts remain interesting.

## 12.5 Avoid Artificial Content

Never create:

- Fake statistics.
- Fake achievements.
- Fake awards.
- Fake quotations.
- Fake endorsements.
- Fake testimonials.
- Invented professional responsibilities.

Content authenticity is a design and credibility requirement.

## 12.6 No Decorative Overengineering

Every animation, border, icon, shadow and decorative element must justify its presence.

If an element does not improve hierarchy, usability or storytelling, remove it.

---

# 13. MOTION & INTERACTION

Use motion selectively.

Approved:

- Gentle fade-in.
- Subtle image reveal.
- Controlled text transitions.
- Smooth navigation transitions.
- Subtle scroll-based reveals.
- Small hover feedback.
- Smooth anchor scrolling.

Avoid:

- Constant motion.
- Excessive parallax.
- Long animation sequences.
- Heavy 3D transitions.
- Cursor-following decorations.
- Distracting loading animations.

## Performance

- Prefer CSS transitions for simple interactions.
- Use Framer Motion or GSAP only where necessary.
- Avoid unnecessary animation dependencies.
- Respect reduced-motion preferences.
- Maintain smooth scrolling on lower-end mobile devices.

---

# 14. ACCESSIBILITY

Target WCAG 2.2 AA.

Requirements:

- Semantic HTML.
- Correct heading hierarchy.
- Keyboard navigation.
- Visible focus states.
- Accessible menus.
- Meaningful image alt text.
- Sufficient contrast.
- Descriptive links.
- Accessible form labels.
- Reduced-motion support.
- Screen-reader-friendly content.

Do not sacrifice accessibility for visual effects.

---

# 15. PERFORMANCE & TECHNICAL DESIGN

The website must remain lightweight.

Requirements:

- Optimised responsive images.
- Modern image formats where supported.
- Lazy loading below the fold.
- Proper image dimensions to prevent layout shifts.
- Minimal JavaScript.
- Efficient font loading.
- No unnecessary third-party scripts.
- Proper caching.
- Optimised page rendering.
- Excellent Core Web Vitals.

Target:

- Lighthouse Performance: 90+ where practical.
- Accessibility: 95+.
- Best Practices: 95+.
- SEO: 95+.

These are quality targets, not guaranteed scores.

---

# 16. CONTENT MANAGEMENT

The design system must support future CMS integration.

Required content models:

- Biography.
- Career milestones.
- Professional designations.
- Awards.
- Achievements.
- Publications.
- Gallery photographs.
- SEO metadata.

CMS content must automatically follow the same typography, spacing, image and layout rules.

Do not allow content updates to break the visual system.

---

# 17. RESPONSIBILITY & CONTENT AUTHENTICITY

This is a personal professional website.

It must not imply that it is an official Indian Railways website.

Use official designations only after verification.

Clearly distinguish:

- Individual achievements.
- Divisional achievements.
- Organisation-wide achievements.
- Published media claims.

Use authentic, approved photographs.

Use original source links for publications.

Do not imply government endorsement.

All personal biography and professional claims must be approved before publication.

---

# 18. IMPLEMENTATION RULES

Before implementing any page:

1. Read this complete design.md.
2. Inspect the existing project structure.
3. Identify existing design tokens and reusable components.
4. Preserve the approved visual direction.
5. Implement reusable components.
6. Maintain consistent spacing and typography.
7. Test responsive layouts.
8. Verify all images.
9. Test interactions.
10. Review the final result against this document.

Do not independently introduce a new design system.

Do not add unrelated features or backend functionality.

Any proposed deviation from the design system must be justified and approved.

Update this document when a fundamental design decision changes.

---

# 19. FINAL DESIGN QUALITY CHECKLIST

Before considering a page complete, verify:

- [ ] Correct typography and font weights.
- [ ] Correct colour tokens.
- [ ] Consistent horizontal padding.
- [ ] Consistent vertical spacing.
- [ ] Proper text hierarchy.
- [ ] Balanced image and text compositions.
- [ ] No unnecessary cards.
- [ ] No excessive icons.
- [ ] No AI-generated visual clichés.
- [ ] No fabricated content.
- [ ] Responsive mobile layout.
- [ ] Responsive tablet layout.
- [ ] Responsive desktop layout.
- [ ] No horizontal overflow.
- [ ] Accessible interactions.
- [ ] Optimised images.
- [ ] Smooth and restrained animations.
- [ ] No layout shifts.
- [ ] Consistent navigation.
- [ ] Consistent footer.
- [ ] Content accuracy verified.

---

# 20. DESIGN PRINCIPLE

**Distinction through simplicity.**

The website must earn its visual distinction through:

- Typography.
- Photography.
- Composition.
- Editorial storytelling.
- Professional credibility.
- Consistent spacing.
- Thoughtful interaction.

It should feel deliberately designed by an experienced digital art director, not assembled from a generic AI website template.

**Final creative direction: The Distinguished Statesman × The Editorial Journal.**
