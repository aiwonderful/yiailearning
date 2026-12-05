import type { Metadata } from 'next';
import { defaultOgImage, siteConfig } from '@/lib/config';

const title = '联系';
const description = '联系小亦：邮箱 yilearnai@gmail.com。页面同时列出站内已经使用的 GitHub、X 和 YouTube 地址。';
const email = 'yilearnai@gmail.com';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/contact` },
  openGraph: {
    title: `${title} | ${siteConfig.title}`,
    description,
    url: `${siteConfig.url}/contact`,
    images: [defaultOgImage],
  },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

const socials = [
  { name: 'GitHub', href: siteConfig.social.github },
  { name: 'X', href: siteConfig.social.twitter },
  { name: 'YouTube', href: siteConfig.social.youtube },
].filter((item) => Boolean(item.href));

export default function ContactPage() {
  return (
    <div className="container-narrow space-y-8">
      <header className="max-w-3xl space-y-4">
        <h1 className="font-serif text-4xl font-black text-primary md:text-5xl">联系</h1>
        <p className="text-lg leading-8 text-secondary">
          站点由小亦个人维护。有内容更正、合作或隐私问题，直接发邮件。本页没有在线表单。
        </p>
      </header>
      <p className="text-lg">
        <a className="font-semibold text-primary underline decoration-primary/30 underline-offset-4" href={`mailto:${email}`}>{email}</a>
      </p>
      <section>
        <h2 className="text-2xl font-bold text-primary">已经写在站里的账号</h2>
        <ul className="mt-4 space-y-2">
          {socials.map((item) => (
            <li key={item.name}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-primary underline decoration-primary/30 underline-offset-4">{item.name}</a>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-7 text-secondary">
          微信公众号名称是「{siteConfig.wechat.accountName}」。站内没有单独的公众号链接。
        </p>
      </section>
    </div>
  );
}
