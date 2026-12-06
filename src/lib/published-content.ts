import { publishedWorks, type PublishedWork } from '@/data/published-works';
import type { PostSummary } from '@/types';

export type PublishedContentKind = PublishedWork['kind'] | 'post';

export type PublishedContentItem = {
  id: string;
  href: string;
  title: string;
  kind: PublishedContentKind;
  publishedAt?: string;
  updatedAt?: string;
  lastVerified?: string;
  date?: string;
  tags: string[];
};

export type HomepageStats = {
  publishedCount: number;
  tagCount: number;
  latestUpdateDay: string | null;
  latestUpdateLabel: string;
};

const dateOnlyPattern = /^(\d{4})-(\d{2})-(\d{2})$/;

export function contentCalendarDay(value: string): string {
  const trimmed = value.trim();
  const dateOnly = dateOnlyPattern.exec(trimmed);
  if (dateOnly) {
    const year = Number(dateOnly[1]);
    const month = Number(dateOnly[2]);
    const day = Number(dateOnly[3]);
    const utc = new Date(Date.UTC(year, month - 1, day));
    if (
      utc.getUTCFullYear() !== year ||
      utc.getUTCMonth() !== month - 1 ||
      utc.getUTCDate() !== day
    ) {
      throw new Error(`Invalid content date: ${value}`);
    }
    return trimmed;
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid content date: ${value}`);
  }

  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(parsed);
}

export function contentActivityDay(item: Pick<
  PublishedContentItem,
  'id' | 'publishedAt' | 'updatedAt' | 'lastVerified' | 'date'
>): string {
  const values = [item.updatedAt, item.lastVerified, item.publishedAt, item.date].filter(
    (value): value is string => typeof value === 'string' && value.trim() !== '',
  );
  if (values.length === 0) {
    throw new Error(`Published content "${item.id}" has no date metadata`);
  }
  return values.map(contentCalendarDay).sort().at(-1) as string;
}

export function formatContentDay(day: string): string {
  const calendarDay = contentCalendarDay(day);
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: 'long',
    day: 'numeric',
  }).format(new Date(`${calendarDay}T12:00:00+08:00`));
}

function tagsOf(tags: unknown): string[] {
  if (!Array.isArray(tags)) return [];
  return tags
    .filter((tag): tag is string => typeof tag === 'string' && tag.trim() !== '')
    .map((tag) => tag.trim());
}

// Unquoted ISO dates in frontmatter come back from gray-matter as Date objects.
function dateValue(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString();
  if (typeof value === 'string' && value.trim() !== '') return value.trim();
  return undefined;
}

export function postToPublishedContent(post: PostSummary): PublishedContentItem {
  return {
    id: post.slug,
    href: `/posts/${post.slug}`,
    title: post.meta.title,
    kind: 'post',
    date: dateValue(post.meta.date),
    updatedAt: dateValue(post.meta.updatedAt),
    lastVerified: dateValue(post.meta.lastVerified),
    tags: tagsOf(post.meta.tags),
  };
}

export function summarizePublishedContent(items: readonly PublishedContentItem[]): HomepageStats {
  if (items.length === 0) {
    return {
      publishedCount: 0,
      tagCount: 0,
      latestUpdateDay: null,
      latestUpdateLabel: '暂无',
    };
  }

  const tags = new Set(items.flatMap((item) => item.tags));
  const latestUpdateDay = items.map(contentActivityDay).sort().at(-1) as string;
  return {
    publishedCount: items.length,
    tagCount: tags.size,
    latestUpdateDay,
    latestUpdateLabel: formatContentDay(latestUpdateDay),
  };
}

export function getHomepageStats(posts: readonly PostSummary[]): HomepageStats {
  return summarizePublishedContent([
    ...posts.map(postToPublishedContent),
    ...publishedWorks,
  ]);
}
