import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumb from '@/components/Breadcrumb';
import { defaultOgImage, siteConfig } from '@/lib/config';
import GuideClient from '../GuideClient';
import { grokSectionBySlug, grokSections } from '../sections';

type PageProps = { params: { section: string } };

export function generateStaticParams() {
  return grokSections.map((section) => ({ section: section.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: PageProps): Metadata {
  const section = grokSectionBySlug(params.section);
  if (!section) return { title: '未找到这一章' };
  const url = `${siteConfig.url}/grok-bot-guide/${section.slug}`;
  return {
    title: section.heading,
    description: section.description,
    alternates: { canonical: url },
    openGraph: { title: section.heading, description: section.description, url, images: [defaultOgImage] },
    twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
  };
}

export default function GrokSectionPage({ params }: PageProps) {
  const section = grokSectionBySlug(params.section);
  if (!section) notFound();

  return (
    <div className="mx-auto max-w-7xl">
      <Breadcrumb items={[
        { name: '资料库', href: '/resources' },
        { name: 'Grok Bot 教程', href: '/grok-bot-guide' },
        { name: section.title, href: `/grok-bot-guide/${section.slug}`, current: true },
      ]} />
      <p className="mb-6 max-w-3xl leading-8 text-secondary">
        这是 Grok Bot 教程的「{section.title}」部分。{section.description}
      </p>
      <h1 className="mb-6 font-serif text-3xl font-black leading-tight text-primary md:text-4xl">{section.heading}</h1>
      <GuideClient visibleIds={[...section.ids]} showHero={false} showQuiz={section.slug === 'faq'} />
      <p className="mt-8">
        <Link href="/grok-bot-guide" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">返回 Grok Bot 教程目录</Link>
      </p>
    </div>
  );
}
