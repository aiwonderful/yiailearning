import type { Metadata } from 'next';
import Link from 'next/link';
import FurtherReading from '@/components/FurtherReading';
import ShengcaiInviteCard from '@/components/ShengcaiInviteCard';
import { siteConfig } from '@/lib/config';
import { fableCases, fableCollection, fableImageCount, getCategoryCounts, getGalleryCards } from '@/lib/fable-cases';
import Gallery from './gallery';
import styles from './cases.module.css';

const title = 'Claude Fable 案例合集';
const description = '按分类浏览 54 个 Claude Fable 5.2 案例：官方科研与工程、Three.js / 3D / Blender、游戏原型、动态设计和界面。每条有效果图、作者署名、原帖链接，以及公开的做法和提示词。';
const pageUrl = `${siteConfig.url}/fable-5-2-cases`;
// 本站首次生产发布：提交 8f90e3a（2026-11-10 15:51 +08）对应的 Vercel Production 于 2026-11-10 07:52:43Z 完成，换算为上海时间 2026-11-10 15:52。
const published = '2026-11-10';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Claude Fable 5.2', 'Claude Fable 5.2 案例', 'Fable 5.2', 'Anthropic', 'Three.js', 'Blender', 'AI 案例'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'website',
    images: [{
      url: fableCases[0].images[0].src,
      width: fableCases[0].images[0].width,
      height: fableCases[0].images[0].height,
      alt: `${fableCases[0].title}，作者 ${fableCases[0].author.name}`,
    }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [fableCases[0].images[0].src] },
};

export default function FableCasesPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>Claude Fable 5.2 案例</span>
      </div>
      <p className={styles.copyrightBanner}>图片和演示归原作者所有，本页仅作截图预览与整理。</p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>CASEBOOK / 02</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>CLAUDE FABLE 5.2 · 案例合集</p>
            <h1>Claude Fable 5.2<br /><span>案例合集</span></h1>
            <p className={styles.intro}>
              这是一份 Claude Fable 案例合集，收的是 Claude Fable 5.2 作品，共 {fableCases.length} 个带效果图的案例。先从缩略图认出成品，再按分类打开：中文说明、做法、用到的工具，以及作者愿意公开的提示词。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#cases">看效果图 <span aria-hidden="true">↓</span></a>
              <a href={fableCollection.official_page} target="_blank" rel="noopener noreferrer">Anthropic 发布说明 ↗</a>
            </nav>
          </div>
          <div className={styles.issue} aria-label={`${fableCases.length} 个案例，${fableCollection.categories.length} 个分类`}>
            <span className={styles.issueLabel}>FABLE 5.2 / SCREENSHOTS</span>
            <div className={styles.issueNumber}>{fableCases.length}<span>个案例</span></div>
            <div className={styles.issueBottom}>
              <span><strong>0{fableCollection.categories.length}</strong> 个分类</span>
              <span><strong>{fableImageCount}</strong> 张效果图</span>
            </div>
          </div>
        </div>
        <div className={styles.heroFoot}>
          <span>小亦 · 整理</span>
          <span>资料核验截至 {fableCollection.collected_at.replace(/-/g, '.')}</span>
          <time dateTime={published}>本页发布 {published}</time>
        </div>
      </header>
      <section lang="en" className={styles.evidenceNote} aria-labelledby="what-is-claude-fable-5">
        <h2 id="what-is-claude-fable-5">What is Claude Fable 5</h2>
        <p>
          This site does not define a separate product called Claude Fable 5. The collection below is 54 Claude Fable 5.2 cases. Anthropic&apos;s page for Claude Fable and Mythos 5.2 says Fable and Mythos are the same underlying model: Fable has safeguards and is available to all users, while Mythos is limited to a program. It describes 5.2 as an upgrade of Fable and Mythos, with improvements in coding, reasoning, and vision, and says outputs can be up to 30% faster than Fable 5.1. The same page lists $8 per million input tokens and $40 per million output tokens, with a fast mode at $16 and $80 that can be up to 2.5× faster. It also says the recommended daily driver is Opus 5.5, not Fable. Those statements are from the Anthropic page linked above. This site did not reproduce the cases, and unpublished prompts stay unpublished.
        </p>
      </section>
      <aside className={styles.evidenceNote}>
        <strong>阅读说明</strong>
        <p>
          只收录明确标明为 Claude Fable 5.2 的作品。效果来自作者原帖或官方材料，本站没有逐条复现。Blender、Remotion、Three.js 或其他工具会按原帖写在卡片上，不把成品说成纯模型一次出图。官方科研与工程里的耗时、代理数量和评测分数来自 Anthropic 官方发布。原帖没有给出的提示词，页面写「未公开提示词」，不另补。
          {' '}
          <a href={fableCollection.official_launch_post} target="_blank" rel="noopener noreferrer">官方发布帖 ↗</a>
        </p>
      </aside>
      <Gallery cards={getGalleryCards()} categories={getCategoryCounts()} />
      <FurtherReading links={[
        { href: '/roadmap', title: '学习路线图', note: '阶段五就是读案例、每周复现一个。' },
        { href: '/loop-engineer', title: 'Loop Engineering', note: '把一次生成改成可检查、可再跑的循环。' },
        { href: '/vibe-coding', title: '我的作品', note: '看已经上线的页面和小程序，而不只是效果图。' },
        { href: '/posts/website-deployment-guide', title: '网站怎样部署上线', note: '页面做出来之后，域名和部署可以照这篇走。' },
        { href: '/resources', title: '资料库', note: '同一处还能看到其他模型的案例合集和教程。' },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        url: pageUrl,
        datePublished: published,
      }) }} />
      <ShengcaiInviteCard className="mt-14" />
    </div>
  );
}
