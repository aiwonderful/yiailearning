import type { Metadata } from 'next';
import Link from 'next/link';
import { defaultOgImage, siteConfig } from '@/lib/config';

const title = '关于';
const description = 'yilearnai.com 由小亦个人运营。站点记录 AI 学习路线、AI 变现案例、Grok Bot 教程、Vibe Coding 作品集和案例图集。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/about` },
  openGraph: {
    title: `${title} | ${siteConfig.title}`,
    description,
    url: `${siteConfig.url}/about`,
    images: [defaultOgImage],
  },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

const sections = [
  { href: '/roadmap', name: 'AI 学习路线', note: '从认识工具到独立交付的六个阶段。' },
  { href: '/ai-money', name: 'AI 变现案例库', note: '已发布的 AI 副业复盘，可按主题查看。' },
  { href: '/grok-bot-guide', name: 'Grok Bot 教程', note: '按创建、配置和写指令阅读的中文手册。' },
  { href: '/vibe-coding', name: 'Vibe Coding 作品集', note: '小亦用 AI 做出并上线的网站和小程序。' },
];

const galleries = [
  { href: '/fable-5-2-cases', name: 'Claude Fable 案例合集' },
  { href: '/gpt-image-2-6-cases', name: 'GPT Image 2.6 案例合集' },
  { href: '/seedream-5-5-cases', name: 'Seedream 5.5 案例合集' },
  { href: '/gemini-4-carbon-cases', name: 'Gemini 4 Carbon 案例合集' },
  { href: '/gpt-6-cases', name: 'GPT-6 案例集' },
];

export default function AboutPage() {
  return (
    <div className="container-narrow space-y-10">
      <header className="max-w-3xl space-y-4">
        <h1 className="font-serif text-4xl font-black text-primary md:text-5xl">关于</h1>
        <p className="text-lg leading-8 text-secondary">
          这个站由小亦一个人运营。小亦是中文 AI 自媒体作者，在小红书、抖音、视频号、B 站和 YouTube 发布短视频，并把学习记录和作品整理到 yilearnai.com。
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-primary">站点在写什么</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {sections.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="card block p-5">
                <span className="font-semibold text-primary">{item.name}</span>
                <span className="mt-2 block leading-7 text-secondary">{item.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div>
          <h3 className="text-lg font-semibold text-primary">案例图集</h3>
          <ul className="mt-3 space-y-2">
            {galleries.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-primary underline decoration-primary/30 underline-offset-4">{item.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <p className="leading-8 text-secondary">
        需要联系或查看数据怎么处理，见 <Link href="/contact" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">联系</Link> 和 <Link href="/privacy" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">隐私政策</Link>。
      </p>
    </div>
  );
}
