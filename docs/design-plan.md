# Design plan: ryanandstan.com

Prepared by Khush Goyal · November 2026

## 1. The concept: "The Annotated Practice"

Most consulting sites look the same: stock handshake photos, blue gradients, "unlock your potential".
Dr. Warren is not a generic consultant. He is a researcher who has sat in the CLO chair. So the site borrows
the language of an **academic paper** and gives it a **modern, boardroom finish**:

- **Footnote citations.** Claims carry small superscript markers [1] that open the actual paper. Proof, not adjectives.
- **Figures with captions.** Graphics are labelled like a journal: "Fig. 1. The R.A.C.E. loop".
- **Section marks.** Each section is numbered (§ 01, § 02), like a well-structured paper.
- **Marginalia.** Small side notes in the margin on desktop (dates, sources, context).
- **The R.A.C.E. loop** as the signature graphic: Research, Academics, Consulting, Executive Coaching feeding each other.

Brand words: Credible, Insightful, Principled. Everything below is tested against them.

## 2. Thinking from every perspective

| Perspective | What it asks | Our answer |
|---|---|---|
| CHRO or CEO (buyer) | Can he solve my people problem, and is he credible? | Problem-first Consulting page, real employers, research footnotes, clear next step |
| Programme chair (B-school) | Can he teach this course well? | Syllabus-style course cards, institutions, teaching hours |
| Senior leader (coaching) | Is it confidential and worth my time? | Calm coaching page, how sessions work, confidentiality up front |
| Sir (owner) | Does it feel like me, and is it easy to update? | Personal story, R.A.C.E., one data file, Markdown insights |
| Google | Can I understand and rank this? | Clean headings, schema (Person, ProfessionalService, Article, Breadcrumb, FAQ), sitemap, fast pages |
| Phone user | Is it quick and easy on a small screen? | Mobile-first layouts, 48 px tap targets, sticky contact on mobile |
| Accessibility | Can everyone use it? | AA contrast, keyboard paths, reduced-motion versions of every animation, alt text |
| Performance | Is it fast? | Static HTML, no animation library, self-hosted fonts, SVG graphics, lazy images. Target 95+ Lighthouse |

## 3. Visual system

| Element | Decision |
|---|---|
| Colours | Brand blue #03A8E1 (shapes, glow), Ink blue #0B5F86 (text, buttons), Red #EC1C24 (the spark: citations, active states, first letter), Navy #0D1B26 (dark chapters), Paper #FBFAF7 (warm off-white for "paper" sections) |
| Type | Alata for display. Roboto for reading. Fraunces italic for editorial accents (quotes, figure captions) |
| Icons | Lucide line icons at 1.75 stroke, in tinted rounded tiles. One icon per idea |
| Graphics | Orbit and loop forms from R.A.C.E., dot fields, fine grid lines, the RS monogram curve. No stock imagery |
| Photos | Real photos of Sir only, with a soft duotone treatment so mixed-quality photos look consistent |

## 4. Motion system

| Interaction | Where |
|---|---|
| Page transitions (native browser View Transitions, zero JS) | Every page change |
| Word-by-word headline reveal | Every page hero |
| R.A.C.E. orbit: travelling dot, nodes glow in turn | Home hero |
| Pinned scroll story with changing giant letter | Home |
| Count-up numbers and slow employer marquee | Home, About |
| Cursor spotlight on cards | Services, engagements |
| Line-draw timeline | How we work, About career |
| "Why people stay" dot field (Fig. 3) | Home research, Academics |
| Problem picker with animated answer | Consulting |
| Academic / Plain English toggle on research abstracts | Academics |
| Filter chips with animated grid | Engagements, Insights |
| Reading progress bar | Insight articles |
| Living gradient | Call to action bands |

All motion respects "reduce motion" and never hides content from search engines or screen readers.

## 5. Page by page

### Home
§01 Hero: headline with a live citation marker, R.A.C.E. orbit (Fig. 1) ·
§02 Credentials: employer marquee, count-ups ·
§03 R.A.C.E. pinned scroll story ·
§04 What we do: bento grid with icons and spotlight ·
§05 How we work: line-draw timeline ·
§06 Selected engagements ·
§07 Research: "Why do people stay?" dot field (Fig. 3) and papers ·
§08 The name: Ryan + Stan ·
Call to action.

### Consulting
Hero: "Bring us the problem, not the programme." ·
**Problem picker**: tap a challenge (Losing good people, Thin leadership bench, Restructuring or a merger,
Performance culture, Managers promoted without preparation) and see how we would approach it ·
Two services in detail · Engagement anatomy (scope, duration, what you receive) · Sectors (BFSI first) ·
FAQ (also gives Google FAQ results) · Call to action.

### Academics
Hero with teaching hours count-up · **Syllabus cards**: ten course areas styled as course catalogue entries ·
Institutions · Executive education formats · **Research**: each paper with an Academic / Plain English toggle and
DOI link · Fig. 3 dot field · For programme chairs: how to invite Sir.

### About Dr. Warren
Portrait with duotone · "Positivist by blood group, pragmatist by inclination…" (his own words, kept) ·
**Career timeline** drawn as you scroll (HSBC, Standard Chartered, ICICI Bank, Edelweiss, YES BANK, XLRI Ph.D., founding 2020) ·
Education and credentials · R.A.C.E. · The name story · LinkedIn.

### Executive Coaching
"A session in four movements" (Agree the goal, Reflect, Reframe, Review) · who it is for ·
confidentiality promise · call to action.

### Strategic Hiring
A funnel graphic from role definition to final decision · when to use it · call to action.

### Selected Engagements
Filter chips (All, Consulting, Government, Education) · "dossier" cards with icon, sector, nature of work ·
no outcome claims unless verified.

### Insights
Magazine layout: featured piece, topic filters, reading time · article pages with reading progress,
footnotes, author box, related posts · Markdown content.

### Contact
**Conversational form**: "What would you like to talk about?" chips first, then details · email, phone,
WhatsApp · reply-time promise · consent line (DPDP).

### 404
"This page did not stay." A nod to his attrition research, with links back.

## 6. SEO and technical
- One clear H1 per page, descriptive titles and meta descriptions, canonical URLs
- Schema: ProfessionalService, Person, BreadcrumbList, FAQPage (Consulting), ScholarlyArticle (papers), Article (insights)
- Open Graph images per page, sitemap, robots.txt, 301 redirects from old URLs
- Static HTML, fonts self-hosted, images as AVIF/WebP with sizes, no layout shift
- Analytics with enquiry events, SPF/DKIM/DMARC on the domain

## 7. Build order
1. Design system, components, all pages (this round)
2. Contact form backend, booking link, analytics
3. Photos and engagement notes from Sir
4. Insights articles, performance and accessibility pass, launch

---

## Version 2 (27 Nov 2026), after Khush's review

Feedback: too blank, sections too big, animation inconsistent, icons weak, add logos, less content.

| Change | What we did |
|---|---|
| Less blank | Brand-blue hero panel with the R.A.C.E. orbit and floating stat cards, navy page heroes with a big R.A.C.E. letter tile, colour-blocked cards (navy, blue, red) |
| Tighter | Section spacing roughly halved, smaller headings, home page about 55% shorter |
| One motion style | Only a fade-up on scroll and a small hover lift everywhere. The hero orbit is the only ambient animation |
| Better icons | Phosphor duotone icons with a brand-blue second tone, on tinted tiles |
| Logos | Official marks for HSBC and ICICI Bank shown as former employers. Slots ready for every client and institute in `public/logos/` (shown once permission is confirmed) |
| Less content | Each page cut to 2 or 3 sections plus the call to action |
| R.A.C.E. | Four colour panels that expand on hover (stacked cards on mobile) |
