// Single source for facts used across the site.
// Check against 01-client-inputs/documents/client-responses-2026-11-22.md before changing.

export const site = {
  name: 'Ryan and Stan Partners LLP',
  shortName: 'Ryan and Stan',
  tagline: 'Research-Informed Consulting and Management Education',
  description:
    'Ryan and Stan Partners LLP connects over two decades of corporate leadership experience with academic research, management education and organisational consulting.',
  founded: 2020,
  email: 'consultant@ryanandstan.com',
  phoneDisplay: '+91 97692 30000',
  phoneHref: '+919769230000',
  whatsapp: 'https://wa.me/919769230000',
  linkedin: 'https://www.linkedin.com/in/warrenstanleypatrick/',
  scholar: 'https://scholar.google.com/citations?hl=en&user=ibuBADYAAAAJ',
  researchgate: 'https://www.researchgate.net/profile/Warren-Patrick',
  imtProfile: 'https://www.imt.edu/faculty/warren-stanley-patrick/',
  // Calendly booking page. Leave empty until Dr. Patrick shares the link; the Book a call option stays hidden until then.
  calendly: '',
  address: {
    street: 'P3A 158, Princeton Estate, DLF City Phase 5',
    city: 'Gurugram',
    region: 'Haryana',
    postalCode: '122009',
    country: 'IN',
  },
};

// The RACE manifesto: Research, Academics, Consulting, Executive Coaching (first letters spell RACE).
// Strategic Resourcing sits under Consulting.
export type NavItem = { label: string; href: string; race?: boolean; children?: { label: string; href: string }[] };
export const nav: NavItem[] = [
  { label: 'Research', href: '/research/', race: true },
  { label: 'Academics', href: '/academics/', race: true },
  {
    label: 'Consulting', href: '/consulting/', race: true,
    children: [
      { label: 'Consulting', href: '/consulting/' },
      { label: 'Strategic Resourcing', href: '/strategic-resourcing/' },
    ],
  },
  { label: 'Executive Coaching', href: '/executive-coaching/', race: true },
  { label: 'About', href: '/about/' },
  { label: 'Work', href: '/engagements/' },
];

export const employers = ['YES BANK', 'HSBC', 'Standard Chartered', 'ICICI Bank', 'Edelweiss'];

export const credentials = [
  { value: '20+', label: 'years in corporate HR and leadership roles' },
  { value: '700+', label: 'hours teaching MBA and executive programmes' },
  { value: '4', label: 'peer-reviewed papers published by Emerald' },
  { value: 'Ph.D.', label: 'XLRI Jamshedpur' },
];

export const consulting = [
  {
    title: 'Strategic HR and Organisational Consulting',
    body: 'Diagnosis of people and organisation issues, followed by solution design and leadership alignment. Areas include talent management, performance management, organisation design and capability building.',
    href: '/consulting/#strategic-hr',
  },
  {
    title: 'Leadership and Management Development',
    body: 'Custom workshops and programmes built around case discussion, practical exercises and action planning, designed for the decisions your managers actually face.',
    href: '/consulting/#leadership',
  },
];

export const academics = [
  {
    title: 'Teaching and Executive Education',
    body: 'Full courses for MBA, PGDM and executive programmes in Strategic HRM, Talent Management, Organisation Design and Change, HR Consulting and more.',
    href: '/academics/#courses',
  },
  {
    title: 'Research and Publications',
    body: 'Research on employee attrition: resignations, layoffs, moonlighting, organisational politics and the intention to stay, along with strategic international HRM. Written for practitioners as well as scholars.',
    href: '/academics/#research',
  },
];

// Subjects taught across MBA, PGDM and executive programmes.
export const courses = [
  { title: 'Strategic HRM', icon: 'strategy' },
  { title: 'Talent Management', icon: 'users-three' },
  { title: 'Organisation Design and Change', icon: 'tree-structure' },
  { title: 'HR Consulting', icon: 'handshake' },
  { title: 'Leadership and Management Development', icon: 'compass' },
  { title: 'Performance Management', icon: 'target' },
];

export const complementary = [
  {
    title: 'Executive Coaching',
    body: 'Confidential one-to-one coaching for senior leaders, with clear development goals and regular progress reviews.',
    href: '/executive-coaching/',
  },
  {
    title: 'Strategic Resourcing',
    body: 'Advice on senior roles: defining the role, assessing competencies, evaluating candidates and supporting the final choice.',
    href: '/strategic-resourcing/',
  },
];

export const approach = [
  { step: 'Understand', body: 'Conversations with sponsors and stakeholders to understand the real problem, not just the brief.' },
  { step: 'Diagnose', body: 'Evidence from data, interviews and research to find what is driving the issue.' },
  { step: 'Design', body: 'A solution shaped to your context, agreed with the leadership team before it starts.' },
  { step: 'Review', body: 'A clear look at what changed, what did not, and what should happen next.' },
];

// Approved list only (Coursera and ELSA added 17 Dec 2026 after the client review; Maruti Suzuki, DENSO and
// NLC India added from the client's email of 17 Dec 2026). Never add Corona Remedies.
// Do not describe UFO Moviez's EBITDA ambition as a result.
export const engagements = {
  corporate: [
    { name: 'UFO Moviez', nature: 'Leadership and strategy intervention' },
    { name: 'Better Cotton', nature: 'Organisational and people development' },
    { name: 'Central Board of Direct Taxes', nature: 'Management development programmes for senior officers' },
    { name: 'Mahindra Finance', nature: 'Leadership and management development' },
    { name: 'Coursera', nature: 'Leadership and strategy interventions' },
    { name: 'ELSA', nature: 'Strategic advisory' },
    { name: 'NLC India', nature: 'Interviewing skills workshop' },
    { name: 'Maruti Suzuki' },
    { name: 'DENSO' },
  ],
  academic: [
    { name: 'IMT Ghaziabad', nature: 'MBA and PGDM teaching, curriculum development and research' },
    { name: 'MDI Gurugram', nature: 'Management education and executive learning' },
    { name: 'IIM Raipur', nature: 'MBA and executive management education' },
  ],
};

export const publications = [
  {
    year: 2025,
    title: 'Staying put in a world of resignations, layoffs and moonlighting: unravelling the paradoxical puzzle',
    journal: 'Management Research Review',
    doi: 'https://doi.org/10.1108/MRR-10-2024-0774',
  },
  {
    year: 2023,
    title: 'Attachment and attractiveness towards organisations: reinforcing the intention to stay amidst the "Great Resignation"',
    journal: 'Evidence-based HRM',
    doi: 'https://doi.org/10.1108/EBHRM-03-2023-0067',
  },
  {
    year: 2023,
    title: '"Attrition" versus "intention to stay": are psychological empowerment and psychological well-being viable retention strategies?',
    journal: 'International Journal of Organizational Analysis',
    doi: 'https://doi.org/10.1108/IJOA-03-2023-3664',
  },
  {
    year: 2023,
    title: 'Strategic international human resource management (SIHRM) framework: an integrated review and directions for future research',
    journal: 'Journal of Global Mobility',
    doi: 'https://doi.org/10.1108/JGM-08-2022-0039',
  },
];

// Full citations (from the old Partner page) and plain-English summaries.
// The summaries are drafts written from the papers' titles and framing:
// they need Dr. Patrick's approval before launch (see docs/still-needed.md).
export const papers = [
  {
    ...publications[0],
    authors: 'Patrick, W. S., Jha, J. K., Thakur, M. and Biswas, S.',
    theme: 'Why people stay',
    plain:
      'Resignations, layoffs and moonlighting all happen at once, yet many people still choose to stay. The paper looks at that puzzle: what keeps employees committed when the job market gives them every reason to move.',
  },
  {
    ...publications[1],
    authors: 'Patrick, W. S., Thakur, M. and Jha, J. K.',
    theme: 'Attachment',
    plain:
      'People stay when they feel attached to an organisation and see it as an attractive place to be. The paper studies how those two feelings support the intention to stay during the "Great Resignation".',
  },
  {
    ...publications[2],
    authors: 'Patrick, W. S., Thakur, M. and Jha, J. K.',
    theme: 'Empowerment and well-being',
    plain:
      'Instead of asking only why people leave, the paper asks why they stay. It tests whether feeling empowered at work, and feeling well, can be practical retention strategies.',
  },
  {
    ...publications[3],
    authors: 'Patrick, W. S., Jha, J. K. and Sharma, K. G.',
    theme: 'Global HR',
    plain:
      'A review of research on how multinational organisations manage people across countries. It brings the findings together into one framework and sets out what researchers should study next.',
  },
];

// Selected engagements: scope text from Dr. Patrick's reply of 4 Dec 2026.
// No outcome claims. UFO Moviez: growth ambition is context, never a result.
export const dossiers = [
  {
    name: 'UFO Moviez India Ltd.',
    short: 'UFO Moviez',
    logo: '/logos/ufo-moviez.png',
    cat: 'corporate',
    sector: 'Media and entertainment',
    nature: 'Strategic leadership workshop',
    scope:
      "A one-day strategy workshop (November 2023) with senior leadership and CXOs on business strategy, leadership effectiveness and organisational priorities, set against the company's growth ambitions.",
    icon: 'film-strip',
    photo: { src: '/photos/ufo-moviez-cxo-strategy-meet.jpeg', pos: '45% 40%', caption: 'Strategy meet for CXOs' },
  },
  {
    name: 'Better Cotton India',
    short: 'Better Cotton',
    logo: '/logos/better-cotton.svg',
    cat: 'corporate',
    sector: 'Sustainability',
    nature: 'Strategy workshop',
    scope:
      'Worked with the team on strategic priorities, organisational effectiveness and collective direction within the sustainable cotton ecosystem.',
    icon: 'plant',
  },
  {
    name: 'Central Board of Direct Taxes',
    short: 'CBDT',
    logo: '/logos/cbdt.png',
    cat: 'government',
    sector: 'Government',
    nature: 'Executive education and leadership development',
    scope:
      'Four workshops for each of multiple batches in the month-long Mid-Career Training Programme (MCTP), covering the entire batch of Additional Commissioners and Deputy Commissioners of the Indian Revenue Service (IRS), pan-India, over a one-year engagement. Themes included emotions and moods, conflict management and team building for high performance.',
    icon: 'bank',
    photo: { src: '/photos/cbdt-batch-5.jpeg', pos: '47% 40%', caption: 'Additional and Deputy Commissioners, IRS, Mid-Career Training Programme' },
  },
  // NLC India added from the client's email of 17 Dec 2026; scope from his CV (Interviewing Skills, 4 days).
  {
    name: 'NLC India Limited',
    short: 'NLC India',
    logo: '/logos/nlc-india.png',
    cat: 'government',
    sector: 'Public sector, energy',
    nature: 'Interviewing skills workshop',
    scope: 'A four-day interviewing skills workshop for NLC India Limited (formerly Neyveli Lignite Corporation Limited).',
    icon: 'lightning',
  },
  {
    name: 'Mahindra Finance',
    short: 'Mahindra Finance',
    logo: '/logos/mahindra-finance.png',
    cat: 'corporate',
    sector: 'Financial services',
    nature: 'Leadership development workshop',
    scope:
      "A three-day leadership workshop (September 2024) for Chairman's Club members, focused on leadership capabilities and professional effectiveness.",
    icon: 'chart-line-up',
    photo: { src: '/photos/mahindra-finance-chairmans-club.jpeg', pos: '48% 35%', caption: "Chairman's Club workshop" },
  },
  // Coursera and ELSA added after the client review of 17 Dec 2026. Wording follows the old site
  // ("leadership, behavioural and strategy interventions"); no outcome claims.
  {
    name: 'Coursera',
    short: 'Coursera',
    logo: '/logos/coursera.png',
    cat: 'corporate',
    sector: 'Education technology',
    nature: 'Leadership and strategy interventions',
    scope:
      'Leadership, behavioural and strategy interventions for a global online learning platform.',
    icon: 'graduation-cap',
  },
  {
    name: 'ELSA Corp',
    short: 'ELSA',
    logo: '/logos/elsa.png',
    cat: 'corporate',
    sector: 'Education technology',
    nature: 'Strategic advisory',
    scope:
      'Strategic advisory work for an English language learning technology company, covering leadership, behavioural and strategy interventions.',
    icon: 'compass',
  },
  {
    name: 'IMT Ghaziabad',
    short: 'IMT Ghaziabad',
    logo: '/logos/imt-ghaziabad-cropped.png',
    cat: 'education',
    sector: 'Management education',
    nature: 'Teaching, curriculum and research',
    scope: 'MBA and PGDM teaching, curriculum development, research and academic leadership.',
    icon: 'graduation-cap',
    photo: { src: '/photos/imt-ghaziabad-hrm-cohort.jpeg', pos: '55% 50%', caption: 'HRM cohort, Term II (2025 to 2027 batch)' },
  },
  {
    name: 'MDI Gurugram',
    short: 'MDI Gurugram',
    logo: '/logos/mdi-gurugram.png',
    cat: 'education',
    sector: 'Management education',
    nature: 'Management and executive education',
    scope: 'Management education and executive learning.',
    icon: 'chalkboard-teacher',
    photo: { src: '/photos/mdi-gurugram-executive-batch.jpeg', pos: '50% 55%', caption: 'Executive batch, MDI Gurugram' },
  },
  {
    name: 'IIM Raipur',
    short: 'IIM Raipur',
    logo: '/logos/iim-raipur.png',
    cat: 'education',
    sector: 'Management education',
    nature: 'MBA and executive education',
    scope: 'MBA and executive management education.',
    icon: 'student',
    photo: { src: '/photos/iim-raipur-emba-batch.jpeg', pos: '50% 45%', caption: 'Executive MBA batch, IIM Raipur' },
  },
];

// Course areas taught as full courses (30 hours each). Order and list confirmed in the client review of 17 Dec 2026.
export const courseAreas = [
  { title: 'Human Resource Management', icon: 'users' },
  { title: 'Strategic HRM', icon: 'strategy' },
  { title: 'International HRM', icon: 'globe-hemisphere-east' },
  { title: 'HR Consulting', icon: 'handshake' },
  { title: 'Consulting Skills', icon: 'presentation-chart' },
  { title: 'Coaching, Counselling and Mentoring', icon: 'chats-circle' },
  { title: 'Team Building for High Performance', icon: 'users-four' },
  { title: 'People Issues in Mergers and Acquisitions', icon: 'git-merge' },
  { title: 'Learning and Development', icon: 'books' },
  { title: 'Talent Management', icon: 'users-three' },
  { title: 'Organisation Design and Change', icon: 'tree-structure' },
];

// Show the ICF ACC credential only once the certificate has been checked
// against ICF records, and display it per ICF's branding guidelines.
export const verified = {
  icfAcc: true,
};

export const race = [
  {
    letter: 'R',
    word: 'Research',
    icon: 'flask',
    headline: 'Evidence before opinion',
    body: 'Peer-reviewed research on why people stay, published by Emerald.',
    href: '/academics/#research',
  },
  {
    letter: 'A',
    word: 'Academics',
    icon: 'chalkboard-teacher',
    headline: 'Teaching that keeps thinking sharp',
    body: '700+ hours of MBA and executive teaching at IMT Ghaziabad, MDI Gurugram and IIM Raipur.',
    href: '/academics/',
  },
  {
    letter: 'C',
    word: 'Consulting',
    icon: 'compass',
    headline: 'Practical answers to people problems',
    body: 'Strategic HR and leadership development, shaped by two decades inside leading banks.',
    href: '/consulting/',
  },
  {
    letter: 'E',
    word: 'Executive Coaching',
    icon: 'user-focus',
    headline: 'Better thinking for senior leaders',
    body: 'Confidential one-to-one coaching with clear goals and regular reviews.',
    href: '/executive-coaching/',
  },
];

// Logos. "mark" is the official symbol (SVG in public/logos/). It is shown only when
// "permitted" is true. Former employers are shown as factual career history.
// Clients and institutions need written permission first (see CLAUDE.md).
// To add a logo: save the file in public/logos/, set mark to its path, and permitted to true.
export type LogoItem = { name: string; mark?: string; permitted: boolean; short?: string; scale?: number };

export const logos: Record<'employers' | 'clients' | 'institutions', LogoItem[]> = {
  employers: [
    { name: 'YES BANK', mark: '/logos/yes-bank.svg', permitted: true },
    { name: 'HSBC', mark: '/logos/hsbc.svg', permitted: true },
    { name: 'Standard Chartered', mark: '/logos/standard-chartered.svg', permitted: true },
    { name: 'ICICI Bank', mark: '/logos/icici-bank.png', permitted: true },
    { name: 'Edelweiss', mark: '/logos/edelweiss-dark.png', permitted: true },
  ],
  clients: [
    { name: 'UFO Moviez', mark: '/logos/ufo-moviez.png', permitted: true },
    { name: 'Better Cotton', mark: '/logos/better-cotton.svg', permitted: true },
    { name: 'Central Board of Direct Taxes', short: 'CBDT', mark: '/logos/cbdt.png', permitted: true },
    { name: 'Mahindra Finance', mark: '/logos/mahindra-finance.png', permitted: true },
    { name: 'Coursera', mark: '/logos/coursera.png', permitted: true },
    { name: 'ELSA', mark: '/logos/elsa.png', permitted: true },
    { name: 'Maruti Suzuki India Limited', short: 'Maruti Suzuki', mark: '/logos/maruti-suzuki.png', permitted: true },
    { name: 'DENSO', mark: '/logos/denso.png', permitted: true },
    { name: 'NLC India Limited', short: 'NLC India', mark: '/logos/nlc-india.png', permitted: true },
  ],
  institutions: [
    { name: 'IMT Ghaziabad', mark: '/logos/imt-ghaziabad-cropped.png', permitted: true, scale: 1.4 },
    { name: 'MDI Gurugram', mark: '/logos/mdi-gurugram.png', permitted: true },
    { name: 'IIM Raipur', mark: '/logos/iim-raipur.png', permitted: true },
    { name: 'XLRI Jamshedpur', mark: '/logos/xlri.svg', permitted: true },
  ],
};

// Recognition for the YES BANK learning function (YES School of Banking) that Dr. Patrick led.
// Years and titles from his own deck (Session 00. Intro - WSP.ppt, awards timeline slide).
// These are organisational awards, never present them as personal awards.
export const awards = [
  {
    year: '2018',
    title: 'Golden Peacock National Training Award',
    note: 'Presented at the World Congress on Leadership for Business Excellence and Innovation, Dubai.',
    photo: '/photos/award-golden-peacock.jpeg',
    pos: '62% 40%',
  },
  {
    year: '2017',
    title: "Great Place to Work: India's Best Companies to Work For",
    note: 'YES BANK, 2017.',
    photo: '/photos/award-gptw-2017.jpeg',
    pos: '45% 30%',
  },
  {
    year: '2016 and 2017',
    title: 'ISO 9001 and ISO 29990 certification',
    note: 'Dual certification of the Learning and Development function (ISO 9001:2008 and ISO 29990:2010 in 2016, upgraded to ISO 9001:2015 in 2017).',
  },
  {
    year: '2015',
    title: 'BML Munjal Award, Learning and Development',
    note: 'In appreciation of commitment towards Learning and Development to achieve business excellence.',
    photo: '/photos/award-bml-munjal-2015.jpeg',
    pos: '88% 35%',
  },
  {
    year: '2014',
    title: 'CII National HR Excellence Award',
    note: 'Special recognition for Learning and Development.',
  },
];

// Quotes carried over from the earlier ryanandstan.com, with the author named.
// Several lines from the old site are Thomas Kuhn's (The Structure of Scientific Revolutions).
export const quotes = {
  home: { text: 'Failure of existing goals, strategies and action is the prelude to a search for new ones.', author: 'After Thomas Kuhn' },
  homeClose: { text: 'If you can DREAM IT... you can DO IT.', author: '' },
  aboutHead: { text: 'What must the world be like in order that people may know it?', author: 'Thomas Kuhn' },
  about: { text: 'Novelty emerges only with difficulty, manifested by resistance, against a background provided by expectation.', author: 'Thomas Kuhn' },
  aboutBand: { text: 'Leading people through turbulent times: from resilience to reinvention.', author: 'Ryan and Stan Partners' },
  research: { text: 'If we knew what it was we were doing, it would not be called research, would it?', author: 'Albert Einstein' },
  academics: { text: "The more I learn, the more I realize how much I don't know.", author: 'Albert Einstein' },
  consulting: { text: 'We will either find a way or make one.', author: 'Hannibal' },
  coaching: { text: "Coaching is unlocking people's potential to maximize their own performance.", author: 'Sir John Whitmore' },
};

/** Dr. Patrick's public profiles, shown in the top bar, the footer and the home hero card */
export const profiles = [
  { label: 'LinkedIn', href: site.linkedin, icon: 'linkedin-logo', color: '#0A66C2' },
  { label: 'Google Scholar', href: site.scholar, icon: 'graduation-cap', color: '#4285F4' },
  { label: 'ResearchGate', href: site.researchgate, icon: 'researchgate', color: '#00CCBB' },
  { label: 'IMT Ghaziabad faculty profile', href: site.imtProfile, icon: 'chalkboard-teacher', color: '#8A1538' },
];
/** brand colours for the other contact channels */
export const brandColor = { whatsapp: '#25D366', email: '#0A6E99', phone: '#0A6E99' };

/* ---------- credibility strips ---------- */
/** anchor id of an engagement on /engagements/ */
export const engSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export type ProofLogo = { name: string; mark: string; href?: string; scale?: number; ar?: number };
/** width / height of each logo file, so logos of different shapes get the same visual weight */
export const logoAspect: Record<string, number> = {
  '/logos/better-cotton.svg': 2.32, '/logos/cbdt.png': 1.46, '/logos/coursera.png': 6.96, '/logos/edelweiss-dark.png': 4,
  '/logos/elsa.png': 2.82, '/logos/hsbc.svg': 3.7, '/logos/icici-bank.png': 4.97, '/logos/iim-raipur.png': 4.52,
  '/logos/imt-ghaziabad-cropped.png': 2.92, '/logos/mahindra-finance.png': 3.21, '/logos/maruti-suzuki.png': 5.26, '/logos/denso.png': 5.22, '/logos/nlc-india.png': 1, '/logos/mdi-gurugram.png': 5.96,
  '/logos/standard-chartered.svg': 2.53, '/logos/ufo-moviez.png': 2.08, '/logos/xlri.svg': 2.41, '/logos/yes-bank.svg': 5.86,
};
const logoScale = (mark: string) =>
  [...logos.clients, ...logos.institutions, ...logos.employers].find((l) => l.mark === mark)?.scale;
/** every approved engagement, as a logo that links to its entry on /engagements/ */
export const workLogos: (ProofLogo & { cat: string })[] = dossiers.map((d) => ({
  name: d.short, mark: d.logo, href: `/engagements/#${engSlug(d.short)}`, scale: logoScale(d.logo), cat: d.cat,
}));
// clients the client listed without an engagement write-up (17 Dec 2026): logo only, no link
export const logoOnlyClients: ProofLogo[] = [
  { name: 'Maruti Suzuki', mark: '/logos/maruti-suzuki.png' },
  { name: 'DENSO', mark: '/logos/denso.png' },
];
export const clientLogos: ProofLogo[] = [...workLogos.filter((l) => l.cat !== 'education'), ...logoOnlyClients];
export const schoolLogos = workLogos.filter((l) => l.cat === 'education');
