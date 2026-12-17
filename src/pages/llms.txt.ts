// Plain-text summary for AI search tools (https://llmstxt.org). Built from site.ts so facts stay in one place.
import type { APIRoute } from 'astro';
import { site, consulting, academics, complementary, engagements, papers, credentials, employers } from '../data/site';

export const GET: APIRoute = ({ site: base }) => {
  const url = (p: string) => new URL(p, base).href;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.tagline}. ${site.description}`,
    '',
    `Founded in ${site.founded} by Dr. Warren Stanley Patrick and based in ${site.address.city}, ${site.address.region}, India. ` +
      `Consulting and Academics are the core practices; Executive Coaching and Strategic Resourcing are complementary.`,
    '',
    '## Dr. Warren Stanley Patrick',
    ...credentials.map((c) => `- ${c.value}: ${c.label}`),
    `- Earlier corporate career with ${employers.join(', ')}`,
    '- ICF Associate Certified Coach (ACC)',
    '',
    '## Services',
    ...[...consulting, ...academics, ...complementary].map((s) => `- [${s.title}](${url(s.href)}): ${s.body}`),
    '',
    '## Selected engagements',
    ...[...engagements.corporate, ...engagements.academic].map((e: { name: string; nature?: string }) => (e.nature ? `- ${e.name}: ${e.nature}` : `- ${e.name}`)),
    '',
    '## Peer-reviewed research (Emerald)',
    ...papers.map((p) => `- ${p.authors} (${p.year}). ${p.title}. ${p.journal}. ${p.doi}`),
    '',
    '## Pages',
    `- [Home](${url('/')})`,
    `- [Consulting](${url('/consulting/')})`,
    `- [Academics](${url('/academics/')})`,
    `- [Executive Coaching](${url('/executive-coaching/')})`,
    `- [Strategic Resourcing](${url('/strategic-resourcing/')})`,
    `- [About](${url('/about/')})`,
    `- [Selected Engagements](${url('/engagements/')})`,
    `- [Research](${url('/research/')})`,
    `- [Contact](${url('/contact/')})`,
    '',
    '## Contact',
    `- Email: ${site.email}`,
    `- Phone and WhatsApp: ${site.phoneDisplay}`,
    `- LinkedIn: ${site.linkedin}`,
    `- Google Scholar: ${site.scholar}`,
    `- ResearchGate: ${site.researchgate}`,
    `- IMT Ghaziabad faculty profile: ${site.imtProfile}`,
    ...(site.calendly ? [`- Book a call: ${site.calendly}`] : []),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
