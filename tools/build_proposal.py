"""Build the website proposal (scope and terms) for Ryan and Stan Partners LLP.

Usage: python tools/build_proposal.py <output.docx>
Then export to PDF from Word. Needs python-docx.
"""
import os
import sys
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = sys.argv[1]
BLUE = RGBColor(0x07, 0x2A, 0x3B)
ACCENT = RGBColor(0x09, 0x89, 0xC0)
GREY = RGBColor(0x56, 0x60, 0x69)

doc = Document()
sec = doc.sections[0]
sec.page_width, sec.page_height = Cm(21), Cm(29.7)
for side in ("left_margin", "right_margin"):
    setattr(sec, side, Cm(2.2))
sec.top_margin, sec.bottom_margin = Cm(2), Cm(2)

st = doc.styles["Normal"]
st.font.name = "Arial"
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
st.font.size = Pt(10.5)
st.paragraph_format.space_after = Pt(4)
st.paragraph_format.line_spacing = 1.15

for name, size, color, before, after in (("Heading 1", 13, BLUE, 14, 4), ("Heading 2", 11, ACCENT, 8, 2)):
    h = doc.styles[name]
    h.font.name = "Arial"
    h.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
    for att in ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme"):
        k = qn(att)
        if k in h.element.rPr.rFonts.attrib:
            del h.element.rPr.rFonts.attrib[k]
    h.font.size = Pt(size)
    h.font.bold = True
    h.font.color.rgb = color
    h.paragraph_format.space_before = Pt(before)
    h.paragraph_format.space_after = Pt(after)
    h.paragraph_format.keep_with_next = True


def p(text="", bold=False, italic=False, size=None, color=None, align=None, after=None):
    para = doc.add_paragraph()
    run = para.add_run(text)
    run.bold, run.italic = bold, italic
    if size:
        run.font.size = Pt(size)
    if color:
        run.font.color.rgb = color
    if align:
        para.alignment = align
    if after is not None:
        para.paragraph_format.space_after = Pt(after)
    return para


def rich(parts, style=None):
    para = doc.add_paragraph(style=style)
    for text, bold in parts:
        r = para.add_run(text)
        r.bold = bold
    return para


def bullets(items):
    for it in items:
        if isinstance(it, tuple):
            rich([(it[0], True), (it[1], False)], style="List Bullet")
        else:
            doc.add_paragraph(it, style="List Bullet")


def shade(cell, hex_fill):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_fill)
    tcPr.append(shd)


def borders(tbl, color="D5E2E8", inside=True):
    tblPr = tbl._tbl.tblPr
    b = OxmlElement("w:tblBorders")
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        e = OxmlElement(f"w:{edge}")
        on = edge in ("top", "bottom", "insideH") or (inside and edge == "insideV" and False)
        e.set(qn("w:val"), "single" if on else "nil")
        e.set(qn("w:sz"), "6")
        e.set(qn("w:color"), color)
        b.append(e)
    tblPr.append(b)


def cell_pad(tbl, top=70, side=110):
    tblPr = tbl._tbl.tblPr
    m = OxmlElement("w:tblCellMar")
    for edge, v in (("top", top), ("bottom", top), ("left", side), ("right", side)):
        e = OxmlElement(f"w:{edge}")
        e.set(qn("w:w"), str(v))
        e.set(qn("w:type"), "dxa")
        m.append(e)
    tblPr.append(m)


def table(headers, rows, widths):
    t = doc.add_table(rows=1, cols=len(headers))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    borders(t)
    cell_pad(t)
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]
        c.text = ""
        r = c.paragraphs[0].add_run(h.upper())
        r.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        r.font.size = Pt(8.5)
        shade(c, "072A3B")
    for n, row in enumerate(rows):
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ""
            r = cells[i].paragraphs[0].add_run(v)
            r.font.size = Pt(9.5)
            if i == 0:
                r.bold = True
                r.font.color.rgb = BLUE
            if n % 2 == 1:
                shade(cells[i], "F3F8FA")
    for row in t.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = Cm(w)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)
    return t


def rule(color="0989C0", size=12, after=10):
    para = doc.add_paragraph()
    pPr = para._p.get_or_add_pPr()
    bdr = OxmlElement("w:pBdr")
    bt = OxmlElement("w:bottom")
    bt.set(qn("w:val"), "single")
    bt.set(qn("w:sz"), str(size))
    bt.set(qn("w:color"), color)
    bdr.append(bt)
    pPr.append(bdr)
    para.paragraph_format.space_after = Pt(after)
    return para


def field(run, code):
    for kind, text in (("begin", None), (None, code), ("separate", None), ("end", None)):
        if kind:
            f = OxmlElement("w:fldChar")
            f.set(qn("w:fldCharType"), kind)
            run._r.append(f)
        else:
            it = OxmlElement("w:instrText")
            it.set(qn("xml:space"), "preserve")
            it.text = text
            run._r.append(it)


# heading 1: accent rule underneath
h1 = doc.styles["Heading 1"]
pPr = h1.element.get_or_add_pPr()
bdr = OxmlElement("w:pBdr")
bt = OxmlElement("w:bottom")
bt.set(qn("w:val"), "single")
bt.set(qn("w:sz"), "6")
bt.set(qn("w:space"), "3")
bt.set(qn("w:color"), "D5E2E8")
bdr.append(bt)
pPr.append(bdr)

# running header and page numbers
hdr = sec.header.paragraphs[0]
hdr.alignment = WD_ALIGN_PARAGRAPH.RIGHT
hr = hdr.add_run("Ryan and Stan Partners LLP   |   Website Proposal")
hr.font.size = Pt(8)
hr.font.color.rgb = GREY
ftr = sec.footer.paragraphs[0]
ftr.alignment = WD_ALIGN_PARAGRAPH.CENTER
for txt, code in (("Page ", None), (None, "PAGE"), (" of ", None), (None, "NUMPAGES")):
    r = ftr.add_run(txt or "")
    r.font.size = Pt(8)
    r.font.color.rgb = GREY
    if code:
        field(r, code)
sec.different_first_page_header_footer = True
fp = sec.first_page_footer.paragraphs[0]
fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
for txt, code in (("Page ", None), (None, "PAGE"), (" of ", None), (None, "NUMPAGES")):
    fr = fp.add_run(txt or "")
    fr.font.size = Pt(8)
    fr.font.color.rgb = GREY
    if code:
        field(fr, code)

# ---------------- title block ----------------
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), "logo.png")  # rendered from public/brand/logo.svg
if os.path.exists(LOGO):
    doc.add_picture(LOGO, width=Cm(6))
    doc.paragraphs[-1].paragraph_format.space_after = Pt(18)
p("WEBSITE PROPOSAL", bold=True, size=9, color=ACCENT, after=4)
p("Website Design, Development and Maintenance", bold=True, size=22, color=BLUE, after=2)
p("Scope of work and terms and conditions", size=12, color=GREY, after=10)

meta = doc.add_table(rows=2, cols=3)
borders(meta, inside=False)
cell_pad(meta, top=60, side=0)
for i, (k, v) in enumerate((("Prepared for", "Dr. Warren Stanley Patrick\nRyan and Stan Partners LLP"),
                            ("Prepared by", "Khush Goyal\nWebsite developer"),
                            ("Date", "10 December 2026"))):
    kr = meta.rows[0].cells[i].paragraphs[0].add_run(k.upper())
    kr.font.size = Pt(7.5)
    kr.bold = True
    kr.font.color.rgb = GREY
    vr = meta.rows[1].cells[i].paragraphs[0].add_run(v)
    vr.font.size = Pt(9.5)
    vr.font.color.rgb = BLUE
for row in meta.rows:
    for i, w in enumerate((6.4, 5.4, 4.8)):
        row.cells[i].width = Cm(w)
doc.add_paragraph().paragraph_format.space_after = Pt(6)

# at a glance
box = doc.add_table(rows=1, cols=1)
borders(box, color="E6F5FB")
cell_pad(box, top=140, side=220)
bc = box.rows[0].cells[0]
shade(bc, "E6F5FB")
bc.width = Cm(16.6)
hp = bc.paragraphs[0]
hrun = hp.add_run("AT A GLANCE")
hrun.bold = True
hrun.font.size = Pt(8)
hrun.font.color.rgb = ACCENT
for label, val in (("Website build", "Rs 40,000, one-time (50% to start, 50% on launch)"),
                   ("Annual maintenance", "Rs 12,000 a year, from 1 February 2027"),
                   ("What you get", "A twelve-page custom website, enquiry form, booking link, basic SEO and launch"),
                   ("Changes", "Up to two rounds of consolidated changes before launch"),
                   ("Ownership", "The code, content, domain and hosting account are yours")):
    para = bc.add_paragraph()
    para.paragraph_format.space_after = Pt(2)
    a = para.add_run(label + ":  ")
    a.bold = True
    a.font.size = Pt(9.5)
    a.font.color.rgb = BLUE
    b = para.add_run(val)
    b.font.size = Pt(9.5)
doc.add_paragraph().paragraph_format.space_after = Pt(4)

p("This document sets out the scope of work and the commercial terms for the design, development, "
  "launch and ongoing maintenance of the Ryan and Stan Partners LLP website (\"the Website\", ryanandstan.com), agreed between:")
bullets([
    "Ryan and Stan Partners LLP, represented by Dr. Warren Stanley Patrick (\"the Client\"); and",
    "Khush Goyal (\"the Developer\").",
])
p("It replaces the terms dated 6 December 2026. Where this document is silent on a point covered in the original "
  "proposal dated 12 November 2026, such as quarterly reporting, that proposal continues to apply.")

# ---------------- 1 fees ----------------
doc.add_heading("1. Website Development Fee", level=1)
table(["Item", "Amount (Rs)", "Timing / notes"],
      [["One-time build fee", "40,000", "Covers the design, development and launch of the Website as set out in Section 2."]],
      [4.5, 2.8, 9.3])
p("Payment schedule: 50% (Rs 20,000) on confirmation to proceed; 50% (Rs 20,000) on launch of the live Website. "
  "All amounts are exclusive of GST, which will be charged additionally where applicable.")

# ---------------- 2 scope ----------------
doc.add_heading("2. Scope of Work", level=1)
p("The build fee in Section 1 covers the following.")

doc.add_heading("2.1 Pages and content", level=2)
bullets([
    ("Twelve pages: ", "Home, Consulting, Academics, Executive Coaching, Strategic Hiring, About, Selected Engagements, "
     "Insights (plain-English research notes), Contact, Privacy Policy, Terms of Use and an error (404) page."),
    ("Old pages carried over: ", "Partner (into About), Research (into Academics), Strategic Resourcing (now Strategic Hiring) "
     "and Creating Learning Strategies (into Consulting)."),
    ("Content: ", "the Client's existing content and supplied facts, edited into clear, simple English. Credentials "
     "(including ICF ACC), approved clients and institutions, selected engagements and the four research papers linked to their DOIs."),
])

doc.add_heading("2.2 Design", level=2)
bullets([
    "A custom design using the current logo and brand colours, built for phones, tablets and desktops.",
    "Light animations, an opening screen introducing the four practices, and infographics.",
    "Accessibility basics: readable contrast, keyboard navigation, alt text and a reduced-motion mode.",
])

doc.add_heading("2.3 Contact and booking", level=2)
bullets([
    "Tappable phone and email, and a WhatsApp button on every page.",
    "A \"Book a call\" link to the Client's Calendly page.",
    "A short two-step enquiry form, delivered to the Client's new mailbox, with spam protection.",
])

doc.add_heading("2.4 Basic SEO", level=2)
p("The following basic search set-up is provided as goodwill, at no extra cost. Ongoing SEO work is not included.")
bullets([
    "Page titles, descriptions and structured data, so search engines and AI assistants read the Website correctly.",
    "Link previews for LinkedIn and WhatsApp, and site icons.",
    "An XML sitemap, robots.txt and a short summary file for AI search tools.",
    "Redirects from the old website's pages and research PDF links, so existing links keep working.",
    "Set-up of Google Search Console and Bing Webmaster Tools, with the sitemap submitted.",
])

doc.add_heading("2.5 Speed and security", level=2)
bullets([
    "Compressed images and lightweight code, so pages load quickly on mobile.",
    "HTTPS, security headers and caching on the server.",
    "Email protection (SPF, DKIM and DMARC) for the domain.",
])

doc.add_heading("2.6 Hosting, domain and email", level=2)
bullets([
    "Set-up of the Website on Hostinger, in a hosting account held in the Client's name and paid for by the Client.",
    "Connection of ryanandstan.com to the hosting.",
    "One new email mailbox on Hostinger for the domain.",
    "Basic visit statistics through the Hostinger dashboard (no cookies or third-party analytics).",
])

doc.add_heading("2.7 Launch and handover", level=2)
bullets([
    "Privacy Policy and Terms of Use as drafts for the Client's own legal review.",
    "Testing on phones, tablets and desktops before and after launch.",
    "The full code kept in a private GitHub repository as a backup.",
    "Up to two rounds of consolidated changes after the preview (see Section 5).",
])

# ---------------- 3 client provides ----------------
doc.add_heading("3. What the Client Provides", level=1)
bullets([
    "Approval of the photos, page copy and the draft legal pages.",
    "The LLPIN, for the footer and legal pages.",
    "Access to the domain account (GoDaddy).",
    "A Hostinger hosting plan in the Client's name (or a purchase made together), with access for the Developer.",
    "The Calendly booking link.",
    "The preferred address for the new mailbox, and a decision on any existing mailbox on the domain.",
    "A backup of the old WordPress website from the previous agency.",
])

# ---------------- 4 not included ----------------
doc.add_heading("4. Not Included", level=1)
p("Anything not listed in Section 2 is outside the build and maintenance fees, including Google Analytics and cookie "
  "consent, Google Business Profile, ongoing SEO, social media, a blog, additional mailboxes, a content management "
  "system, other languages, photography, logo design and legal advice. These can be quoted separately on request.")

# ---------------- 5 preview ----------------
doc.add_heading("5. Preview, Feedback and Launch", level=1)
bullets([
    "The Developer shares a private preview link by email.",
    "The Client sends one consolidated list of changes per round, with up to two rounds.",
    "Feedback within 7 working days of each preview keeps the launch on schedule. Later feedback moves the launch date accordingly.",
    "The Website goes live once the Client approves the final preview and the items in Section 3 are received. "
    "The second 50% payment is due on launch.",
    "Changes after launch are handled under maintenance (Section 6) or quoted separately if larger.",
])

# ---------------- 6 maintenance ----------------
doc.add_heading("6. Annual Maintenance Fee", level=1)
table(["Item", "Amount (Rs)", "Timing / notes"],
      [["Annual maintenance", "12,000 / year", "First due 1 February 2027, and annually thereafter on the same date."]],
      [4.5, 2.8, 9.3])
p("The annual maintenance fee covers:")
bullets([
    "Technical upkeep of the Website in the Client's hosting account: updates, uptime and basic security monitoring, and bug fixes.",
    "Up to 2 hours per month of minor text and image updates on request.",
    "Domain renewal reminders, periodic backups and a quarterly summary report.",
])
p("The fee is billed annually in advance. If it is not renewed by the due date, the Developer may pause maintenance "
  "work until payment is received; the Client's ownership of the code and content is not affected.")

# ---------------- 7 pass-through ----------------
doc.add_heading("7. Pass-Through Costs", level=1)
p("Paid by the Client at actual cost, and not included in Sections 1 and 6:")
bullets([
    "Hosting on Hostinger, paid by the Client directly to Hostinger, including any plan upgrade if traffic grows.",
    "Domain renewal (currently via GoDaddy, about Rs 1,887 a year).",
    "Any paid tool, plan or licence the Client chooses to add.",
])

# ---------------- 8 revision ----------------
doc.add_heading("8. Annual Revision of the Maintenance Fee", level=1)
bullets([
    "The maintenance fee may be revised at most once every 12 months, from the next renewal date (1 February), "
    "with at least 30 days' written notice and the reason.",
    "If the Client does not accept a revised fee, the Client may decline renewal; Section 9 then applies.",
])

# ---------------- 9 ownership ----------------
doc.add_heading("9. Ownership and Handover", level=1)
bullets([
    "All website code, content and design created for the Client belong to the Client.",
    "The domain, the hosting account and any other accounts set up in the Client's name remain the Client's property.",
    "If maintenance is not renewed, the Developer will, on request, hand over the website files (including the GitHub "
    "repository) and the Developer's access to the hosting account is removed.",
])

# ---------------- 11 client ----------------
doc.add_heading("10. Client Responsibilities", level=1)
bullets([
    "Provide accurate information, approvals and account access in good time.",
    "Confirm that the Client has the right to publish the photos, logos and content supplied.",
    "Arrange legal review of the Privacy Policy and Terms of Use before launch.",
    "Keep the domain and hosting renewed, and the GoDaddy and Hostinger accounts secure.",
])

# ---------------- 12 general ----------------
doc.add_heading("11. General", level=1)
bullets([
    "All fees are exclusive of GST, which applies additionally where applicable.",
    "This document is valid for 30 days from the date on page 1, after which the terms are open to review by either party.",
    "These terms are governed by the laws of India, with the courts at Gurugram, Haryana having jurisdiction.",
])

# ---------------- acceptance ----------------
doc.add_heading("Acceptance", level=1)
p("By signing below, both parties agree to the terms set out in this document.")
sig = doc.add_table(rows=4, cols=2)
vals = [["Dr. Warren Stanley Patrick", "Khush Goyal"], ["Ryan and Stan Partners LLP", "Developer"],
        ["Signature: ____________________", "Signature: ____________________"], ["Date: _______________", "Date: 20 Nov, 2027"]]
for r, row in enumerate(vals):
    for c, v in enumerate(row):
        sig.rows[r].cells[c].text = v
        if r == 0:
            sig.rows[r].cells[c].paragraphs[0].runs[0].bold = True

# Developer's signature image (kept outside the repo, in 04-admin/)
SIGN = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "04-admin", "signature-khush.jpg")
if os.path.exists(SIGN):
    cell = sig.rows[2].cells[1]
    cell.text = ""
    para = cell.paragraphs[0]
    para.add_run("Signature: ")
    para.add_run().add_picture(SIGN, height=Cm(1.3))

doc.save(OUT)
print("saved", OUT)
