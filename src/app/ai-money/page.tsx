import type { Metadata } from 'next';
import Link from 'next/link';
import AiMoneyPageView from '@/components/AiMoneyPageView';
import ShengcaiInviteCard from '@/components/ShengcaiInviteCard';
import AiMoneyCatalog from './AiMoneyCatalog';
import {
  aiMoneyTopicOptions,
  getAiMoneyTopicLabel,
  getPublishedAiMoneyCases,
  type AiMoneyTopic,
} from '@/data/ai-money';
import { defaultOgImage, siteConfig } from '@/lib/config';

const title = 'AI变现榜单：AI 副业案例';
const description = '按内容与流量、工具与服务、知识产品、自动化和出海整理 AI 变现复盘。同一篇可以有多个标签，篇数按不重复案例计。';

export function generateMetadata({ searchParams }: AiMoneyPageProps): Metadata {
  const topic = aiMoneyTopicOptions.some((item) => item.value === searchParams?.topic)
    ? searchParams?.topic
    : undefined;
  return {
    title,
    description,
    alternates: {
      canonical: topic ? `${siteConfig.url}/ai-money/topic/${topic}` : `${siteConfig.url}/ai-money`,
    },
    openGraph: { title, description, url: `${siteConfig.url}/ai-money`, images: [defaultOgImage] },
    twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
  };
}

type AiMoneyPageProps = {
  searchParams?: { topic?: string };
};

export default function AiMoneyPage({ searchParams }: AiMoneyPageProps) {
  const cases = getPublishedAiMoneyCases();
  const selectedTopic = aiMoneyTopicOptions.some((item) => item.value === searchParams?.topic)
    ? (searchParams?.topic as AiMoneyTopic)
    : undefined;
  const activeTopics = new Set(cases.flatMap((item) => item.topics));
  const topicOptions = aiMoneyTopicOptions.filter((topic) => activeTopics.has(topic.value));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <AiMoneyPageView type="list" topic={selectedTopic} />
      <section className="relative overflow-hidden rounded-[2rem] border border-[#B7DED6] bg-[#EAF7F3] px-6 py-6 md:px-10 md:py-8">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#18B39A]/15 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-52 w-52 rounded-full bg-[#F4A261]/15 blur-3xl" />
        <div className="relative text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-bold tracking-widest text-[#067C6A]">小亦精选 · 生财实战案例</p>
            <h1 className="mt-3 font-serif text-4xl font-black leading-tight text-[#163832] md:text-5xl">
              AI变现榜单：AI 副业怎么做出结果
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-[#356158]">
              这些是已经发布的 AI 变现和 AI 副业复盘：作者怎么开始、卡在哪里、做出了什么成绩。可以按主题查看，也可以看完整名单。
            </p>
            <a href="#experience-card" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#067C6A] px-5 py-2 text-sm font-bold text-white hover:bg-[#056B5C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#067C6A]">免费领 3 天体验卡，阅读完整复盘 ↓</a>
          </div>
        </div>
      </section>

      <section aria-labelledby="ai-money-topics" className="rounded-3xl border border-[#DCE4DD] bg-[#FFFDF8] p-5 md:p-7">
        <h2 id="ai-money-topics" className="font-serif text-2xl font-black text-[#20242A]">按主题浏览</h2>
        <p className="mt-3 max-w-3xl leading-7 text-[#53665C]">
          共 {cases.length} 篇案例，支持按标签查看；部分案例属于多个标签。
        </p>
        <nav aria-label="按主题浏览" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topicOptions.map((topic) => {
            const count = cases.filter((item) => item.topics.includes(topic.value)).length;
            return (
              <Link key={topic.value} href={`/ai-money/topic/${topic.value}`} className="rounded-2xl border border-[#DCE4DD] bg-[#F8FCFA] p-4">
                <span className="block font-bold text-[#163832]">{topic.label}</span>
                <span className="mt-1 block text-sm text-[#53665C]">{count} 篇带有这个标签</span>
              </Link>
            );
          })}
        </nav>
      </section>

      {selectedTopic ? (
        <AiMoneyCatalog
          cases={cases.filter((item) => item.topics.includes(selectedTopic))}
          topicOptions={topicOptions.filter((topic) => topic.value === selectedTopic)}
          initialTopic={selectedTopic}
        />
      ) : (
        <section aria-label="全部案例">
          <h2 className="font-serif text-2xl font-black text-[#20242A]">全部案例</h2>
          <ul className="mt-4 columns-1 gap-x-8 md:columns-2">
            {cases.map((item) => (
              <li key={item.slug} className="mb-2">
                <Link href={`/ai-money/${item.slug}`} className="text-sm font-semibold leading-6 text-[#067C6A] hover:underline">{item.title}</Link>
                <span className="ml-2 text-xs text-[#53665C]">{item.topics.map((topic) => getAiMoneyTopicLabel(topic)).join(' / ')}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!selectedTopic ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: `${siteConfig.url}/ai-money`,
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: cases.length,
            itemListElement: cases.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.title,
              url: `${siteConfig.url}/ai-money/${item.slug}`,
            })),
          },
        }) }} />
      ) : null}
      <ShengcaiInviteCard id="experience-card" />
    </div>
  );
}
