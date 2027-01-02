import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { publishedWorks } from '@/data/published-works';
import type { PostMeta, PostSummary } from '@/types';
import {
  contentActivityDay,
  contentCalendarDay,
  formatContentDay,
  getHomepageStats,
  postToPublishedContent,
  summarizePublishedContent,
  type PublishedContentItem,
} from '@/lib/published-content';

const root = process.cwd();

function readPublishedPosts(): PostSummary[] {
  const directory = path.join(root, 'src/data/posts');
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const parsed = matter(fs.readFileSync(path.join(directory, file), 'utf8'));
      return {
        slug: file.replace(/\.md$/, ''),
        meta: parsed.data as PostMeta,
      };
    })
    .filter((post) => post.meta.draft !== true && post.meta.published !== false)
    .sort((a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime());
}

const requiredWorkIds = [
  'kling-scifi-short-tutorial',
  'minimax-m4',
  'nano-banana-3-tutorial',
  'qwen4-35b-a3b-local-mac-api-guide',
  'antigravity-remote-agents-browser-automations-swarm',
  'notebooklm-api-mcp-codex-antigravity',
  'antigravity-neon-orchestrator-quota',
  'claude-install-as-app',
  'antigravity-model-upgrade-checklist',
  'ui-ux-pro-max-skill-tutorial',
  'scroll-world-landing-page-tutorial',
  'en-best-vibe-coding-tools',
  'fable-5-2-cases',
  'gpt-image-2-6-cases',
  'seedream-5-5-cases',
  'gemini-4-carbon-cases',
  'gpt-6-cases',
  'grok-bot-guide',
  'loop-engineer',
  'roadmap',
  'ai-money',
  'vibe-coding',
];

function item(partial: Partial<PublishedContentItem> & Pick<PublishedContentItem, 'id'>): PublishedContentItem {
  return {
    href: `/${partial.id}`,
    title: partial.id,
    kind: 'guide',
    tags: [],
    ...partial,
  };
}

describe('content dates', () => {
  it('keeps a date-only value on that calendar day', () => {
    expect(contentCalendarDay('2026-12-06')).toBe('2026-12-06');
    expect(formatContentDay('2026-12-06')).toBe('12月6日');
    expect(formatContentDay('2026-11-05')).toBe('11月5日');
  });

  it('converts timestamps to the Asia/Shanghai calendar day', () => {
    expect(contentCalendarDay('2026-12-02T16:30:00.000Z')).toBe('2026-12-03');
    expect(contentCalendarDay('2026-03-15T15:50:33.895Z')).toBe('2026-03-15');
  });

  it('rejects missing and invalid dates instead of using the build clock', () => {
    expect(() => contentCalendarDay('not-a-date')).toThrow('Invalid content date');
    expect(() => contentCalendarDay('2026-13-40')).toThrow('Invalid content date');
    expect(() => contentActivityDay(item({ id: 'undated' }))).toThrow('has no date metadata');
    const source = fs.readFileSync(path.join(root, 'src/lib/published-content.ts'), 'utf8');
    expect(source).not.toMatch(/new Date\(\)/);
    expect(source).not.toMatch(/Date\.now/);
  });

  it('uses the newer of publish, update, and verification dates', () => {
    expect(contentActivityDay(item({
      id: 'revised',
      date: '2026-11-05',
      publishedAt: '2026-11-01',
      updatedAt: '2026-12-06',
      lastVerified: '2026-11-29',
    }))).toBe('2026-12-06');
    expect(contentActivityDay(item({
      id: 'published-later',
      publishedAt: '2026-07-04',
      lastVerified: '2026-06-28',
    }))).toBe('2026-07-04');
  });
});

describe('homepage stats', () => {
  it('returns 暂无 when nothing is published', () => {
    expect(summarizePublishedContent([])).toEqual({
      publishedCount: 0,
      tagCount: 0,
      latestUpdateDay: null,
      latestUpdateLabel: '暂无',
    });
  });

  it('counts a post updatedAt ahead of its publish date and ignores blank tags', () => {
    const stats = summarizePublishedContent([
      postToPublishedContent({
        slug: 'note',
        meta: {
          title: '笔记',
          date: '2026-11-05',
          updatedAt: '2026-12-01',
          tags: ['AI学习', '  ', 12 as unknown as string],
        },
      }),
    ]);
    expect(stats.publishedCount).toBe(1);
    expect(stats.tagCount).toBe(1);
    expect(stats.latestUpdateDay).toBe('2026-12-01');
    expect(stats.latestUpdateLabel).toBe('12月1日');
    expect(postToPublishedContent({
      slug: 'bare',
      meta: { title: '无标签', date: '2026-01-01' },
    }).tags).toEqual([]);
    const fromYamlDate = postToPublishedContent({
      slug: 'openclaw-agent-memory',
      meta: { title: '记忆', date: new Date('2026-03-15T15:50:33.895Z') as unknown as string },
    });
    expect(contentActivityDay(fromYamlDate)).toBe('2026-03-15');
  });

  it('counts every published work and dates the homepage from the newest one', async () => {
    const posts = readPublishedPosts();
    const stats = getHomepageStats(posts);
    const postOnly = summarizePublishedContent(posts.map(postToPublishedContent));
    const ids = publishedWorks.map((work) => work.id);

    const slugs = posts.map((post) => post.slug);
    expect(slugs).not.toContain('记账');
    expect(slugs).not.toContain('_content-template');
    expect(postOnly.publishedCount).toBe(9);
    expect(postOnly.tagCount).toBe(34);
    expect(postOnly.latestUpdateDay).toBe('2026-12-10');
    expect(postOnly.latestUpdateLabel).toBe('12月10日');

    expect(ids).toEqual(expect.arrayContaining(requiredWorkIds));
    expect(new Set(ids).size).toBe(ids.length);
    expect(publishedWorks).toHaveLength(requiredWorkIds.length);
    for (const work of publishedWorks) {
      expect(work.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(work.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(contentActivityDay(work) >= work.publishedAt).toBe(true);
    }

    expect(stats.publishedCount).toBe(31);
    expect(stats.publishedCount).toBe(posts.length + publishedWorks.length);
    expect(stats.tagCount).toBe(119);
    expect(stats.tagCount).toBeGreaterThan(postOnly.tagCount);
    expect(stats.latestUpdateDay).toBe('2026-12-26');
    expect(stats.latestUpdateLabel).toBe('12月26日');

    const kling = publishedWorks.find((work) => work.id === 'kling-scifi-short-tutorial');
    expect(kling?.kind).toBe('tutorial');
    expect(kling?.publishedAt).toBe('2026-12-26');
    expect(kling?.updatedAt).toBe('2026-12-26');
    expect(contentActivityDay(kling!)).toBe('2026-12-26');

    const minimax = publishedWorks.find((work) => work.id === 'minimax-m4');
    expect(minimax?.kind).toBe('model-guide');
    expect(minimax?.publishedAt).toBe('2026-12-09');
    expect(minimax?.updatedAt).toBe('2026-12-09');
    expect(contentActivityDay(minimax!)).toBe('2026-12-09');

    const nano = publishedWorks.find((work) => work.id === 'nano-banana-3-tutorial');
    expect(nano?.kind).toBe('tutorial');
    expect(nano?.publishedAt).toBe('2026-12-09');
    expect(nano?.updatedAt).toBe('2026-12-09');
    expect(contentActivityDay(nano!)).toBe('2026-12-09');

    const qwen = publishedWorks.find((work) => work.id === 'qwen4-35b-a3b-local-mac-api-guide');
    expect(qwen?.publishedAt).toBe('2026-12-05');
    expect(qwen?.updatedAt).toBe('2026-12-06');
    expect(contentActivityDay(qwen!)).toBe('2026-12-06');

    const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
    expect(home).toContain('getHomepageStats');
    expect(home).toContain('stats.publishedCount');
    expect(home).toContain('stats.tagCount');
    expect(home).toContain('stats.latestUpdateLabel');
    expect(home).toContain('allPosts.slice(0, 3)');
    expect(home).not.toContain('allPosts.length');
    expect(home).not.toContain('flatMap((post) => post.meta.tags');
  });

  it('keeps stored dates aligned with the page or data file they came from', () => {
    const read = (relativePath: string) => fs.readFileSync(path.join(root, relativePath), 'utf8');
    const qwenPage = read('src/app/qwen4-35b-a3b-local-mac-api-guide/page.tsx');
    expect(qwenPage).toContain('GGUF 一节核对于 2026-12-06');
    const klingPage = read('src/app/kling-scifi-short-tutorial/page.tsx');
    expect(klingPage).toContain('材料核对于 2026-12-26');
    expect(klingPage).toContain('本站没有自己跑过这套流程');
    expect(klingPage).toContain('上手教程 · 2026-12-26');
    expect(klingPage).not.toContain('实测');
    const m4Page = read('src/app/minimax-m4/page.tsx');
    expect(m4Page).toContain('材料核对于 2026-12-09');
    expect(m4Page).toContain('本站没有自己调用过 MiniMax M4');
    expect(m4Page).not.toContain('实测');
    const nanoPage = read('src/app/nano-banana-3-tutorial/page.tsx');
    expect(nanoPage).toContain('材料核对于 2026-12-09');
    expect(nanoPage).toContain('本站 2026-12-09 在 Gemini App 里、不写代码，实测了透明底、拆图层、只改/只抠单个物体');
    expect(nanoPage).toContain('在 Gemini App 里实测拆图层可用');
    expect(nanoPage).not.toContain('本站尚未自己出图');
    expect(read('src/data/loop-engineering.md')).toContain('资料核验日期：2026-06-28');
    expect(publishedWorks.find((work) => work.id === 'loop-engineer')?.lastVerified).toBe('2026-06-28');
    expect(read('src/data/grok-bot-study-guide.json')).toContain('"updated_at": "2026-10-19"');
    expect(read('src/data/grok-bot-study-guide.json')).toContain('资料核验与重写：2026-10-19');
    expect(read('src/app/en/best-vibe-coding-tools/page.tsx')).toContain("const checked = '2026-12-05'");
    expect(publishedWorks.find((work) => work.id === 'en-best-vibe-coding-tools')?.updatedAt).toBe('2026-12-05');
    expect(read('src/data/casebooks/gemini-4-carbon.json')).toContain('"updated_at": "2026-11-12"');
    expect(read('src/data/ai-money.ts')).toContain("export const aiMoneyCatalogUpdatedAt = '2026-12-06'");
    expect(publishedWorks.find((work) => work.id === 'ai-money')?.updatedAt).toBe('2026-12-06');
  });
});
