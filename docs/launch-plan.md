# Go-live plan: ryanandstan.com

Updated 10 Dec 2026, after the scope decisions. The signed reference is `02-deliverables/Ryan-and-Stan-Terms-and-Conditions.pdf` (Version 2).
Owners: **Us** = Khush / dev, **Sir** = Dr. Patrick, **STAB** = Digital STAB (outgoing agency).

---

## 0. Decisions (10 Dec 2026)

| Topic | Decision |
|---|---|
| Booking | Calendly. Sir sends his link; it appears as "Book a call" on Contact (`site.calendly`). |
| Blog / articles | Not covered. Insights stays as plain-English research notes. |
| Analytics and cookies | No GA4, no cookie banner. Basic visit statistics from the Hostinger dashboard. GA4 is a paid extra. |
| Google Business Profile | Not covered. Paid extra. |
| Email | One new mailbox on Hostinger. Google Workspace is not managed by us. |
| Hosting | Hostinger account in Sir's name, paid by Sir. Maintenance no longer includes hosting. |
| Link previews | Part of SEO, in scope. Done. |
| Career dates and job titles | Not adding. |
| Reply time on Contact | Not shown. |
| Approvals | One email to Sir with the preview link (`02-deliverables/email-to-dr-patrick-preview.md`). |

---

## 1. Status

| Area | Status |
|---|---|
| 12 pages designed and built, responsive, preloader | Done |
| Titles, descriptions, canonicals, structured data | Done |
| Link previews: 1200×630 `og-default.jpg`, OG and Twitter tags | Done |
| Site icons and `site.webmanifest` | Done |
| `sitemap.xml` (custom endpoint) and `robots.txt` | Done |
| `.htaccess`: HTTPS, non-www, old page and PDF redirects, WordPress URLs, security headers, caching, compression | Done (test after upload) |
| Image compression (hero 2.2 MB to 51 KB, photos recompressed, originals in `website/originals/`) | Done |
| Private GitHub repo `KhushG17/ryanandstan-website` | Done |
| Folder centralisation, `04-admin/`, root README | Done |
| Terms and Conditions v2 and the preview email draft | Done |
| Contact form | Built, **no backend yet** (opens the visitor's email app) |
| Calendly link | Waiting for Sir |
| Hosting, domain, new mailbox, SPF/DKIM/DMARC | Not started |
| Search Console and Bing | After launch |

---

## 2. Remaining in our scope

### 2.1 Staging and approval
- [ ] Upload `dist/` to Hostinger (temporary domain or `staging.` subdomain) with `noindex` and, if possible, a password.
- [ ] Replace `[PREVIEW LINK]` in the email draft and send it with the T&C PDF. This starts **change round 1 of 2**.

### 2.2 Contact form
- [ ] PHP handler on Hostinger, sending through the new Hostinger mailbox (SMTP). No third party, so the Privacy Policy needs no new names.
- [ ] Spam protection: honeypot field plus a time check.
- [ ] Server-side validation: required fields, email format, length limits, strip HTML.
- [ ] Success and failure messages on the page; keep the `mailto` fallback only on error.
- [ ] Notification subject `Website enquiry: <topic>`, reply-to set to the visitor, consent logged with a timestamp.
- [ ] Test every topic, the `?topic=` preselect from each page, Gmail / Outlook / phone, spam folder, empty and invalid input.

### 2.3 Email (new Hostinger mailbox)
- [ ] Sir chooses the address (for example `contact@ryanandstan.com`).
- [ ] **Decide the fate of `consultant@ryanandstan.com` first.** Pointing the domain's MX records to Hostinger stops Google Workspace mail for that address. Options: move it to Hostinger too, keep Workspace and put the new mailbox on a subdomain, or retire it. Record the decision in `04-admin/accounts-register.md`.
- [ ] Export and save every current DNS record before any change.
- [ ] Create the mailbox, add SPF, DKIM and DMARC (`p=none` first, then `p=quarantine` after 2 to 4 weeks).
- [ ] Verify with Gmail "Show original" (SPF, DKIM, DMARC = PASS) and mail-tester.com.

### 2.4 Booking
- [ ] Add Sir's Calendly link to `site.calendly` in `src/data/site.ts`, rebuild, test on phone and desktop.

### 2.5 Domain and hosting
- [ ] Sir buys a Hostinger plan in his name and gives us access.
- [ ] GoDaddy access from Sir. Lower the TTL to 300 s a day before launch.
- [ ] Point the domain to Hostinger, turn on free SSL, confirm `www` → non-www and HTTPS.
- [ ] Turn on HSTS in `.htaccess` once HTTPS is confirmed.
- [ ] WordPress backup from STAB confirmed and stored in `04-admin/old-site-backup/`.

### 2.6 SEO and AEO (launch basics)
- [ ] Google Search Console: verify by DNS TXT, submit `sitemap.xml`, inspect the main pages.
- [ ] Bing Webmaster Tools: import from Search Console.
- [ ] Rich Results Test and schema validator on every page.
- [ ] `llms.txt` at the root: short plain-text summary (who, services, institutions, papers with DOIs, contact).
- [ ] Test link previews with LinkedIn Post Inspector and a WhatsApp chat.
- [ ] After launch, check old URLs 301 to the right pages.

### 2.7 Final QA
- [ ] Real devices: iPhone Safari, Android Chrome, iPad, Windows Edge / Chrome.
- [ ] Widths 320 to 1920, landscape phone, touch interactions, mobile menu, floating buttons.
- [ ] Reduced motion and JavaScript off: all content visible.
- [ ] Keyboard walk-through, contrast, form labels, Lighthouse accessibility on all pages.
- [ ] Link checker on the built site.
- [ ] PageSpeed on mobile for Home, Consulting, About and Contact. Targets: Performance 90+, Accessibility 95+, SEO 100; LCP under 2.5 s, CLS under 0.1. Check the preloader does not hurt LCP.

---

## 3. Needed from Sir

1. Approval of photos (group photos especially), logos, page copy, legal pages, merged pages.
2. LLPIN.
3. GoDaddy access or customer number.
4. Calendly link.
5. New mailbox address and what happens to `consultant@`.
6. Confirmation of the WordPress backup.

---

## 4. Open question for us

- **Hosting (resolved 10 Dec).** Sir buys and pays for Hostinger in his own name. We need access to set it up.

---

## 5. Not in scope (paid separately if wanted)

GA4 with cookie consent, Google Business Profile, ongoing SEO and articles, social media content, a blog section, extra pages or features, extra mailboxes or paid email plans, paid tools, a CMS, other languages, legal advice. Full list in T&C Sections 4 and 5.

---

## 6. Launch day runbook

1. Final build from the approved version; tag `v1.0` in git and push.
2. Upload to Hostinger; test on the temporary domain.
3. Remove `noindex` and staging protection.
4. Switch DNS (A / CNAME). MX only as decided in 2.3.
5. Check HTTPS, non-www and the padlock on every page.
6. Test every page, the form end to end, Calendly, phone / WhatsApp / email links, old URL redirects.
7. Send test emails to and from the new mailbox.
8. Submit the sitemap to Search Console and Bing.
9. Raise the launch invoice (Rs 20,000, plus GST if applicable).
10. **Rollback:** point the A record back to the old host (note the old IP beforehand).

---

## 7. After launch

- **Week 1:** Search Console errors, 404s from old links, form test every two days, Hostinger statistics working. Short launch note to Sir.
- **Weeks 2 to 4:** DMARC to `p=quarantine`, indexing of all pages, AI search baseline.
- **From 1 Feb 2027 (maintenance):** uptime monitoring, backups (GitHub), up to 2 hours a month of edits, quarterly report, domain renewal reminder.
