import type { Metadata } from 'next';
import Link from 'next/link';
import { defaultOgImage, siteConfig } from '@/lib/config';

const title = '隐私政策';
const description = 'yilearnai.com 的隐私政策：说明站点实际使用的统计、本地存储、嵌入内容和外链，以及将来可能使用的广告。';
const updated = '2026-12-05';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/privacy` },
  openGraph: {
    title: `${title} | ${siteConfig.title}`,
    description,
    url: `${siteConfig.url}/privacy`,
    images: [defaultOgImage],
  },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

export default function PrivacyPage() {
  return (
    <div className="container-narrow space-y-8">
      <header className="max-w-3xl space-y-4">
        <h1 className="font-serif text-4xl font-black text-primary md:text-5xl">隐私政策</h1>
        <p className="leading-8 text-secondary">
          本政策说明 yilearnai.com 现在怎样处理访问信息。站点由小亦个人运营，没有用户注册，也没有联系表单。
        </p>
        <p className="text-sm text-secondary">
          最近更新：<time dateTime={updated}>{updated}</time>
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-primary">统计</h2>
        <p className="leading-8 text-secondary">
          页面会加载 Google Analytics（gtag）。它使用 Cookie 区分浏览器，并记录页面地址和标题。测量编号来自站点配置；未单独配置时使用代码里的默认编号。
        </p>
        <p className="leading-8 text-secondary">
          页面同时加载 Vercel Analytics 和 Vercel Speed Insights，用来统计访问和页面性能。站点没有为这两项另行写入自己的 Cookie。
        </p>
        <p className="leading-8 text-secondary">
          代码接入了 Sentry，用于上报页面错误。只有部署环境配置了 Sentry DSN 时才会发出报告。当前代码没有启用 Sentry 的会话回放集成。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-primary">保存在你浏览器里的内容</h2>
        <p className="leading-8 text-secondary">
          主题选择保存在本机 localStorage。Grok Bot 教程的章节进度、笔记和测验记录也保存在本机 localStorage，页面说明这些记录不会上传。清除浏览器数据后，这些记录会消失。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-primary">第三方请求和嵌入</h2>
        <p className="leading-8 text-secondary">
          全站会请求 fonts.googleapis.com 的 Material Icons，以及 cdnjs.cloudflare.com 上的 Font Awesome 样式。带视频编号的文章会嵌入 youtube-nocookie.com 的播放器。部分变现案例的作者头像来自 search01.shengcaiyoushu.com。这些请求由对应的服务方处理。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-primary">外链</h2>
        <p className="leading-8 text-secondary">
          文章和案例会链到原作者、官方文档和其他网站。部分页面展示生财有术 3 天体验卡的二维码，二维码图片放在本站。点开外链之后，对方网站有自己的隐私做法。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-primary">将来可能使用的广告和联盟链接</h2>
        <p className="leading-8 text-secondary">
          本站目前没有投放 Google AdSense。将来可能使用 Google AdSense。启用后，Google 及其广告合作伙伴可能使用 Cookie 投放广告、限制广告重复展示并衡量效果。站点也可能加入第三方广告和带联盟标识的外链。这些都还没有上线；真正启用时会更新本政策。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-primary">联系</h2>
        <p className="leading-8 text-secondary">
          隐私问题请发邮件到 <a className="font-semibold text-primary underline decoration-primary/30 underline-offset-4" href="mailto:yilearnai@gmail.com">yilearnai@gmail.com</a>，或从 <Link href="/contact" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">联系页</Link> 找到同一地址。
        </p>
      </section>
    </div>
  );
}
