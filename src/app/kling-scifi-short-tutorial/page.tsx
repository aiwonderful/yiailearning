import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './tutorial.module.css';

const pageTitle = '零剪辑基础 2 天拍出 AI 科幻短片：Kling 4.5、GPT 6.3 和 Opus 5.6 六步工作流';
const title = pageTitle;
const description =
  '不会剪辑，也能在两天里做出一部机甲对怪兽的科幻短片。按作者公开的六步走：定方向、写剧本和时长、用 GPT 6.3 出参考图、写分镜、用可灵 4.5 先出草稿再提高画质，最后用 Opus 5.6 剪辑配乐。';
const pagePath = '/kling-scifi-short-tutorial';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/kling-scifi-short-tutorial';
const credit = '案例与画面版权归 @jiroucaigou，本文仅使用静帧';

const sourcePost = 'https://x.com/jiroucaigou/status/2136391244385337603';
const authorProfile = 'https://x.com/jiroucaigou';
const klingPriceUrl = 'https://kling.ai/document-api/pricing/base/video.md';
const klingDraftUrl = 'https://kling.ai/document-api/api/video/4-5-preview/draft-to-video.md';
const klingImageUrl = 'https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md';
const klingMemberUrl = 'https://app.klingai.com/global/membership/membership-plan';
const chatgptPriceUrl = 'https://openai.com/chatgpt/pricing/';
const opusUrl = 'https://platform.claude.com/docs/en/models/opus-5-6/overview.md';
const claudePriceUrl = 'https://claude.com/pricing';

const scrollWorldPath = '/scroll-world-landing-page-tutorial';
const gptImagePath = '/gpt-image-2-6-cases';
const gpt6Path = '/gpt-6-cases';

const directionPrompt = `请把下面的方向收成一句话，并列出主角、对手和故事发生的地点。不要写分镜。
方向：雨夜港口，白色机甲迎战从海里来的怪兽，气质写实、阴天、大场面。`;

const scriptPrompt = `我要做一部约 3 到 4 分钟的科幻短片。方向是：雨夜港口，白色机甲迎战从海里来的怪兽，气质写实、阴天、大场面。
请写出大概剧本，并按段落给出时长安排。每段包含：段落名、发生了什么、大约几秒。
各段秒数加起来接近全片时长。不要写具体提示词。`;

const referencePrompt = `生成一组横屏 16:9 的参考图，写实电影感，阴雨天。
角色：白色重型机甲，头盔和发光长刃保持同一套设计；深色巨型怪兽，背部有尖刺。
场景：集装箱港口、雨中的城市街道。
不要文字，不要标志，不要改变机甲的颜色和武器。`;

const shotPrompt = `Continue from the first frame and end on the last frame.
The white mecha keeps the same armor, helmet and glowing blade.
One action only: the mecha swings the blade toward the kaiju.
Camera: medium-wide, slight handheld, rainy harbor, overcast.
Sound: rain, metal impact, no dialogue.`;

const editPrompt = `按下面的顺序拼接这些镜头，做成一条完整短片。
只剪掉我标出的头尾，不要重排顺序。
配乐用紧张的打斗氛围，对白不要盖过撞击声。
先出一版，等我指出要改的位置。`;

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: pageTitle,
  description,
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  inLanguage: 'zh-CN',
  author: {
    '@type': 'Person',
    name: siteConfig.author.name,
  },
  image: `${siteConfig.url}${img}/mecha-port-standoff.jpg`,
  mainEntityOfPage: pageUrl,
  isBasedOn: sourcePost,
};

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Kling 4.5', 'GPT 6.3', 'Opus 5.6', 'AI 视频', '科幻短片', '首尾帧', '上手教程'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
    images: [{
      url: `${img}/mecha-port-standoff.jpg`,
      width: 1920,
      height: 1080,
      alt: '雨雾港口里，白色机甲握着发光长刃，对面是一头深色怪兽。案例与画面版权归 @jiroucaigou，本文仅使用静帧。',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${img}/mecha-port-standoff.jpg`],
  },
};

function Out({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Shot({
  src,
  alt,
  width,
  height,
  caption,
  href,
  link,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  href?: string;
  link?: string;
}) {
  return (
    <figure className={styles.figure}>
      <Image src={src} alt={alt} width={width} height={height} />
      <figcaption>
        <span>{caption}</span>
        {href && link ? <Out href={href}>{link}</Out> : null}
      </figcaption>
    </figure>
  );
}

export default function KlingScifiShortTutorialPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>上手教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        材料核对于 2026-12-26（北京时间，UTC+8）。本文按 @jiroucaigou 2026-12-25 的公开帖整理六步流程，并对照可灵、ChatGPT 和 Claude 的官方价格页。{credit}。本站没有自己跑过这套流程。作者没有公开具体提示词、分镜表和实际花费。文中标「我的建议」「我的推算」的内容是整理时补上的，不是作者原步骤。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>上手教程 · 2026-12-26</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>KLING 4.5 · AI 科幻短片</p>
            <h1>{pageTitle}</h1>
            <p className={styles.intro}>
              不会剪辑，也能在两天里做出一部机甲对怪兽的科幻短片。按作者公开的六步走：定方向、写剧本和时长、用 GPT 6.3 出参考图、写分镜、用可灵 4.5 先出草稿再提高画质，最后用 Opus 5.6 剪辑配乐。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#glance">一分钟速览</a>
              <a href="#step5">草稿和首尾帧</a>
              <a href="#cost">费用</a>
              <Out href={sourcePost}>作者原帖 ↗</Out>
            </nav>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={`${img}/mecha-port-standoff.jpg`}
              alt="雨雾港口里，白色机甲握着发光长刃，对面是一头深色怪兽。案例与画面版权归 @jiroucaigou，本文仅使用静帧。"
              width={1920}
              height={1080}
              priority
            />
            <figcaption>
              <span>图：雨雾港口对峙。{credit}。</span>
              <Out href={sourcePost}>原帖</Out>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 材料核对于 2026-12-26（北京时间，UTC+8）</span>
          <Out href={sourcePost}>作者原帖</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#glance">开头 一分钟速览</a>
          <a href="#principle">原理 先定妆再拍样片</a>
          <a href="#step1">1 确定方向</a>
          <a href="#step2">2 剧本和时长</a>
          <a href="#step3">3 GPT 6.3 参考图</a>
          <a href="#step4">4 写分镜</a>
          <a href="#step5">5 可灵草稿</a>
          <a href="#step6">6 Opus 5.6 剪辑</a>
          <a href="#pitfalls">常见坑</a>
          <a href="#cost">费用</a>
          <a href="#apply">套用到自己的项目</a>
          <a href="#related">相关阅读</a>
          <a href="#sources">来源与说明</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="glance">
            <h2>一分钟速览</h2>
            <p>
              雨里的港口堆满集装箱。一台白色机甲握着发光的长刃，对面站着一头深色怪兽。后面的镜头里，机甲跃起劈砍，刀刃撞上怪兽，火花在雾里炸开。
            </p>
            <p>
              这是 <Out href={authorProfile}>@jiroucaigou</Out> 在 2026-12-25 发布的一部“环太平洋3”。作者说自己<strong>连剪辑都不会</strong>。片子用 Kling 4.5 和 Opus 5.6，两天做成，长约 3 分 41 秒。参考图这一步用的是 GPT 6.3。流程只有六步：先出便宜的草稿，满意了再提高画质。
            </p>
            <Shot
              src={`${img}/mecha-port-standoff.jpg`}
              alt="雨雾港口里，白色机甲握着发光长刃，对面是一头深色怪兽"
              width={1920}
              height={1080}
              caption={`图：雨雾港口里，白色机甲握着发光长刃，对面是一头深色怪兽。${credit}。`}
              href={sourcePost}
              link="原帖"
            />
            <p>读完这篇，你能做到：</p>
            <ol>
              <li>按六步排出一条从方向、剧本、参考图到成片的制作顺序；</li>
              <li>用首帧和尾帧把每个镜头的开头和结尾固定住，减少机甲和怪兽中途变样；</li>
              <li>先用 480p 草稿检查镜头，通过后再转成 1080p，避免一上来就按高清价格反复生成。</li>
            </ol>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>项目</th>
                    <th>内容</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>效果</td>
                    <td>约 3 分 41 秒、横屏 1080p 的机甲对怪兽短片，有声音</td>
                  </tr>
                  <tr>
                    <td>核心原理</td>
                    <td>先用参考图和首尾帧锁住画面，再用低价草稿筛选，最后才提高画质并剪辑配乐</td>
                  </tr>
                  <tr>
                    <td>用到的工具</td>
                    <td>GPT 6.3（生成参考图）· GPT（写分镜）· 可灵 Kling 4.5（按分镜生成草稿，再用首尾帧固定画面）· Opus 5.6（剪辑并配乐）</td>
                  </tr>
                  <tr>
                    <td>门槛</td>
                    <td>不需要会剪辑软件。需要能判断一张图、一条草稿能不能用，并愿意反复筛选</td>
                  </tr>
                  <tr>
                    <td>花费</td>
                    <td>只算可灵视频、成片 221 秒且草稿一次通过，约 69 美元（我的推算，详见「费用」）。作者只说太烧钱，没有给出金额</td>
                  </tr>
                  <tr>
                    <td>免费模板 / 源码</td>
                    <td>没有公开模板、提示词或源码。能照着做的是主帖里的六步顺序</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.section} id="principle">
            <h2>先搞懂原理：先定妆，再拍样片</h2>
            <p>
              这类片子最容易坏在两件事上。一是同一个机甲，这一镜和下镜的造型对不上。二是动作还没看对，就已经按高清价格生成了很多次。
            </p>
            <p>
              可以把它想成剧组开机前的准备。先定妆，把角色和场景长什么样画出来。再写分镜，写清每一幕拍什么、参考哪段画面。
            </p>
            <p>
              开拍时先拍样片。样片便宜，用来看动作和外形对不对。样片过了，再做成能放映的成片。最后才是剪辑和配乐。
            </p>
            <p>
              首帧和尾帧就是给样片钉的两个钉子。开头从这张图出发，结尾落到那张图，中间的运动才不容易跑偏。
            </p>
            <pre className={styles.code}>{`定方向 → 写剧本和时长 → 出参考图 → 写分镜 → 可灵草稿 + 首尾帧 → 提高画质 → Opus 5.6 剪辑配乐`}</pre>
            <p>下面按作者的六步来。</p>
          </section>

          <section className={styles.section} id="step1">
            <h2>第 1 步：先确定视频的方向</h2>
            <p>
              <strong>目标</strong>：先定下这部片子要做成什么样。后面的剧本、参考图和分镜都围着这个方向走。
            </p>
            <p>
              作者的方向很具体：做一部“环太平洋3”，也就是《环太平洋》那种机甲对怪兽的大片感。成片从雨中的城市街道开始，再到港口、机甲和怪兽的对峙与打斗。
            </p>
            <Shot
              src={`${img}/mecha-strike.jpg`}
              alt="机甲跃起，橙色刃光扫向被打碎的怪兽"
              width={1920}
              height={1080}
              caption={`图：机甲跃起，橙色刃光扫向被打碎的怪兽。${credit}。`}
              href={sourcePost}
              link="原帖"
            />
            <p>
              方向至少要能回答三件事：主角是谁，对手是谁，故事发生在哪里。这三件事定了，后面生成参考图时才有统一的外形可依。
            </p>
            <p>可以照着检查：</p>
            <ol>
              <li>用一句话写下片子，例如“雨夜港口，白色机甲迎战从海里来的怪兽”。</li>
              <li>写下你想要的气质，例如写实、阴天、大场面，而不是卡通。</li>
              <li>先不要写每个镜头。这一步只定方向。</li>
            </ol>
            <p><strong>我的建议</strong>：可以用下面这段把方向收住，再进入剧本。</p>
            <pre className={styles.code}>{directionPrompt}</pre>
          </section>

          <section className={styles.section} id="step2">
            <h2>第 2 步：让 AI 生成大概的剧本和时长安排</h2>
            <p>
              <strong>目标</strong>：得到一份大概的剧本，并知道整部片子大概多长、各段怎么分配时间。
            </p>
            <p>
              作者这一步写的是“让 AI 生成大概的剧本和时长安排”。你可以把第 1 步的方向交给后面要用的 GPT，让它先写出剧本和各段时长。
            </p>
            <p>
              时长安排要放在生成视频之前。可灵 4.5 单条最长 45 秒，一部 3 分多钟的片子一定是多段镜头接起来的。先知道每一段大概几秒，后面写分镜和填写生成时长才有依据。
            </p>
            <p>
              <strong>我的建议</strong>：让 AI 按段落输出，每段写清发生了什么、大约几秒。你只改不满意的段落，不要每次都重写整部剧本。下面这段可以改成你的方向后直接用：
            </p>
            <pre className={styles.code}>{scriptPrompt}</pre>
          </section>

          <section className={styles.section} id="step3">
            <h2>第 3 步：用 GPT 6.3 生成大量参考图</h2>
            <p>
              <strong>目标</strong>：准备一批外形稳定的参考图，后面每个镜头都拿它们当画面依据。
            </p>
            <p>
              作者明确写了用 GPT 6.3 生成大量参考图，作为视频参考。关键词是“大量”。这些图不是成片，而是后面生成视频时的对照。它们要固定机甲、怪兽和港口的样子。
            </p>
            <Shot
              src={`${img}/sword-clash.jpg`}
              alt="机甲与怪兽刀刃相撞，撞击处迸出火花"
              width={1920}
              height={1080}
              caption={`图：机甲与怪兽刀刃相撞，撞击处迸出火花。${credit}。`}
              href={sourcePost}
              link="原帖"
            />
            <p>
              为什么要先出图？因为视频模型每一镜都会重新理解文字。文字里的“白色机甲”每次都可能画出不同的头盔、武器和比例。先把样子画成图，后面的镜头就有同一套外形可以对照。
            </p>
            <p><strong>我的建议</strong>：</p>
            <ol>
              <li>先出角色定妆：机甲正面、侧面，怪兽全身。选出最满意的一张，后面都拿它当基准。</li>
              <li>再出场景：街道、港口、对峙的全景。</li>
              <li>同一角色如果头盔、武器或颜色变了，就重出，不要把变样的图留进参考。</li>
              <li>参考图的画幅尽量和成片一致。作者这条成片是横屏 16:9。</li>
              <li>出图时把已经选定的外形写死，并要求不要改设计。</li>
            </ol>
            <pre className={styles.code}>{referencePrompt}</pre>
          </section>

          <section className={styles.section} id="step4">
            <h2>第 4 步：用 GPT 写分镜</h2>
            <p>
              <strong>目标</strong>：得到一张分镜表，写明每一幕拍什么，以及这一幕参考什么画面来拍。
            </p>
            <p>
              作者写的是“用 GPT 写分镜，每一幕拍什么，参考什么视频来拍”。所以分镜至少要有两列：这一幕拍什么，以及这一幕参考什么来拍。
            </p>
            <p>
              分镜把第 2 步的时长，拆成一个个能单独生成的镜头。每个镜头只承担一个动作，例如“机甲落地”或“刀刃相撞”。这样比在一条提示词里塞完整场打斗更容易检查。
            </p>
            <p><strong>我的建议</strong>：让 GPT 按表格输出，至少包含这几列。</p>
            <div className={styles.tableWrap}>
              <table className={styles.storyboard}>
                <thead>
                  <tr>
                    <th>镜头</th>
                    <th>时长</th>
                    <th>这一幕拍什么</th>
                    <th>参考哪张图</th>
                    <th>首帧</th>
                    <th>尾帧</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>按剧本填写</td>
                    <td>开场，雨中的街道</td>
                    <td>场景参考图</td>
                    <td>这一镜开始时的画面</td>
                    <td>这一镜结束时的画面</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>按剧本填写</td>
                    <td>港口对峙</td>
                    <td>机甲和怪兽的定妆图</td>
                    <td>对峙开始</td>
                    <td>对峙结束、即将出手</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>把第 2 步的剧本和第 3 步选中的参考图一起交给 GPT，并要求它不要改角色外形。</p>
          </section>

          <section className={styles.section} id="step5">
            <h2>第 5 步：用可灵生成草稿，并用首尾帧固定画面</h2>
            <p>
              <strong>目标</strong>：按分镜得到可用的镜头。先出草稿，草稿满意后再提高画质。
            </p>
            <p>
              根据分镜写提示词，配合参考图，用可灵生成草稿视频。用好首帧和尾帧来固定画面。草稿视频效果好，再提高画质与帧率。
            </p>
            <p>这一步可以拆成四件连续的事：</p>
            <ol>
              <li><strong>按分镜写提示词。</strong> 提示词写这一镜的动作、镜头怎么动、声音是什么，不要重新描述一套新的角色外形。</li>
              <li><strong>配合参考图。</strong> 参考图用来固定外形。做首尾帧时，可以把选好的参考图当作这一镜的首帧或尾帧。</li>
              <li><strong>用首帧和尾帧固定画面。</strong> 首帧是镜头开始的画面，尾帧是镜头结束的画面。可灵 4.5 的图生视频可以只给首帧，也可以同时给首帧和尾帧，但不能只给尾帧。同时给两张时，画幅跟随首帧。</li>
              <li><strong>先看草稿，再提高画质。</strong> 可灵 4.5 Preview 的草稿是 480p，用来检查动作、外形和节奏。通过之后，再从这条草稿生成 1080p 成片。官方说明里，草稿和成片的差别在分辨率。转成片时不能改提示词、时长和画幅，并且要在草稿成功后的 14 天内完成。</li>
            </ol>
            <p>
              为什么先出草稿？因为 480p 草稿的官方标价是每秒 0.066 美元，1080p 是每秒 0.246 美元。动作不对，或者机体中途变样，应该在便宜的草稿阶段发现。草稿不过，就改提示词或换首尾帧，不要直接升高清。
            </p>
            <p>
              <strong>我的建议</strong>：看草稿时只问三件事。景别对不对，动作是否按分镜发生，机甲和怪兽有没有中途变样。三件都过，再转 1080p。同一镜头连续几次都不对，先改分镜，把动作拆短，不要继续用同一条提示词重试。
            </p>
            <p><strong>我的建议</strong>：提示词可以按这个结构写，方便直接改成你的镜头。</p>
            <pre className={styles.code}>{shotPrompt}</pre>
          </section>

          <section className={styles.section} id="step6">
            <h2>第 6 步：用 Opus 5.6 剪辑并配乐</h2>
            <p>
              <strong>目标</strong>：把通过的高清镜头接成一条完整短片，并配上音乐。
            </p>
            <p>
              作者把剪辑和配乐交给 Opus 5.6，并且说自己连剪辑都不会。所以这一步不必先学会剪辑软件。把已经选好的镜头按分镜顺序交给模型，让它完成拼接和配乐。
            </p>
            <p>
              交给它之前，先按分镜把镜头排好顺序，并标出每段用哪一条。顺序乱了，再强的模型也只能剪出一条节奏不对的片子。
            </p>
            <p>
              <strong>我的建议</strong>：告诉 Opus 5.6 三件事。第一是镜头顺序，第二是哪些镜头的头尾要剪掉，第三是配乐偏紧张打斗还是收尾。先出一版，再只改你指出的位置。
            </p>
            <pre className={styles.code}>{editPrompt}</pre>
          </section>

          <section className={styles.section} id="pitfalls">
            <h2>常见坑和兼容性</h2>
            <p><strong>作者已经处理好的：</strong></p>
            <ul>
              <li>先定方向，再让 AI 写剧本和时长，避免边生成边改故事；</li>
              <li>先用 GPT 6.3 生成大量参考图，再进入视频生成；</li>
              <li>分镜写清每一幕拍什么、参考什么画面来拍；</li>
              <li>用首帧和尾帧固定画面；</li>
              <li>先生成草稿，草稿效果好再提高画质与帧率；</li>
              <li>剪辑和配乐交给 Opus 5.6，不要求自己会剪辑。</li>
            </ul>
            <p><strong>我的补充（通用经验，不是作者的步骤）：</strong></p>
            <ul>
              <li>首尾帧和多图参考在可灵 4.5 的接口里是两种用法，不能混在同一次生成里。要锁开头和结尾，就用首帧加尾帧；要同时塞很多张参考图，就走多图参考，最多 9 张。</li>
              <li>只给尾帧不行，至少要有首帧。</li>
              <li>草稿转 1080p 有 14 天期限。选中的草稿不要拖到过期才转。</li>
              <li>单条最长 45 秒。分镜里如果某一幕更长，要拆成两个镜头。</li>
              <li>这条成片本身带有声音。如果要统一配乐，放到第 6 步再处理，避免每段声音互相打架。</li>
            </ul>
          </section>

          <section className={styles.section} id="cost">
            <h2>费用</h2>
            <p className={styles.note}>价格以 2026-12-26 的官方页面为准，之后可能变化。</p>
            <p>官方能确认的信息：</p>
            <ul>
              <li>可灵 4.5 Preview 按秒计费。480p 草稿是每秒 0.066 美元。1080p，以及从草稿生成 1080p，都是每秒 0.246 美元。草稿和转成片分开收费。</li>
              <li>可灵有 0 美元的 Basic。Standard 首月 6.99 美元，之后每月 8.8 美元，含 660 credits。一部 3 分多钟、还要反复出草稿的片子，免费额度不够从头做到尾。</li>
              <li>ChatGPT 免费版可以有限地生成图片，但不包含 GPT-6.3 Astra。Plus 是每月 20 美元，包含 GPT-6.3 Astra 和图片生成。</li>
              <li>Opus 5.6 的 API 是输入每百万 token 4 美元、输出每百万 token 20 美元。Claude 免费版用量有限；Pro 月付 20 美元。</li>
            </ul>
            <p>
              <strong>我的推算</strong>：按 2026-12-26 的可灵 API 标价来算。假设成片就是这条 221 秒的长度，留下的每一秒都先出过草稿，再转成 1080p。
            </p>
            <ul>
              <li>草稿一次通过：221.141 × 0.066 ≈ 14.60 美元，转高清 221.141 × 0.246 ≈ 54.40 美元，合计约 69 美元。</li>
              <li>草稿平均生成 2 次才留下 1 秒成片：草稿约 29.19 美元，加上转高清 54.40 美元，约 84 美元。</li>
              <li>草稿平均生成 3 次：草稿约 43.79 美元，加上 54.40 美元，约 98 美元。</li>
            </ul>
            <p>
              这只是视频生成费，不含 GPT 6.3 出图和 Opus 5.6 剪辑。如果这两个工具走订阅，还要加上你实际开通的套餐。作者回复里说“就是太烧钱了”“烧爆了”，但没有公开具体金额。
            </p>
            <p>
              能不能免费做？不能完整免费做出同等长度的成片。免费额度只适合先试一两个短镜头，看草稿和首尾帧是否按你的预期工作。
            </p>
          </section>

          <section className={styles.section} id="apply">
            <h2>套用到你自己的项目</h2>
            <p>
              这套流程的本质是：先锁定外形，再按分镜生成，用便宜的草稿筛选，最后才做高清和剪辑。还可以这样用（以下是我的建议）：
            </p>
            <ul>
              <li><strong>游戏预告</strong>：先定角色和场景参考图，再按预告片的段落出草稿，通过的镜头再转高清。</li>
              <li><strong>产品概念片</strong>：把产品外观先做成参考图，每个镜头只展示一个动作，例如打开、旋转、放进使用场景。</li>
              <li><strong>竖屏短剧</strong>：方向改成 9:16，参考图也按竖屏出。首尾帧的画幅会跟随首帧，所以首帧不要用横图。</li>
            </ul>
          </section>

          <section className={styles.section} id="related">
            <h2>相关阅读</h2>
            <ul>
              <li><Link href={scrollWorldPath}>Scroll-World 落地页：用 AI 视频做滚动倒放</Link></li>
              <li><Link href={gptImagePath}>GPT Image 2.6 案例合集</Link></li>
              <li><Link href={gpt6Path}>GPT-6 案例集</Link></li>
            </ul>
          </section>

          <section className={styles.section} id="sources">
            <h2>来源与说明</h2>
            <h3>原始材料</h3>
            <ul>
              <li>作者：努力赚钱的菜狗（<Out href={authorProfile}>@jiroucaigou</Out>）</li>
              <li><Out href={sourcePost}>主帖：两天制作“环太平洋3”及六步流程</Out></li>
              <li>
                官方文档：
                <Out href={klingPriceUrl}>可灵 4.5 视频价格</Out>
                {' · '}
                <Out href={klingDraftUrl}>草稿转成片</Out>
                {' · '}
                <Out href={klingImageUrl}>图生视频与首尾帧</Out>
                {' · '}
                <Out href={klingMemberUrl}>可灵会员</Out>
                {' · '}
                <Out href={chatgptPriceUrl}>ChatGPT 价格</Out>
                {' · '}
                <Out href={opusUrl}>Opus 5.6</Out>
                {' · '}
                <Out href={claudePriceUrl}>Claude 价格</Out>
              </li>
            </ul>
            <h3>作者没有公开的信息</h3>
            <ul>
              <li>具体提示词、分镜表，以及参考图生成了多少张、留下了多少张；</li>
              <li>一共生成了多少个镜头、每个镜头多长、草稿重试了多少次；</li>
              <li>实际花费；</li>
              <li>第 2 步“让 AI 生成剧本”用的是哪一个模型；</li>
              <li>剪辑和配乐具体怎样交给 Opus 5.6 完成。</li>
            </ul>
            <p>
              <em>本文画面版权归 @jiroucaigou，仅使用静帧，未转载完整视频。</em>
            </p>
            <p>{credit}。</p>
          </section>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </div>
  );
}
