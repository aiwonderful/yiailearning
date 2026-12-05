import fs from 'fs';
import path from 'path';
import guide from '@/data/grok-bot-study-guide.json';
import { grokSectionForChapter, grokSections } from '../grok-bot-guide/sections';

const root = process.cwd();
const read = (relativePath: string) => fs.readFileSync(path.join(root, relativePath), 'utf8');

describe('SEO audit fixes', () => {
  it('keeps every Grok chapter on exactly one section page', () => {
    const seen = new Map<string, string>();
    grokSections.forEach((section) => {
      section.ids.forEach((id) => {
        expect(seen.has(id)).toBe(false);
        seen.set(id, section.slug);
      });
    });
    guide.chapters.forEach((chapter) => {
      expect(grokSectionForChapter(chapter.id)?.slug).toBe(seen.get(chapter.id));
    });
    expect(seen.size).toBe(guide.chapters.length);
  });

  it('points the Grok hub at the tutorial wording and the new section URLs', () => {
    const page = read('src/app/grok-bot-guide/page.tsx');
    const sitemap = read('src/app/sitemap.ts');
    expect(page).toContain('Grok Bot 教程');
    expect(page).toContain('/grok-bot-guide/${section.slug}');
    expect(sitemap).toContain('grok-bot-guide/${section.slug}');
    expect(fs.existsSync(path.join(root, 'src/app/grok-bot-guide/[section]/page.tsx'))).toBe(true);
  });

  it('splits AI money topics without crawlable query links', () => {
    const page = read('src/app/ai-money/page.tsx');
    const sitemap = read('src/app/sitemap.ts');
    expect(page).not.toContain('?topic=');
    expect(page).toContain('/ai-money/topic/${topic.value}');
    expect(page).toContain('canonical: topic ? `${siteConfig.url}/ai-money/topic/${topic}`');
    expect(sitemap).toContain('ai-money/topic/${topic.value}');
    expect(read('src/app/ai-money/topic/[topic]/page.tsx')).toContain('generateStaticParams');
  });

  it('publishes the English tools page without treating the portfolio as a translation', () => {
    const page = read('src/app/en/best-vibe-coding-tools/page.tsx');
    expect(page).toContain('lang="en"');
    expect(page).toContain('Best vibe coding tools');
    expect(page).toContain('vibe coding tools');
    expect(page).toContain('languages: { en: pageUrl }');
    expect(page).not.toContain('zh-CN');
    expect(page).not.toContain('/vibe-coding\'');
    expect(read('src/app/sitemap.ts')).toContain('/en/best-vibe-coding-tools');
    expect(read('src/app/vibe-coding/page.tsx')).toContain('作品集');
  });

  it('keeps the shared image and the page-level wording fixes', () => {
    expect(read('src/app/layout.tsx')).toContain('defaultOgImage');
    expect(read('src/app/resources/page.tsx')).toContain('AI 资料库');
    expect(read('src/app/roadmap/page.tsx')).toContain('六个阶段学习路线');
    expect(read('src/app/fable-5-2-cases/page.tsx')).toContain('What is Claude Fable 5');
    expect(read('src/app/fable-5-2-cases/page.tsx')).toContain('Claude Fable 案例');
    expect(read('src/app/fable-5-2-cases/gallery.tsx')).toContain('width={card.image.width}');
    expect(read('src/app/gpt-image-2-6-cases/page.tsx')).toContain('GPT Image 2.5 和 2.6');
    expect(read('src/app/page.tsx')).toContain('WebSite');
    expect(read('src/app/robots.ts')).not.toContain("'/roadmap'");
  });
});
