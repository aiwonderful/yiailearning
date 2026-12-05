import type { Metadata } from 'next';
import Link from 'next/link';
import { defaultOgImage, siteConfig } from '@/lib/config';

const title = 'Best vibe coding tools';
const description = 'A list of vibe coding tools, using only positioning stated on each official site. It is not a ranking, and it leaves out prices and user counts that were not on those pages.';
const pageUrl = `${siteConfig.url}/en/best-vibe-coding-tools`;
const checked = '2026-12-05';

const tools = [
  {
    name: 'Cursor',
    url: 'https://cursor.com',
    kind: 'Coding agent',
    positioning: 'The homepage calls Cursor an “AI Coding Agent for Building Ambitious Software” and says its agents turn ideas into code.',
    access: 'No price is listed here. The homepage text used for this page did not state a price.',
  },
  {
    name: 'GitHub Copilot',
    url: 'https://github.com/features/copilot',
    kind: 'Coding agent',
    positioning: 'The features page says Copilot works from an issue through pull-request review and merge, in the editor, the terminal, the desktop, and on GitHub.',
    access: 'No price is listed here. That features page did not state a price in the text used for this page.',
  },
  {
    name: 'Claude Code',
    url: 'https://code.claude.com/docs/en/overview',
    kind: 'Coding agent',
    positioning: 'The docs describe an agentic coding tool that reads the codebase, edits files, and runs commands. It is available in the terminal, an IDE, the desktop app, and the browser.',
    access: 'The same docs say most surfaces need a Claude subscription or an Anthropic Console account, and that the desktop app requires a paid subscription. This page does not copy a dollar price.',
  },
  {
    name: 'Windsurf, now shown as Devin Desktop',
    url: 'https://windsurf.com',
    kind: 'Coding agent',
    positioning: 'The FAQ on windsurf.com says Devin Desktop is the new name for Windsurf, and describes it as a command center for managing agents, locally or in the cloud.',
    access: `Plans printed on that page on ${checked}: Free $0, Pro $20 per month, Max $200 per month, Teams $80 per month. The page says an update keeps the current plan and price. Plans can change after that date.`,
  },
  {
    name: 'v0',
    url: 'https://v0.dev',
    kind: 'App builder',
    positioning: 'The docs say you can ship features, refine designs, update copy, and create live prototypes from a prompt, then deploy or open a pull request. One-click deploy is described as infrastructure powered by Vercel.',
    access: 'No price is listed here. The docs page used for this entry did not state a price.',
  },
  {
    name: 'Lovable',
    url: 'https://lovable.dev',
    kind: 'App builder',
    positioning: 'The homepage presents Lovable as an app and website builder for bringing a new product, an internal tool, or a company to life.',
    access: 'No price is listed here. Customer counts and case-study figures on the homepage are not repeated.',
  },
  {
    name: 'Bolt',
    url: 'https://bolt.new',
    kind: 'App builder',
    positioning: 'The homepage says you create apps and websites by chatting with AI, and offers website, app, prototype, and slides as starting points.',
    access: 'No price is listed here. Performance claims on the homepage are not repeated.',
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: pageUrl,
    languages: { en: pageUrl },
  },
  openGraph: {
    title,
    description,
    url: pageUrl,
    locale: 'en_US',
    images: [defaultOgImage],
  },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

export default function BestVibeCodingToolsPage() {
  return (
    <article lang="en" className="mx-auto max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#9C563F]">Vibe coding tools</p>
      <h1 className="mt-3 font-serif text-4xl font-black leading-tight text-[#20242A] md:text-5xl">Best vibe coding tools</h1>
      <p className="mt-5 text-lg leading-8 text-[#59616B]">
        This page lists vibe coding tools whose official sites describe turning a prompt or an idea into software. The order is not a ranking. There are no review scores and no user counts.
      </p>
      <p className="mt-3 leading-8 text-[#59616B]">
        Checked against the linked official pages on {checked}. The Chinese page at <Link href="/vibe-coding" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">/vibe-coding</Link> is a portfolio of finished projects, not a translation of this list.
      </p>
      <h2 className="mt-10 font-serif text-3xl font-black text-[#20242A]">The tools</h2>
      <ol className="mt-6 space-y-6">
        {tools.map((tool) => (
          <li key={tool.url} className="rounded-2xl border border-[#DCE4DD] bg-[#FFFDF8] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C563F]">{tool.kind}</p>
            <h3 className="mt-2 text-xl font-bold text-[#20242A]">
              <a href={tool.url} target="_blank" rel="noopener noreferrer">{tool.name}</a>
            </h3>
            <p className="mt-3 leading-7 text-[#59616B]">{tool.positioning}</p>
            <p className="mt-2 leading-7 text-[#59616B]">{tool.access}</p>
          </li>
        ))}
      </ol>
      <h2 className="mt-10 font-serif text-3xl font-black text-[#20242A]">What this page leaves out</h2>
      <p className="mt-4 leading-8 text-[#59616B]">
        Replit and other products sometimes grouped with vibe coding tools are not listed, because this pass did not check a current official page for them. Dollar prices are included only for Windsurf / Devin Desktop, where the official homepage printed plan prices. Nothing here is a recommendation order.
      </p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: title,
        description,
        url: pageUrl,
        inLanguage: 'en',
        itemListElement: tools.map((tool, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: tool.name,
          url: tool.url,
        })),
      }) }} />
    </article>
  );
}
