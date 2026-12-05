import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import { defaultOgImage, siteConfig } from '@/lib/config';
import ShengcaiInviteCard from '@/components/ShengcaiInviteCard';
import guide from '@/data/grok-bot-study-guide.json';
import { grokSectionForChapter, grokSections } from './sections';
import styles from './guide.module.css';

function linkedIntro(html: string) {
  return html.replace(/href="#([a-z0-9-]+)"/g, (match, id: string) => {
    const section = grokSectionForChapter(id);
    return section ? `href="/grok-bot-guide/${section.slug}#${id}"` : match;
  });
}

const title = 'Grok Bot 教程：怎么创建、配置和写指令';
const description = '这是一份 Grok Bot 教程：创建并接通 Bot，配置岗位、技能和定时，再把任务写成可检查的指令。案例和练习仍在原章节里。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/grok-bot-guide` },
  openGraph: { title, description, url: `${siteConfig.url}/grok-bot-guide`, images: [defaultOgImage] },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

export default function GrokBotGuidePage() {
  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumb items={[
        { name: '资料库', href: '/resources' },
        { name: 'Grok Bot 教程', href: '/grok-bot-guide', current: true },
      ]} />
      <header className={`${styles.hero} mb-8`}>
        <div className={styles.eyebrow}>DEEP STUDY GUIDE · 修订 2026.10.19</div>
        <h1>Grok Bot 教程：怎么创建、配置和写指令</h1>
        <p>
          这是一份 Grok Bot 教程。完整词先落在这里：按创建、配置、写指令读，案例和练习都留在原来的章节里，没有另写一套功能。
        </p>
        <div className={styles.intro} dangerouslySetInnerHTML={{ __html: linkedIntro(guide.intro) }} />
      </header>
      <h2 className="mb-4 text-2xl font-bold text-primary">这篇 Grok Bot 教程怎么读</h2>
      <nav aria-label="Grok Bot 教程目录" className="mb-8 grid gap-3 md:grid-cols-3">
        {grokSections.map((section) => (
          <a key={section.slug} href={`/grok-bot-guide/${section.slug}`} className="rounded-2xl border border-subtle/80 bg-card-light p-4 dark:border-white/10 dark:bg-card-dark">
            <span className="block font-semibold text-primary">{section.title}</span>
            <span className="mt-2 block text-sm leading-6 text-secondary">{section.description}</span>
          </a>
        ))}
      </nav>
      <section aria-label="原章节去向">
        <h2 className="text-xl font-bold text-primary">原来的章节现在在这些页</h2>
        <ul className="mt-3 columns-1 gap-x-8 md:columns-2">
          {guide.chapters.map((chapter) => {
            const section = grokSectionForChapter(chapter.id);
            return (
              <li key={chapter.id} className="mb-2">
                <a className="text-primary underline decoration-primary/30 underline-offset-4" href={`/grok-bot-guide/${section?.slug ?? 'create'}#${chapter.id}`}>{chapter.title}</a>
              </li>
            );
          })}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: `${siteConfig.url}/grok-bot-guide`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: grokSections.map((section, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: section.heading,
            url: `${siteConfig.url}/grok-bot-guide/${section.slug}`,
          })),
        },
      }) }} />
      <ShengcaiInviteCard className="mt-10" />
    </div>
  );
}
