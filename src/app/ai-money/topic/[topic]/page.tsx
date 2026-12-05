import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  aiMoneyTopicOptions,
  getAiMoneyTopicLabel,
  getPublishedAiMoneyCases,
  type AiMoneyTopic,
} from '@/data/ai-money';
import { defaultOgImage, siteConfig } from '@/lib/config';
import AiMoneyCatalog from '../../AiMoneyCatalog';

type PageProps = { params: { topic: string } };

export function generateStaticParams() {
  return aiMoneyTopicOptions.map((topic) => ({ topic: topic.value }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: PageProps): Metadata {
  const topic = aiMoneyTopicOptions.find((item) => item.value === params.topic);
  if (!topic) return { title: '未找到这个主题' };
  const url = `${siteConfig.url}/ai-money/topic/${topic.value}`;
  const description = `${topic.label}：带有这个标签的 AI 变现案例。同一篇可以属于多个标签，总数以不重复案例计。`;
  return {
    title: `${topic.label}：AI 变现案例`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${topic.label}：AI 变现案例`, description, url, images: [defaultOgImage] },
    twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
  };
}

export default function AiMoneyTopicPage({ params }: PageProps) {
  const topic = aiMoneyTopicOptions.find((item) => item.value === params.topic);
  if (!topic) notFound();
  const cases = getPublishedAiMoneyCases();
  const grouped = cases.filter((item) => item.topics.includes(topic.value as AiMoneyTopic));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <p className="text-sm text-[#53665C]">
        <Link href="/ai-money" className="font-semibold text-[#067C6A] hover:underline">AI变现榜单</Link>
        <span aria-hidden="true"> / </span>
        {topic.label}
      </p>
      <header>
        <h1 className="font-serif text-4xl font-black text-[#163832]">{topic.label}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-[#53665C]">
          {grouped.length} 篇带有这个标签。共 {cases.length} 篇案例，部分案例属于多个标签。
        </p>
      </header>
      <nav aria-label="其他主题" className="flex flex-wrap gap-2">
        {aiMoneyTopicOptions.map((item) => (
          <Link
            key={item.value}
            href={`/ai-money/topic/${item.value}`}
            aria-current={item.value === topic.value ? 'page' : undefined}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${item.value === topic.value ? 'bg-[#067C6A] text-white' : 'bg-[#EAF2EF] text-[#356158]'}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <AiMoneyCatalog cases={grouped} topicOptions={[topic]} initialTopic={topic.value} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${topic.label}：AI 变现案例`,
        url: `${siteConfig.url}/ai-money/topic/${topic.value}`,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: grouped.length,
          itemListElement: grouped.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            url: `${siteConfig.url}/ai-money/${item.slug}`,
          })),
        },
      }) }} />
      <p className="text-sm text-[#53665C]">标签名：{getAiMoneyTopicLabel(topic.value)}。</p>
    </div>
  );
}
