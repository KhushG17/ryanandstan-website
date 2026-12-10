# Go-live plan: ryanandstan.com

Prepared 10 Dec 2026. Nothing in this plan has been started yet unless it is marked **Done**.
Owners: **Us** = Khush / dev, **Sir** = Dr. Patrick, **STAB** = Digital STAB (outgoing agency).

---

## 0. Where we are

| Area | Status |
|---|---|
| Design and build: 12 pages (Home, Consulting, Academics, Executive Coaching, Strategic Hiring, About, Engagements, Insights, Contact, Privacy, Terms, 404) | Done |
| Responsive checks at 375, 820, 1120 and 1440 px, no sideways overflow, no console errors | Done (full device QA still to do, section 9) |
| Page titles, descriptions, canonical tags, Open Graph tags, structured data | Done (fixes needed, section 5) |
| Contact form | Built, **no backend** (opens the visitor's email app) |
| Analytics, cookie consent | Not built |
| Image optimisation | Not done (one image is 2.2 MB) |
| Hosting, domain, DNS, email security | Not started |
| Client approvals | One email to Sir with the live staging link (section 14) |

---

## 1. Content and decisions to close before launch

- [ ] **1.1 Approvals email to Sir** (Us). Photos, copy, legal pages. List in `still-needed.md`. Send it with the staging link (section 14).
- [ ] **1.2 LLPIN** (Sir). Goes in the footer, Privacy Policy and Terms.
- [ ] **1.3 Insights page vs "no blogs"** (Us, decision). The page currently says *"The first articles are being written now"* and lists eight topics. That promises articles we are not doing. Options:
  - a) Keep Insights as plain-English research notes plus a LinkedIn link, and remove the "Coming next" block **(recommended)**.
  - b) Remove Insights from the navigation and keep the research only on Academics.
- [ ] **1.4 Booking** (decision). The proposal promised "WhatsApp **and booking**". WhatsApp is done, but there is no booking link. Options:
  - a) A Google Calendar appointment schedule. It is free with Google Workspace and adds a "Book a call" button on Contact. **(recommended)**
  - b) Calendly free.
  - c) Agree with Sir to drop booking.
- [ ] **1.5 Merged pages** (Sir, confirm in the approval email). Four old pages were folded into new ones, and the old links redirect:
  - Partner → About
  - Research → Academics
  - Strategic Resourcing → Strategic Hiring
  - Creating Learning Strategies → Consulting
- [ ] **1.6 Legal pages** (Sir / his advisor). Review the Privacy Policy (DPDP Act 2023) and the Terms. Once the form, analytics and cookie tools are chosen, update the Privacy Policy to name them.
- [ ] **1.7 Final content sweep** (Us):
  - no em dashes
  - "Gurugram" everywhere
  - no Corona Remedies
  - the UFO Moviez EBITDA goal never presented as a result
  - phone, WhatsApp, email and LinkedIn links correct
  - all four DOIs open
  - footer year and address correct
  - spell-check every page

---

## 2. Scope: what we promised, what we delivered, what we did not promise

Source: Website Proposal (12 Nov 2026) and Terms and Conditions (6 Dec 2026).

### 2.1 Promised in the proposal (Rs 40,000 build)

| Promised | Status | What is left |
|---|---|---|
| Fresh modern design, current logo and colours, mobile-first | Done | Device QA (section 9) |
| All current pages rebuilt with clearer content | Done | 4 pages merged, confirm with Sir (1.5) |
| Working buttons, WhatsApp, tappable email and phone | Done | Test on real phones |
| Booking | **Not built** | Decide (1.4) |
| Short enquiry form | Built | Backend, spam protection, testing (section 3) |
| Credentials, clients and research shown properly | Done | ICF now shown. Photo clearance pending |
| Search and sharing: titles, descriptions, LinkedIn and WhatsApp previews, Google Search Console | Partly | Correct share image size, sitemap, Search Console (section 5) |
| Fast loading, optimised images, lightweight code | **Not done** | Section 8 |
| Security: HTTPS, security settings, SPF / DKIM / DMARC | Not started | Sections 4 and 11 |
| Privacy policy | Draft | Legal review (1.6) |
| Cookie consent | **Not built** | Section 10 |
| Accessibility fixes | Partly | Audit (9.4) |
| Google Analytics, visitor and enquiry tracking | **Not built** | Section 10 |
| Old page links redirected | Rules written, **wrong format for Hostinger** | Convert to `.htaccess`, add old PDF links (6.3) |
| Up to two rounds of changes | Internal iterations so far | The approval email starts Sir's **round 1**. Track rounds in writing |
| Timeline 4 to 6 weeks from content | Content arrived 22 Nov and 4 Dec | Target launch date to agree |

### 2.2 Delivered beyond the proposal (goodwill, worth naming to Sir)
- New pages: Selected Engagements, Insights, Terms of Use, custom 404
- Interactive pieces:
  - the Consulting problem picker
  - Academic / Plain English paper toggle
  - Fig. 1 research diagram
  - coaching orbit
  - hiring path
  - animated process steps
- Structured data beyond Organization and Person: FAQ, ScholarlyArticle, BreadcrumbList
- Self-hosted fonts and icons (no third-party font requests)

### 2.3 Not promised (out of scope unless quoted separately)
- **Ongoing SEO and content** (the optional "digital transformation" package, priced separately):
  - keyword plan, 2 articles a month
  - Google Business Profile updates
  - LinkedIn posts (about 8 a month)
  - festival and event posts
  - brand kit for social profiles
  - monthly report and call
- **Blog / articles**. Not covered (decided 10 Dec)
- Career dates and job titles on About. Not adding (decided 10 Dec)
- Writing new copy beyond the site pages, photography, video, logo redesign
- Email hosting itself (Google Workspace is Sir's own paid service), the domain fee, paid tools or plugins
- A content management system. Updates go through maintenance (up to 2 hours a month from 1 Feb 2027)
- Hindi or other language versions

### 2.4 Grey areas to settle with Sir (one line each in the email)
- **Google Business Profile.** The proposal lists only GBP *updates*, under the optional package. Recommendation: do the one-time claim and setup at launch as goodwill. Ongoing posting stays in the optional package.
- **LinkedIn profile touch-ups** (website link, Featured section, banner). Same treatment: one-time basics at launch, ongoing work optional.
- **Hosting cost between launch and 1 Feb 2027.** Hosting is held in Khush's name. Confirm the first year starts from the maintenance date and that the pre-February period is included.

---

## 3. Forms

Current state: two-step form (topic, then details and consent). Submitting opens a `mailto:` link.

- [ ] **3.1 Choose the backend** (Us + Sir OK)

  | Option | Cost | Notes |
  |---|---|---|
  | **A. PHP handler on Hostinger, sending through Google Workspace SMTP (app password)** | Free | Data stays on our host. Mail comes from Sir's own domain, so best deliverability. **Recommended** |
  | B. Web3Forms | Free tier | No server code. Data passes through a third party, which must be named in the Privacy Policy |
  | C. Formspree | Free up to 50 a month | Same as B, lower free limit |

- [ ] **3.2 Spam protection.** Hidden honeypot field plus Cloudflare Turnstile (free, no puzzles), or a honeypot plus a time check if Cloudflare is not used.
- [ ] **3.3 Server-side validation.** Required fields, email format, length limits, strip HTML.
- [ ] **3.4 Messages.** Success and failure messages on the page, so the visitor is never left unsure. Keep the `mailto` fallback only on error.
- [ ] **3.5 What lands in the inbox.** Notification to `consultant@ryanandstan.com` with subject `Website enquiry: <topic>`, reply-to set to the visitor, and the topic, name, organisation, role, email, phone and message.
- [ ] **3.6 Auto-reply to the visitor** (optional, Sir to decide). A one-line acknowledgement, with no reply-time promise.
- [ ] **3.7 Consent.** The checkbox already exists. Log consent with a timestamp in the email.
- [ ] **3.8 Analytics event** `generate_lead` on success, with the topic as a parameter (section 10).
- [ ] **3.9 Test matrix:**
  - each topic (consulting, academics, coaching, hiring, other) and the `?topic=` preselect from every page button
  - Gmail, Outlook and phone mail apps
  - spam folder check
  - empty and invalid inputs

---

## 4. Email (Google Workspace on consultant@ryanandstan.com)

The site does not host email. Email stays on Sir's Google Workspace. Our job is to protect it and not break it during the move.

- [ ] **4.1 Get admin access** (Sir / STAB). admin.google.com for `consultant@ryanandstan.com`. Confirm who the super admin is and that recovery is on Sir's phone or email.
- [ ] **4.2 Record current DNS** before touching anything. Export every record (MX, TXT, CNAME, A), screenshot it, and save the export in `04-admin/` (section 13).
- [ ] **4.3 Keep the MX records unchanged** through the move. **This is the biggest risk to email.**
- [ ] **4.4 SPF.** One TXT record: `v=spf1 include:_spf.google.com ~all`. If the form ever sends through Hostinger's own mail, add Hostinger's include, but option 3.1A avoids that.
- [ ] **4.5 DKIM.** Generate a 2048-bit key in the Admin console (Apps › Gmail › Authenticate email), add the TXT record, then click "Start authentication".
- [ ] **4.6 DMARC.** Start with `v=DMARC1; p=none; rua=mailto:<reports address>`. Review the reports after 2 to 4 weeks, then move to `p=quarantine`.
- [ ] **4.7 Verify.** Send to Gmail and check "Show original" for SPF, DKIM and DMARC = PASS. Also run mail-tester.com (aim for 9/10 or better).
- [ ] **4.8 Optional.** Professional signature for Sir with the website link (no tracking pixels).

---

## 5. SEO (technical and on-page)

Done: unique titles and descriptions per page, canonical tags, Open Graph and Twitter tags, `robots.txt`, structured data (ProfessionalService, Person, FAQPage, ScholarlyArticle, BreadcrumbList), self-hosted fonts, semantic headings, alt text on images.

- [ ] **5.1 Sitemap.** `robots.txt` points to `sitemap-index.xml`, but **no sitemap is generated yet**. Add `@astrojs/sitemap`, and exclude the 404 page.
- [ ] **5.2 Share image.** The current `og:image` is `banner.jpg` at **1280×320, the wrong shape**, so LinkedIn and WhatsApp will crop it badly. Make a 1200×630 image: one default, and ideally one per main page. Add `og:image:width`, `og:image:height` and `og:image:alt`.
- [ ] **5.3 Favicons.** Only `favicon.svg` exists. Add:
  - `favicon.ico` (32 px)
  - `apple-touch-icon.png` (180 px)
  - 192 and 512 PNGs with `site.webmanifest`
  - `theme-color`
- [ ] **5.4 Structured data checks:**
  - Add `sameAs` to the Organization and Person records: LinkedIn, and Google Scholar / ORCID / ResearchGate if they exist (ask Sir).
  - Add `hasCredential` for the ICF ACC and the Ph.D.
  - Add `knowsAbout` topics.
  - Make the logo URL absolute.
  - Run every page through Google's Rich Results Test and the schema.org validator.
- [ ] **5.5 Title and description review.** Each title under about 60 characters, each description 140 to 160. Primary terms:
  - "executive coach Gurugram"
  - "HR consulting Gurugram"
  - "strategic HR consulting India"
  - "leadership development"
  - "visiting faculty HR"
  - "Dr. Warren Stanley Patrick"
- [ ] **5.6 Heading and content checks.** One H1 per page, logical H2/H3 order, internal links between related pages (Consulting ↔ Engagements ↔ Academics research).
- [ ] **5.7 Image SEO.** Descriptive file names on new exports and meaningful alt text (decorative images keep empty alt).
- [ ] **5.8 Search engine signals:**
  - No `noindex` on the live site.
  - **Do** use `noindex` (plus a password if possible) on the staging site.
  - Choose a single canonical host (`https://ryanandstan.com`, with www redirecting to it) and keep trailing-slash rules consistent.
- [ ] **5.9 Google Search Console** (in scope):
  - Verify the domain property with a DNS TXT record.
  - Submit the sitemap.
  - Use URL Inspection on the 12 pages.
  - Watch Coverage and Page experience for 4 weeks.
  - Remove the old WordPress URLs that no longer exist.
- [ ] **5.10 Bing Webmaster Tools.** Import from Search Console (a few minutes). Bing also feeds ChatGPT search and Copilot, so it helps AEO (section 6.5).
- [ ] **5.11 Old URL check after launch.** Crawl the old sitemap list and confirm each URL 301s to the right page (6.3).

## 6. Local SEO, AEO and entity work

### 6.1 Google Business Profile (grey area, see 2.4)
- [ ] Check whether a profile already exists for "Ryan and Stan Partners LLP". Claim it, or create one as a **service-area business**: hide the street address if Sir prefers, and serve Gurugram, Delhi NCR and India.
- [ ] Category: "Business management consultant", with secondaries "Human resource consulting" and "Executive coach" (check the available category names).
- [ ] NAP exactly as on the website: name, address, phone `+91 97692 30000`, website `https://ryanandstan.com`.
- [ ] Hours, a 750-character description (same positioning line), services list, logo, cover photo and 5 to 10 real photos (only cleared ones).
- [ ] Verification: video or postcard. Sir must be available for it.
- [ ] Add a UTM to the website link (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`) so GBP traffic shows in GA4.

### 6.2 Citations and consistency
- [ ] Use the same name, address, phone and website everywhere: LinkedIn (Sir's profile and a company page if one exists), GBP, Bing Places (import from GBP), Apple Business Connect (optional), and IndiaMART / Justdial only if Sir wants them (usually not, for this audience).
- [ ] Use the same spelling of the name everywhere: "Dr. Warren Stanley Patrick".

### 6.3 Redirects from the old site (in scope)
- [ ] Convert `public/_redirects` (Netlify/Cloudflare format) to `.htaccess` 301 rules for Hostinger.
- [ ] Add redirects for the **four old research PDFs** (`/wp-content/uploads/...pdf`) to `/academics/#research` or to the DOIs. Get the exact old URLs from `03-old-site-export`.
- [ ] Catch-alls for `/wp-admin`, `/wp-login.php`, `/feed/`, `/?p=`, category and author URLs: send them to the home page or return 410.

### 6.4 Profiles that help Google recognise Sir as an entity (knowledge panel)
- [ ] Google Scholar profile, ORCID iD and ResearchGate (ask Sir which exist), linked from About and in `sameAs`.
- [ ] Emerald author pages for the four papers, linked from Academics if available.
- [ ] Optional: a Wikidata item for Sir (only if he is comfortable with it, and with citations).

### 6.5 AEO / GEO (being cited by AI search)
- [ ] `llms.txt` at the site root: a short plain-text summary of who Sir is, the services, the institutions, the papers with DOIs, and contact details.
- [ ] Clear question-and-answer content already exists on the Consulting FAQ. Consider 3 to 5 short Q&As on Coaching and Hiring (page copy, not blogs).
- [ ] Consistent one-line positioning sentence on the website, LinkedIn headline, GBP description and email signature.
- [ ] Allow AI crawlers in `robots.txt` (the current rule allows all). Decide with Sir whether to block any of them. Recommendation: allow.
- [ ] After launch, test a few prompts in ChatGPT, Perplexity, Gemini and Copilot ("executive coach Gurugram HR research", "Dr. Warren Stanley Patrick") and record the baseline.

---

## 7. Social media optimisation (launch basics; ongoing work is the optional package)

- [ ] **7.1 Link previews.** Test the share image (5.2) with the LinkedIn Post Inspector, a WhatsApp chat preview and the Facebook Sharing Debugger.
- [ ] **7.2 Sir's LinkedIn profile:**
  - Website link to `https://ryanandstan.com` (with UTM)
  - Featured section: website, Consulting page, the 2025 paper
  - Banner in the site's style (1584×396)
  - Headline aligned with the positioning
  - ICF ACC under Licences and certifications
- [ ] **7.3 LinkedIn company page** (if one exists or Sir wants one): logo, cover (1128×191), about text, website and the same NAP.
- [ ] **7.4 WhatsApp Business profile** on the site's number: business name, description, website, email, address and hours. Optional quick replies.
- [ ] **7.5 Footer and contact social links.** LinkedIn and WhatsApp are already there. Add others only if active.
- [ ] **7.6 Launch announcement post** on LinkedIn (Sir posts it; we can draft one if he wants).

---

## 8. Page speed

Measured now:
- Built site about 6 MB in total.
- `hero-portrait.png` is **2.2 MB** (1672×941).
- `warren-portrait-cutout-hero.png` is 488 KB, and several photos are 100 to 216 KB JPEGs at full size.
- One JS bundle of 151 KB (GSAP, ScrollTrigger, SplitText, Lenis).

- [ ] **8.1 Images.**
  - Move images from `public/` to `src/assets/` and use Astro `<Picture>`: AVIF and WebP, a `srcset` per breakpoint, width and height set.
  - Target the home hero image under 200 KB on desktop and under 90 KB on mobile.
- [ ] **8.2 Hero (LCP) image.** `fetchpriority="high"`, preload, no lazy loading, correct `sizes`.
- [ ] **8.3 Lazy loading.** Keep `loading="lazy"` on everything below the fold (already used on most images).
- [ ] **8.4 Fonts.** Preload the Inter Tight variable woff2 (Latin subset only), keep `font-display: swap`.
- [ ] **8.5 JavaScript.** Load the motion script after first paint. Check that SplitText and Lenis are only loaded where they are used. Target under 100 KB of JS on first load.
- [ ] **8.6 Caching** (`.htaccess` on Hostinger, or Cloudflare):
  - `/_astro/*` cached for 1 year (immutable)
  - images cached for 30 days
  - HTML not cached long
- [ ] **8.7 Compression.** Brotli or gzip on (Hostinger and Cloudflare both support it).
- [ ] **8.8 Preloader.** It shows once per session (about 2 s, capped at 4 s) and is skipped with reduced motion. Check it does not hurt the LCP score in PageSpeed; if it does, keep it on the home page only.
- [ ] **8.9 Targets.**
  - PageSpeed Insights on mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100.
  - LCP under 2.5 s, CLS under 0.1, INP under 200 ms.
  - Test Home, Consulting, About and Contact, and record the results in the launch report.

---

## 9. Responsiveness, accessibility and QA

### 9.1 Device and browser matrix
- [ ] Widths: 320, 360, 375, 390, 414, 768, 820, 1024, 1280, 1440 and 1920 px, plus landscape phone.
- [ ] Real devices: an iPhone (Safari), an Android phone (Chrome), an iPad, a Windows laptop (Edge and Chrome) and a Mac (Safari) if available.
- [ ] Touch: the 5Cs circles and card hover effects work without hover; the picker, paper toggle and filter work by tap.
- [ ] The floating WhatsApp and back-to-top buttons don't cover content or the iPhone home bar.
- [ ] Mobile menu opens and closes, focus is trapped while it is open, and Escape closes it.

### 9.2 Functional
- [ ] Every link and button (internal, mailto, tel, WhatsApp, DOIs, LinkedIn). Use a link checker on the built site.
- [ ] `?topic=` preselect from every CTA, form steps 1 and 2, and the 404 page.
- [ ] Redirects (6.3) after deploy.

### 9.3 Motion
- [ ] Reduced-motion setting: everything still shows and nothing is hidden.
- [ ] JavaScript blocked: all content still visible (fallbacks exist, re-test).

### 9.4 Accessibility (WCAG 2.1 AA, in scope as "accessibility fixes")
- [ ] Colour contrast, especially light text on photos and the small blue labels.
- [ ] Keyboard-only walk-through of every page, with visible focus.
- [ ] Screen reader spot check (NVDA, VoiceOver) on Home, Consulting and Contact.
- [ ] Form labels, error messages and required fields announced.
- [ ] axe DevTools or Lighthouse accessibility pass on all 12 pages.

---

## 10. Analytics and cookie consent (in scope)

- [ ] **10.1 GA4 property** in **Sir's** Google account. Add Khush as editor.
- [ ] **10.2 Cookie consent banner:**
  - Accept / Reject / Settings
  - analytics off until accepted (Google Consent Mode v2)
  - remembers the choice
  - a link in the footer to change it
  - Lightweight, self-hosted, no heavy third-party script.
- [ ] **10.3 Events:**
  - `generate_lead` (form success, with the topic)
  - `click_email`, `click_phone`, `click_whatsapp`
  - `click_linkedin`
  - `click_doi` (which paper)
  - `book_call` (if 1.4 goes ahead)
  - Mark `generate_lead` as a key event.
- [ ] **10.4 Link Search Console to GA4.**
- [ ] **10.5 Privacy Policy update.** Name GA4, the form service and Turnstile (if used), the retention period and the contact for data requests.
- [ ] **10.6 Optional.** Microsoft Clarity. Probably not needed for this audience, and it adds weight and consent complexity.

---

## 11. Domain, DNS and hosting (Hostinger)

### 11.1 Accounts (who owns what)

| Account | Owner | Notes |
|---|---|---|
| Domain `ryanandstan.com` | Sir (GoDaddy) | Renewal about Rs 1,887 a year, paid by Sir |
| DNS | Cloudflare on `warren.s.patrick@gmail.com` (planned), or GoDaddy | Decide at 11.3 |
| Hosting | Hostinger, in Khush's name | Covered by maintenance from 1 Feb 2027 |
| Email | Google Workspace, Sir | Untouched except SPF, DKIM, DMARC |
| GA4, Search Console, GBP | Sir's Google account, Khush as user | |

### 11.2 Before the switch
- [ ] Hostinger plan. A web hosting plan with PHP (for form option 3.1A), free SSL and enough bandwidth (the proposal cap is about 50k visits or 100 GB a month).
- [ ] **Staging.** Upload the build to a Hostinger temporary domain or `staging.ryanandstan.com`, with `noindex` and ideally password protection. This is the link for the approval email.
- [ ] Back up the old WordPress site (STAB, Option A already agreed). Get the files and database export and store them in `04-admin/old-site-backup/`.
- [ ] Record all current DNS records (4.2). Lower the TTL on the A / CNAME records to 300 s a day before launch.
- [ ] Get access to GoDaddy (Sir), Cloudflare (Sir) and the current host or WordPress (STAB).

### 11.3 DNS route (choose one)
- **A. Cloudflare in front** (planned in the handover). Nameservers at GoDaddy point to Cloudflare. In Cloudflare:
  - an A record for `@` pointing to the Hostinger IP, and a CNAME for `www` pointing to `@`
  - SSL mode **Full (strict)**
  - "Always use HTTPS" on, Brotli on
  - the MX and TXT records copied exactly

  Free plan. This gives caching, Turnstile and DDoS protection.
- **B. No Cloudflare.** Point GoDaddy DNS straight at Hostinger and use Hostinger's free SSL. Simpler, but fewer tools.

### 11.4 Server setup (`.htaccess` on Hostinger)
- [ ] Force HTTPS and the non-www host, both with 301 redirects.
- [ ] Old URL 301s (6.3).
- [ ] `ErrorDocument 404 /404.html`.
- [ ] Security headers:
  - `Strict-Transport-Security` (after HTTPS is confirmed)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy`
  - `X-Frame-Options: SAMEORIGIN`
  - a Content-Security-Policy, tested in report-only mode first
- [ ] Caching and compression (8.6 and 8.7).
- [ ] Block directory listing.

### 11.5 Deploy method
- [ ] Build locally (`npm run build`) and upload `dist/` to `public_html` over SFTP, **or** use Hostinger's Git deploy from a private GitHub repo (recommended, see 13.3).
- [ ] Write the deploy steps into `website/docs/deploy.md` so maintenance is repeatable.

---

## 12. Launch day runbook

1. Final build from the approved version. Tag it `v1.0` in git.
2. Upload to Hostinger and test on the temporary domain one last time.
3. Remove `noindex` and staging protection from the production build.
4. Switch DNS (A / CNAME only; MX untouched).
5. Wait for propagation, then check HTTPS, `www` → non-www and the SSL padlock on every page.
6. Test every page, the form end to end (a real email arriving), phone / WhatsApp / email links and the old URL redirects.
7. Send test emails to and from `consultant@ryanandstan.com`, and confirm mail still flows.
8. Submit the sitemap in Search Console and Bing, and request indexing for the key pages.
9. Check GA4 Realtime, the consent banner and the lead event.
10. Raise the 50% launch invoice (Rs 20,000 plus GST, if applicable).
11. **Rollback.** If something breaks, point the A record back to the old host (keep the old IP noted). Email is unaffected because MX never changes.

---

## 13. Centralise the project folder

Current root contents and what to do with each (do not delete anything in `01-client-inputs` or `02-deliverables`):

| Item | What it is | Proposed action |
|---|---|---|
| `01-client-inputs/` | Sir's files, photos, documents, legal | Keep as is |
| `02-deliverables/` | Proposal, audit, analysis, T&C (+ `archive-v1`) | Keep. Add `launch/` for the launch report and handover docs |
| `03-old-site-export/` | WordPress export, reference only | Keep (needed for redirects 6.3) |
| `website/` | The site code | Keep |
| `website/docs/` | brief, content-plan, design-plan, still-needed, launch-plan | Keep as the single place for working docs |
| `_logos_extract/` | 10 logos, the **same files as `website/public/logos/`** | Delete (needs your OK) |
| `_preserved/` | 9 Dec copies of docs, config and old content | Check against `website/`, then delete or move into `02-deliverables/archive-v1/` |
| `.superpowers/` | Brainstorm scratch files | Delete |
| `website/dist/`, `website/.astro/` | Build output and cache, regenerated every build | Leave. Excluded from git |
| `README.md` | Status dated 23 Nov | Update to the single entry point (13.2) |
| *(new)* `04-admin/` | Accounts register (no passwords), DNS export, invoices, approval emails, old-site backup | Create |

- [ ] **13.1** Create `04-admin/accounts-register.md`. For each service: owner email, who has access, whether 2FA is on, and the renewal date. **No passwords**; those go in a password manager.
- [ ] **13.2** Rewrite the root `README.md` as one page:
  - status
  - folder map
  - links to `launch-plan.md`, `still-needed.md`, `brief.md` and `deploy.md`
  - key contacts
- [ ] **13.3 Version control.** `website/` is **not a git repo**, so a deleted file is gone for good. Run `git init`, add `.gitignore` (node_modules, dist, .astro) and push to a private GitHub repo. Maintenance promises "code backups", and this is the backup.

---

## 14. Approval email to Sir (one email, after staging is up)

Include:
1. The staging link (and password, if set) and the pages to look at.
2. **Approvals needed:**
   - group photos
   - each piece of copy in `still-needed.md`
   - the legal pages
   - the merged old pages (1.5)
3. **Information needed:** LLPIN, GoDaddy access, Cloudflare account, Google Workspace admin access, and Scholar / ORCID / ResearchGate links (if any).
4. **Decisions:**
   - booking (1.4)
   - form auto-reply (3.6)
   - Google Business Profile setup (2.4)
   - Insights wording (1.3)
5. **What happens at launch:**
   - form activation
   - email security (SPF, DKIM, DMARC)
   - domain and DNS switch
   - Hostinger hosting
   - analytics with cookie consent
   - Search Console
6. A proposed launch date, and a note that his feedback is **change round 1 of 2**.
7. A short "beyond the proposal" line (2.2), and a reminder that ongoing SEO, LinkedIn and posts are the optional package (2.3).

---

## 15. After launch

- **Week 1.**
  - Search Console coverage and errors, any 404s from old links, a form test every two days, GA4 data flowing.
  - Write a short **launch report** for Sir in `02-deliverables/launch/`: PageSpeed scores, what was set up, the accounts list and how to request changes.
- **Weeks 2 to 4.**
  - DMARC reports, then move to `p=quarantine`.
  - Indexing of all 12 pages.
  - AI search baseline (6.5).
- **From 1 Feb 2027 (maintenance).**
  - uptime monitoring (UptimeRobot free)
  - monthly backups
  - up to 2 hours a month of content edits
  - quarterly report
  - domain renewal reminder before expiry

---

## 16. Quick order of work (suggested)

1. Fix the gaps (1.3, 5.1 to 5.3, 6.3, 8.1 to 8.5, section 9 QA). We can do this without Sir.
2. Set up the Hostinger staging site, then send the approval email (14).
3. While waiting: form backend (3), analytics and consent (10), `.htaccess` (11.4), git (13.3).
4. Apply Sir's round-1 changes and collect access.
5. Email security (4), DNS switch and launch (12).
6. Search Console, Bing, GBP and LinkedIn basics (5.9, 5.10, 6.1, 7).
7. Launch report and handover (15).
