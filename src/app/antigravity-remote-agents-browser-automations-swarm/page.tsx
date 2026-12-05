import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './tutorial.module.css';

const pageTitle = 'Antigravity 远程 Agent 大更新：云端浏览器、定时 Automations 和 /swarm';
const title = 'Antigravity Remote Agents 大更新：云端浏览器、定时 Automations、/swarm（同日 Core Web Vitals 演示）';
const description =
  'Google 官方于 2026-12-05 宣布远程 Agent 补齐云端浏览器、定时 Automations 和 /swarm。本文按官方文档和演示视频整理适用套餐、开启步骤和站长场景。同日 Core Web Vitals 优化演示来自 Chrome DevTools 与 Modern Web Guidance，不能写成远程 Agent 自带功能。';
const pagePath = '/antigravity-remote-agents-browser-automations-swarm';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/antigravity-remote-agents-browser-automations-swarm';
const upgradePath = '/antigravity-model-upgrade-checklist';
const quotaPath = '/antigravity-neon-orchestrator-quota';

const remoteDocsUrl = 'https://antigravity.google/docs/remote-agents/';
const featuresUrl = 'https://antigravity.google/docs/features/';
const slashUrl = 'https://antigravity.google/docs/slash-commands/';
const swarmDocsUrl = 'https://antigravity.google/docs/swarm/';
const automationUrl = 'https://antigravity.google/docs/commands/automation/';
const scheduleUrl = 'https://antigravity.google/docs/commands/schedule/';
const browserDocsUrl = 'https://antigravity.google/docs/browser/';
const browserCommandUrl = 'https://antigravity.google/docs/commands/browser/';
const buildWithGoogleUrl = 'https://antigravity.google/docs/build-with-google/';
const plansUrl = 'https://antigravity.google/docs/plans/';
const changelogUrl = 'https://antigravity.google/docs/changelog/';
const webAppUrl = 'https://antigravity.google.com';
const remoteSwarmAnchor = 'https://antigravity.google.com/docs/remote-agents/#automations-and-swarm';
const carbonBlogUrl = 'https://antigravity.google/blog/gemini-4-carbon-in-google-antigravity/';
const introVideoUrl = 'https://www.youtube.com/watch?v=_YIAcXZg9Yk';

const mainPost = 'https://x.com/antigravity/status/2129018695574077667';
const browserPost = 'https://x.com/antigravity/status/2129018910209134904';
const automationsPost = 'https://x.com/antigravity/status/2129018989087228258';
const swarmPost = 'https://x.com/antigravity/status/2129019022134140932';
const cwvPost = 'https://x.com/antigravity/status/2128950191965266342';

const cover = 'docs-remote-agents-og.png';

const sceneBrowserPrompt = `打开预览地址（或线上 URL），分别检查首页、定价页和联系表单。
在桌面宽度和大约 390px 的移动宽度下各走一遍主流程：打开导航、提交表单、查看提交后的反馈。
把控制台报错、失败的网络请求和关键步骤截图发回来。发现问题先在当前分支修复，再重新打开页面确认。`;

const sceneAutomationPrompt = `每天检查这个 GitHub 仓库对应的生产站点：打开首页和定价页，记录是否可以访问，并查看最近一次部署或 CI 是否失败。
如果首页打不开、构建失败，或出现明显的控制台错误，写出摘要，并在仓库里开一个 issue（或按项目习惯开 PR）。
不要在未跑完项目测试之前推送破坏性改动。`;

const sceneSchedulePrompt = `/schedule every 2 minutes for the next 30 minutes, poll the CI status for PR #482 and tell me when it goes green`;

const sceneSwarmPrompt = `/swarm 给 src/app/pricing/page.tsx、src/app/blog/page.tsx 和 src/app/about/page.tsx 分别补上 title、meta description 和基础的 heading 结构。
每个页面交给一名工人，工人不得改别人的文件。再安排一名 verifier，在三人完成后跑站点构建或页面级检查，并审一遍 diff。`;

const cwvPrompt = `Run a performance trace on my website for mobile. If any metrics fail Core Web Vital standards, optimize the performance until all metrics are in the good threshold.`;

const faqs = [
  {
    question: '免费或 Plus 用户能用远程 Agent 吗？',
    answer:
      '不能。官方文档写明：只给用个人 Google 账号登录的 Google AI Pro 和 Ultra，而且在分批推送。免费、Plus 和企业账号不在范围内。/swarm 本身对所有档位开放，但要在远程云环境里跑，仍先要有 Remote Agents。',
  },
  {
    question: '远程 Agent 能自动把我的网站优化到 Core Web Vitals 全部 Pass 吗？',
    answer:
      '官方没有这样写。12/5 上午那条 Remote Agents 更新，只把云端内置浏览器写成打开页面、点击流程、检查日志和核对界面。Core Web Vitals 循环优化出现在同日稍早的另一条官方演示里，用的是 Chrome DevTools 和 Modern Web Guidance，界面是本地工作区。演示里的 LCP / CLS / INP 数字只属于示例站点 The Cozy Nook，不能当成你的结果。',
  },
  {
    question: '定时任务一定准时到分钟吗？',
    answer: '不是。官方功能页写：会在计划时间附近启动，打散幅度最多是间隔的 10%，且不超过 15 分钟。',
  },
  {
    question: 'Automations 和 /schedule 该用哪一个？',
    answer:
      '要在没有打开任何对话、甚至电脑关机时仍按日程跑，用 Automations，并把运行位置选 Cloud。只是想在当前这次对话里设一个定时器或轮询 CI，用 /schedule。',
  },
  {
    question: '/swarm 会不会很快把周额度用完？',
    answer:
      '有这个风险。官方文档和 11 月的功能介绍都写了：并行多 Agent 比普通对话耗额度快得多。闲置成员不耗 token，但一旦多个工人同时干活，消耗会叠加上去。',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Antigravity', 'Remote Agents', 'Automations', '/swarm', '云端浏览器', 'Core Web Vitals'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
    images: [{
      url: `${img}/${cover}`,
      width: 1200,
      height: 630,
      alt: 'Google Antigravity 官方 Remote Agents 文档配图：Google 托管的隔离云环境，可从 App、CLI 和网页开启远程会话。',
    }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${img}/${cover}`] },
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
  poster,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  href?: string;
  link?: string;
  poster?: boolean;
}) {
  const image = <Image src={src} alt={alt} width={width} height={height} />;
  return (
    <figure className={styles.figure}>
      {poster && href ? (
        <a className={styles.posterLink} href={href} target="_blank" rel="noopener noreferrer">
          {image}
        </a>
      ) : image}
      <figcaption>
        <span>{caption}</span>
        {href && link ? <Out href={href}>{link}</Out> : null}
      </figcaption>
    </figure>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

export default function AntigravityRemoteAgentsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        材料核对于 2026-12-05（北京时间，UTC+8）。这次没有登录 Antigravity 账号做第一手复测。步骤、套餐限制、界面文案和演示数字，都来自官方文档、官方 Changelog，或官方账号 @antigravity 在同一天发出的演示视频。来源里查不到的细节不写。演示视频只在官方 X 帖里，本页用封面图链到原帖，不嵌入播放器。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>模型/工具快讯 · 2026-12-05</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>REMOTE AGENTS · AUTOMATIONS</p>
            <h1>{pageTitle}</h1>
            <p className={styles.intro}>
              2026-12-05 09:03（北京时间），官方宣布远程 Agent 补齐云端浏览器、定时 Automations 和 /swarm。这篇按官方文档和同日演示整理适用套餐、开启步骤和三个站长场景。同日稍早的 Core Web Vitals 演示来自 Chrome DevTools 与 Modern Web Guidance，界面是本地工作区，不能写成远程 Agent 自带功能。本站没有登录账号复测。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#what">谁能用</a>
              <a href="#scenes">三个场景</a>
              <a href="#cwv">同日 CWV 演示</a>
              <Out href={remoteDocsUrl}>官方 Remote Agents 文档 ↗</Out>
            </nav>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={`${img}/${cover}`}
              alt="Google Antigravity 官方文档 OG：标题 Google-managed Remote Agents，示意图把 Antigravity app、CLI 和 Web & Mobile 接到 Google 托管的隔离云环境。这是文档配图，不是本次更新的登录实测。"
              width={1200}
              height={630}
              priority
            />
            <figcaption>
              <span>官方 Remote Agents 文档 OG。图中的示例项目和命令是文档配图，不是本站实测。来源：antigravity.google 文档，材料核对于 2026-12-05。</span>
              <Out href={remoteDocsUrl}>Remote Agents 文档</Out>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 材料核对于 2026-12-05（北京时间，UTC+8）</span>
          <Out href={mainPost}>官方主帖</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#start">开头 两件事分开</a>
          <a href="#what">1 远程 Agent</a>
          <a href="#update">2 这次补了什么</a>
          <a href="#browser">3 云端浏览器</a>
          <a href="#automations">4 Automations</a>
          <a href="#swarm">5 /swarm</a>
          <a href="#scenes">6 三个场景</a>
          <a href="#cwv">7 同日 CWV</a>
          <a href="#limits">8 限制</a>
          <a href="#faq">9 FAQ</a>
          <a href="#related">相关阅读</a>
          <a href="#sources">参考链接</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="start">
            <h2>先把同一天的两件事分开</h2>
            <p>
              2026-12-05 09:03（北京时间），官方账号 <Out href={mainPost}>@antigravity</Out> 发帖：无论 Agent 跑在本地还是远程，都在把体验往同一套 Antigravity 上靠。帖子后面跟了 9 段功能演示，最后一条「Learn more」指向官方文档 <Out href={remoteDocsUrl}>Remote Agents</Out>。
            </p>
            <p>
              同一天稍早，04:30（北京时间），官方还发了一条 <Out href={cwvPost}>Core Web Vitals 演示</Out>：用 <strong>Chrome DevTools for agents</strong> 和 <strong>Modern Web Guidance</strong>，对线上站点做性能追踪、改代码、再测，直到指标进入 Good 区间。这条演示走的是本地工作区和 Chrome DevTools 插件，<strong>不是</strong>远程 Agent 这次宣布的云端内置浏览器。下文会分开写，避免把两件事混成一个功能。
            </p>
            <p>
              所以这篇早报候选原来的标题《……以及自动优化 Core Web Vitals》对不上官方口径，已经改掉。定时任务的官方现用名是 <strong>Automations</strong>（以前叫 Scheduled Tasks）。
            </p>
          </section>

          <section className={styles.section} id="what">
            <h2>1. 远程 Agent 是什么，谁能用</h2>
            <p>
              官方名称是 <strong>Remote Agents</strong>（远程 Agent）。它把对话和工具跑在 Google 托管的隔离云环境里，而不是你的电脑上。所以你可以合上笔记本、关掉浏览器、换到手机，任务还会继续跑。
            </p>
            <p>这和 <strong>Remote Control</strong>（远程控制）不是一回事：</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>对比</th>
                    <th>Remote Agents</th>
                    <th>Remote Control</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>执行环境</td>
                    <td>Google 托管的云环境</td>
                    <td>你自己的电脑或服务器</td>
                  </tr>
                  <tr>
                    <td>本机要不要一直开着</td>
                    <td>不需要</td>
                    <td>主机必须开机且在线</td>
                  </tr>
                  <tr>
                    <td>适合</td>
                    <td>仓库任务、手机上看进度、人不在座位时的后台任务</td>
                    <td>依赖本地硬件、本地开发服务器，或还没提交的本地代码</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>开启方式（官方文档）：</p>
            <ol className={styles.steps}>
              <li>
                <strong>网页：</strong>打开 <Out href={webAppUrl}>antigravity.google.com</Out>，用符合条件的个人 Google 账号登录。可以直接在输入框发一条远程对话，也可以在左侧 <strong>Projects</strong> 旁点新建，挂上 GitHub 仓库、Google Drive 文件或本地上传。
              </li>
              <li>
                <strong>Antigravity App：</strong>把输入框里的运行时从 <strong>This Computer</strong> 切到 <strong>Remote</strong>。也可以新建项目时选 <strong>Remote</strong>，再 <strong>+ Add Resource</strong>。
              </li>
              <li>
                <strong>Antigravity CLI：</strong>先把 CLI 升到 <code>1.4.12</code> 或更高（<code>agy update</code>），然后运行：
                <pre className={styles.code}>{`agy --remote-agent`}</pre>
                指定项目用 <code>--project=&quot;项目名&quot;</code>，继续最近一次远程对话用 <code>agy --remote-agent -c</code>。
              </li>
            </ol>
            <h3>套餐和账号（以文档为准，正在分批推送）</h3>
            <ul>
              <li>需要 <strong>Google AI Pro</strong> 或 <strong>Google AI Ultra</strong>，并且用<strong>个人 Google 账号</strong>登录。</li>
              <li>免费版、Google AI Plus、企业账号（Google Workspace / Google Cloud）<strong>不能用</strong>。</li>
              <li>标准 Pro 试用和付费 Pro 的模型、额度并不相同。文档没有把 Remote Agents 单独写成「试用可用」或「试用不可用」，只写了 Pro 或 Ultra。如果你还在试用期、界面里看不到 Remote，先核对账号和套餐，不要写成全员已开放。</li>
              <li>找不到入口时：确认是个人账号且在 Pro / Ultra；CLI 里用 <code>/help</code> 看当前账号。若是旧版登录，先 <code>/logout</code> 再登入（CLI <code>1.5.4+</code> 会在需要刷新权限时提示）。</li>
            </ul>
            <p>
              默认情况下，远程环境的权限预设是 <strong>Always proceed (Turbo)</strong>，也就是在隔离云环境里跑命令时不一一询问。这个设置和本机权限是分开的，可在 <strong>Settings &gt; General &gt; Permissions</strong> 里单独改 <strong>Remote</strong>。官方也提供 <strong>Default</strong>（敏感操作先确认）和 <strong>Request review</strong>（每条命令都问）。<strong>Auto</strong> 预设目前还不能用在 Remote Agents 上。
            </p>
          </section>

          <section className={styles.section} id="update">
            <h2>2. 这次官方宣布补上了什么</h2>
            <p>
              Remote Agents 本身不是今天才有的。官方 YouTube 频道在 2026-11-06 就发过一条一分钟的介绍片 <Out href={introVideoUrl}>Remote Agents in Google Antigravity</Out>，当时演示的是：用 GitHub 仓库或 Google Drive 建远程项目、电脑合上后任务继续跑、手机浏览器里处理权限询问，以及回来时看到测试通过并开好了 Pull Request。这条是历史背景，不是 12 月 5 日这次更新的演示，本页也不嵌入播放器。
            </p>
            <p>今天这条更新的重点，是让远程会话更接近本地 Antigravity。官方原帖列出的清单是：</p>
            <ul>
              <li>Terminal（云沙箱里的交互式终端）</li>
              <li>Source control / Git integration（看 diff、暂存、写提交说明、推到 GitHub）</li>
              <li>Setup script（按仓库或项目，在新环境启动时自动装运行时和依赖）</li>
              <li>80+ 新插件（一键安装和 OAuth；原帖点名了 Canva、Firebase、Vercel、Notion、Supabase、Cloudflare、Netlify、Flutter、Linear、CodeRabbit、Stripe 等）</li>
              <li>Bring your own credentials（环境变量，或把 API 密钥存成 Network secrets，由代理只在允许的主机请求里注入，不进沙箱）</li>
              <li>Browser use（云沙箱里的内置浏览器）</li>
              <li>Upload your own skills（在 <strong>Customizations &gt; Skills</strong> 上传个人技能目录，带到每次云会话）</li>
              <li>Scheduled automations（定时任务，电脑关机也能跑）</li>
              <li><code>/swarm</code>（在云环境里拉起并行 Agent 团队）</li>
            </ul>
            <p>下面按站长和独立开发者最常用的三块展开：浏览器、定时 Automations、<code>/swarm</code>。其余几项在对应步骤里一带，不单独编造操作细节。</p>
          </section>

          <section className={styles.section} id="browser">
            <h2>3. 云端浏览器：让远程 Agent 自己打开页面、点流程、看界面</h2>
            <p>
              官方文档的说法是：Remote Agents 自带一个跑在云环境里的浏览器 Agent，可以打开网页、操作正在跑的应用、查看控制台和网络活动，并核对视觉改动。在桌面浏览器打开 <Out href={webAppUrl}>antigravity.google.com</Out> 时，你可以<strong>实时看着</strong>远程浏览器怎么点页面。CLI 里看不到源码界面、交互终端标签、预览和实时浏览器画面。
            </p>
            <Shot
              src={`${img}/browser-poster.jpg`}
              alt="官方 Browser use 演示封面：Antigravity 欢迎页，问候语 Welcome back, Tiger，项目为 Games，模型 Gemini 4 Neon High，权限 Turbo。视频只在官方 X 帖。"
              width={1200}
              height={675}
              caption="官方 Browser use 演示封面（约 18 秒）。视频只在官方 X 帖，点图或右侧链接打开。本页不嵌入播放器。"
              href={browserPost}
              link="Browser use 原帖"
              poster
            />
            <p>怎么触发：</p>
            <ul>
              <li>在远程会话里用自然语言说明要验证、点击或查看的页面，例如「打开预览地址，走一遍结账流程，把控制台报错和截图发回来」。</li>
              <li>也可以显式用 <Out href={browserCommandUrl}><code>/browser</code></Out>。官方总览里写：<code>/browser</code> 把界面测试、截图和网页检查交给浏览器子 Agent，可用内置浏览器或 Chrome。</li>
              <li>看实时画面：在 App 或桌面网页右侧的 <strong>Overview</strong> 面板里打开浏览器相关标签；官方演示里，右侧就是 <strong>Browser</strong> 标签，带 <strong>Stop</strong> / <strong>Stop all agents</strong>。</li>
            </ul>
            <p>官方 12/5 的 <Out href={browserPost}>Browser use 演示</Out>（约 18 秒）里实际出现的是：</p>
            <ul>
              <li>项目名：<code>Games / LAX to New York Flights</code></li>
              <li>提示词：<code>Using the browser, find me flights from LAX to New York https://bandarra.me/apps/flyby/</code></li>
              <li>模型选择器显示 <strong>Gemini 4 Neon High</strong>，权限为 <strong>Turbo</strong></li>
              <li>右侧内置浏览器打开了航班结果页，Agent 在查看顶部搜索栏的 DOM，并点击摘要条</li>
              <li>左侧对话显示已启动名为 Flight Search Browser 的子 Agent</li>
            </ul>
            <Shot
              src={`${img}/browser-flyby.jpg`}
              alt="官方 Browser use 演示截帧：项目 Games / LAX to New York Flights，提示词要求用浏览器查找 LAX 到纽约的航班，模型 Gemini 4 Neon High，权限 Turbo，右侧 Browser 标签打开航班结果页。"
              width={1280}
              height={720}
              caption="官方演示截帧：云端浏览器打开航班结果页。项目、提示词、Gemini 4 Neon High 和 Turbo 都出现在这条 12/5 的 Browser use 演示里。截帧来自官方 X 视频，不是本站登录复测。"
              href={browserPost}
              link="Browser use 原帖"
            />
            <p>注意官方文档里的一条能力边界，写文章和写提示词时不要跨过去：</p>
            <ul>
              <li><strong>内置浏览器</strong>（App <code>v2.30.0+</code>，个人账号；远程 Agent 用的也是这类内置浏览器）可以打开页面、点击、截图、看控制台和经过处理的失败/近期网络请求。</li>
              <li><strong>完整的性能追踪、Lighthouse 审计、堆快照、网络/CPU 限速、<code>evaluate_script</code></strong>，写在 <strong>Chrome DevTools MCP</strong> 这条路径上（CLI、IDE，以及 App 里的企业账号等）。官方对照表没有把这些能力算进内置浏览器。</li>
            </ul>
            <Note>
              远程 Agent 现在确实能在云里打开和操作网页；但「让远程 Agent 跑 Lighthouse，再循环修 LCP / CLS / INP」这件事，官方<strong>没有</strong>写成 Remote Agents 内置浏览器的能力。同类需求请看后文的 Core Web Vitals 一节，用的是 Chrome DevTools 插件。
            </Note>
          </section>

          <section className={styles.section} id="automations">
            <h2>4. 定时 Automations：电脑关机也能按点跑</h2>
            <p>
              官方现在的名字是 <strong>Automations</strong>，以前叫 Scheduled Tasks。在远程环境里，它可以按计划反复发送提示词，哪怕你的电脑在睡觉或离线。
            </p>
            <Shot
              src={`${img}/automations-poster.jpg`}
              alt="官方 Scheduled Automations 演示封面帧：Antigravity 侧栏有 Automations，当前停在 Cloud Conversations。完整演示在官方 X 帖。"
              width={1200}
              height={675}
              caption="官方 Scheduled Automations 演示封面（约 12 秒）。视频只在官方 X 帖，点图打开。新建和列表界面见下面两张截帧。本页不嵌入播放器。"
              href={automationsPost}
              link="Automations 原帖"
              poster
            />
            <p>怎么打开：</p>
            <ol className={styles.steps}>
              <li>在左侧边栏打开 <strong>Automations</strong>。</li>
              <li>
                用 <strong>+ New</strong> 自己填，或用 <strong>Create with Prompt</strong> / 对话里的 <Out href={automationUrl}><code>/automation</code></Out> 让 Agent 带着你设置。<code>/automation</code> 目前写明只在 <strong>Antigravity App</strong> 里可用。
              </li>
              <li>
                选频次：<strong>Hourly</strong>、<strong>Daily</strong>、<strong>Weekly</strong>，或自定义 cron。Agent 会把时区钉成 <code>CRON_TZ=&lt;IANA 时区&gt;</code>，例如 <code>CRON_TZ=America/Los_Angeles 0 9 * * 1</code>。
              </li>
              <li>新建的 Automations 会先出现在 <strong>Paused</strong>，你检查权限后再打开。打开之后可以用 <strong>Run Now</strong> 立刻跑一次。</li>
              <li>模型档位可选 <strong>Flash Lite</strong>、<strong>Flash</strong>（默认）或 <strong>Pro</strong>。</li>
            </ol>
            <p>官方文档还写了两条使用时容易忽略的规则：</p>
            <ul>
              <li>运行时间是大约值，不是整分整秒。系统会把实际启动时间打散，幅度最多是间隔的 10%，且不超过 15 分钟。</li>
              <li>无人值守的运行会自动拒绝本来需要你点头的操作。所以正式打开之前，最好先做一次测试运行，把用到的权限记进这条 Automation。</li>
            </ul>
            <p>它和 <Out href={scheduleUrl}><code>/schedule</code></Out> 不是同一个东西：</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>对比</th>
                    <th><code>/automation</code>（Automations）</th>
                    <th><code>/schedule</code></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>适合</td>
                    <td>每天报告、夜间巡检、例行维护</td>
                    <td>当前这次对话里的定时器或轮询</td>
                  </tr>
                  <tr>
                    <td>入口</td>
                    <td>App；远程文档也写了可在远程环境里调度</td>
                    <td>App、CLI、IDE</td>
                  </tr>
                  <tr>
                    <td>生命周期</td>
                    <td>关掉之前会一直保留，对话关了也还在</td>
                    <td>只活在当前对话里</td>
                  </tr>
                  <tr>
                    <td>上下文</td>
                    <td>文档写默认每次开一轮新对话</td>
                    <td>唤醒同一条对话，带着完整历史</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Note>
              补充一条，避免把两份官方材料挤成一句：App Changelog <Out href={changelogUrl}>v2.38.0</Out>（2026-12-03）写的是，<strong>电脑上的</strong>定时 Automations 现在可以选 <strong>Same conversation each run</strong> 或 <strong>New conversation each run</strong>。这句话明确写了 “on your computer”。远程 / Cloud 那一侧，官方演示里出现的是 <strong>Standalone</strong>，文档没有同等说明。不要把「同一条对话接着跑」写成远程 Automations 的已证实能力。
            </Note>
            <p>官方 12/5 的 <Out href={automationsPost}>Scheduled Automations 演示</Out>（约 12 秒）里实际出现的是：</p>
            <ul>
              <li>左下角实例切换在 <strong>Cloud Conversations</strong></li>
              <li>新建任务名：<code>Update my dependencies</code></li>
              <li>运行位置选 <strong>Cloud</strong>，模型 <strong>Flash</strong>，另有 <strong>Standalone</strong></li>
              <li>界面提示：<em>Runs even when your computer is off. Schedules only.</em></li>
              <li>触发：每天 9:00 AM，时区 <strong>PST</strong></li>
              <li>指令写到：「Go through my project on GitHub and update my dependencies and then test that nothing broken before commi…」（演示里句子被截断，完整收尾官方没有另行给出）</li>
              <li>点 <strong>Create</strong> 后，列表里出现三条已打开的 Cloud 任务：<code>Project Briefs</code>（每天 8:00 PM）、<code>Flaky Test Patrol</code>（每天 9:00 AM）、刚建的 <code>Update my dependencies</code>（每天 9:00 AM）</li>
              <li>右上角有 <strong>Refresh all credentials</strong> 和 <strong>+ New</strong></li>
            </ul>
            <div className={styles.pair}>
              <Shot
                src={`${img}/automations-create.jpg`}
                alt="官方 Cloud Automation 新建界面：任务名 Update my dependencies，运行位置 Cloud，模型 Flash，Standalone，每天 9:00 AM PST，左下角为 Cloud Conversations。"
                width={1280}
                height={720}
                caption="官方演示截帧：新建 Cloud Automation。运行位置 Cloud，模型 Flash，每天 9:00 AM PST。截帧来自官方 X 视频。"
                href={automationsPost}
                link="Automations 原帖"
              />
              <Shot
                src={`${img}/automations-list.jpg`}
                alt="官方 Automations 列表：Project Briefs、Flaky Test Patrol、Update my dependencies 三条 Cloud 任务已打开，右上角有 Refresh all credentials 和 + New。"
                width={1280}
                height={720}
                caption="官方演示截帧：Create 之后的列表。三条 Cloud 任务已打开，右上角是 Refresh all credentials 和 + New。"
                href={automationsPost}
                link="Automations 原帖"
              />
            </div>
          </section>

          <section className={styles.section} id="swarm">
            <h2>5. /swarm：把可以拆开的活分给一组并行 Agent</h2>
            <p>
              <Out href={swarmDocsUrl}><code>/swarm</code></Out> 把当前对话变成协调者（coordinator）：它给工人起名、把任务切成尽量不互相覆盖的块，让工人在隔离工作区里并行做，再由核对者（verifier）看 diff、跑测试。大家把进展写在一块只追加的共享留言板（message board）上。没事做的成员会休眠，不耗额度；有人 @ 它时再醒来。
            </p>
            <Shot
              src={`${img}/swarm-poster.jpg`}
              alt="官方 /swarm 演示封面帧：项目 Games / Build 2D Racing Game，模型 Gemini 4 Neon High，权限 Turbo。视频只在官方 X 帖。"
              width={1200}
              height={675}
              caption="官方 /swarm 演示封面（约 8 秒）。项目是 Games / Build 2D Racing Game。7 个工人的分工见下一张截帧。点图打开官方 X 帖，本页不嵌入播放器。"
              href={swarmPost}
              link="/swarm 原帖"
              poster
            />
            <p>怎么触发：</p>
            <ol className={styles.steps}>
              <li>在<strong>远程会话</strong>（或本地 App / CLI）的输入框输入 <code>/swarm</code>，按 Tab 插入命令，然后写清任务和验收方式。</li>
              <li>在 App 里，协调者回复末尾会给出 <strong>Open the Swarm UI</strong>。点开后，侧栏可以看到 <strong>Board</strong>（留言板）、<strong>Members</strong>（成员）和 <strong>Graph</strong>（谁 @ 了谁）。</li>
              <li>在 CLI 里，用 <code>/swarm board</code> 或 <code>Alt + S</code> 打开全屏留言板。</li>
              <li>要跟单个工人说话：在 App 的 <strong>Members</strong> 里打开它的对话；在本地 CLI 里可以用 <code>@工人名</code>。注意：远程 CLI 会话目前<strong>还不支持</strong>用 <code>@</code> 给子 Agent 发消息（用 <code>@</code> 引用云环境里的文件是可以的）。</li>
            </ol>
            <p>
              <strong>套餐：</strong>官方文档写明，<code>/swarm</code> 在 App 和 CLI 上对<strong>所有档位</strong>开放（企业账号还要看管理员设置），并且已经写进 <Out href={remoteSwarmAnchor}>Remote Agents</Out>。它仍处于 <strong>preview</strong>。官方反复提醒：每个工人都是独立 Agent，一个 swarm <strong>消耗额度比单次对话快得多</strong>。
            </p>
            <p><code>/swarm</code> 最早是 2026-11-10 随 Gemini 4 Carbon 一起以预览形式推出的；今天这条更新，是明确它可以跑在远程云环境里。</p>
            <p>官方 12/5 的 <Out href={swarmPost}><code>/swarm</code> 演示</Out>（约 8 秒）里实际出现的是：</p>
            <ul>
              <li>项目：<code>Games / Build 2D Racing Game</code>，模型同样是 <strong>Gemini 4 Neon High</strong> + <strong>Turbo</strong></li>
              <li>提示词：<code>/swarm generate me 50 character sheets for different types of cars I can add to this game.</code></li>
              <li>协调者回复：拉起了 <strong>7 个工人</strong> 的 swarm，为这款游戏的 <code>CAR_DEFS</code> 和画布渲染设计、汇总并核对 50 张可用的角色表</li>
              <li>分工：<code>designer-jdm</code>（01–10）、<code>designer-euro-super</code>（11–20）、<code>designer-americas-muscle</code>（21–30）、<code>designer-rally-world</code>（31–40）、<code>designer-wildcards</code>（41–50）、<code>assembler</code>、<code>verifier-sheets</code></li>
              <li>右侧 <strong>Subagents</strong> 列表里能看到这些名字；状态为 Working，并写明等 50 张表汇总并核对后再汇报</li>
            </ul>
            <Shot
              src={`${img}/swarm-7-workers.jpg`}
              alt="官方 /swarm 演示截帧：7 个工人处理 50 张角色表，右侧 Subagents 列出 verifier-sheets、assembler 和各组 designer，模型 Gemini 4 Neon High，权限 Turbo。"
              width={1280}
              height={720}
              caption="官方演示截帧：7 个工人的 swarm。分工和 50 张角色表都出自这条 12/5 演示，不是本站复测。"
              href={swarmPost}
              link="/swarm 原帖"
            />
            <p>官方文档里更贴近网站改版的示例提示词是：按文件或路由拆开工人，并让核对者跑测试，例如给三个 API 路由分别加校验和测试，再由 <code>@verifier</code> 跑 <code>npm test</code>。</p>
          </section>

          <section className={styles.section} id="scenes">
            <h2>6. 三个可直接套用的场景</h2>
            <p>以下步骤按官方文档和官方演示改写成站长场景。效果只写官方已经展示或写明的部分，不编造分数、耗时或「一定能过」。</p>
            <h3>场景 1：用远程浏览器走一遍关键页面</h3>
            <p>适合：发版后想确认首页、定价页、表单在真实页面上站得住，但人不一定在电脑前。</p>
            <ol className={styles.steps}>
              <li>用 Pro 或 Ultra 的个人账号，在 App 里把运行时切到 <strong>Remote</strong>，或打开 <Out href={webAppUrl}>antigravity.google.com</Out>。把网站仓库挂到远程项目（GitHub OAuth）。</li>
              <li>如果远程环境需要安装依赖或启动预览服务，先跑 <code>/env-setup</code>，或在仓库里准备 <code>.agents/environment.json</code> 的 <code>install</code> 和 <code>terminals</code>。不要把密钥写进脚本，改用 <strong>Network secrets</strong> 或环境变量。</li>
              <li>
                发送类似提示词：
                <pre className={styles.code}>{sceneBrowserPrompt}</pre>
              </li>
              <li>在桌面网页的右侧 <strong>Overview</strong> 里看着远程浏览器操作；需要中断时用演示里出现过的 <strong>Stop</strong>。</li>
              <li>在 <strong>Review</strong> 里看 diff，确认后再提交、推送。官方文档写明：已连接 GitHub 的远程项目，可以在 Review 面板里暂存、提交和 push。</li>
            </ol>
            <p>能指望的效果：Agent 在云里自己打开页面、点击流程并带回截图和日志，电脑不必一直开着。不要指望这条路径自动给出 Lighthouse 分数或 Core Web Vitals 的 Good / Poor 判定——官方没有为远程内置浏览器写这些能力。</p>
            <h3>场景 2：用 Cloud Automation 做每天的网站或仓库巡检</h3>
            <p>适合：每天看一次线上是否能打开、构建是否绿、依赖是否过期，而不想自己早上第一件事登录。</p>
            <ol className={styles.steps}>
              <li>切到 <strong>Cloud Conversations</strong>（官方演示左下角的实例切换），打开左侧 <strong>Automations</strong>，点 <strong>+ New</strong> 或 <strong>Create with Prompt</strong>。</li>
              <li>运行位置选 <strong>Cloud</strong>，模型需要省额度时先用默认的 <strong>Flash</strong>，任务更重再改 <strong>Pro</strong>。</li>
              <li>频率选每天，时间写成你所在时区。官方演示用的是 9:00 AM PST；在对话里用 <code>/automation</code> 时，可以明确说「每天早上 9 点，时区 Asia/Shanghai」。记住实际启动可能前后错开，最多不超过 15 分钟。</li>
              <li>
                提示词要自成一体，因为按文档，这类任务默认不会带着上次对话的记忆。例如：
                <pre className={styles.code}>{sceneAutomationPrompt}</pre>
              </li>
              <li>先做一次测试运行，核对权限，再从 <strong>Paused</strong> 打开。之后可以用 <strong>Run Now</strong> 补跑。</li>
              <li>官方演示里还有 <strong>Refresh all credentials</strong>，需要更新 GitHub 等插件授权时再用。</li>
            </ol>
            <p>能指望的效果：电脑关机后，云端仍按日程启动巡检。官方演示给的同类任务包括每天更新依赖并在提交前测试、每天做项目简报、巡查 flaky test。具体能发现多少问题，取决于你把提示词写得多清楚，以及权限是否够用。</p>
            <p>如果只是「当前这次对话里，等 CI 变绿再喊我」，用 <code>/schedule</code>，不要新建一条长期 Automation。官方示例是：</p>
            <pre className={styles.code}>{sceneSchedulePrompt}</pre>
            <h3>场景 3：用 /swarm 并行改多个互相独立的页面</h3>
            <p>适合：一次要改多个互不覆盖的页面、路由或组件，例如给几个落地页同时补元信息、统一页脚，或给几条 API 同时加校验。</p>
            <ol className={styles.steps}>
              <li>先确认改动可以按文件或目录切开。官方的建议是：任务又宽、又分得干净时再用 <code>/swarm</code>；难在根因、而不是面宽时，不该用它硬拆。</li>
              <li>
                在远程项目里发送（按你的仓库改路径）：
                <pre className={styles.code}>{sceneSwarmPrompt}</pre>
              </li>
              <li>打开 Swarm UI，看留言板和成员状态。要改范围或优先级，跟协调者说即可；它会把新指令发到留言板上。</li>
              <li>全部完成后，在 Review 里统一看变更，再决定是否提交。</li>
            </ol>
            <p>能指望的效果：官方演示里，一个 7 人工人的 swarm 被用来并行产出 50 张角色表，并由 verifier 做唯一性和格式核对。文档示例则是按文件拆开实现，再统一跑 <code>npm test</code>。代价也很明确：预览阶段的 swarm 会明显更快地吃掉额度。额度用尽的成员会暂停，不会在额度刷新后自己重启。</p>
          </section>

          <section className={styles.section} id="cwv">
            <h2>7. 同日另一条官方演示：用 Chrome DevTools 循环优化 Core Web Vitals</h2>
            <Note>
              这条不要写进「远程 Agent 新能力」里。它来自 2026-12-05 04:30（北京时间）的官方帖，用的是 Marketplace 里的 <strong>Chrome DevTools</strong> 和 <strong>Modern Web Guidance</strong> 插件。界面是本地工作区，不是 Remote 运行时，也不是云端内置浏览器。
            </Note>
            <Shot
              src={`${img}/cwv-poster.jpg`}
              alt="官方 Core Web Vitals 演示视频封面：一位使用印有 Chrome 标志笔记本电脑的人。封面不是指标表，也不是远程 Agent 界面。"
              width={1200}
              height={675}
              caption="官方 Core Web Vitals 视频封面（约 1 分 53 秒）。封面是人物画面，不是 Lighthouse 报告，也不是远程 Agent 界面。点图打开官方 X 帖。本页不嵌入播放器。"
              href={cwvPost}
              link="CWV 原帖"
              poster
            />
            <p>按 <Out href={buildWithGoogleUrl}>Build with Google</Out> 文档：</p>
            <ul>
              <li><strong>Chrome DevTools</strong> 插件带有 MCP 和技能，能力包括无障碍调试、审计 Core Web Vitals（LCP、CLS、INP）、视觉检查，以及运行时错误或内存泄漏诊断。安装示例：<code>agy plugin install chrome-devtools-plugin</code>。</li>
              <li><strong>Modern Web Guidance</strong> 是一套持续更新的现代 Web 实践技能。文档给的示例提示词是：<em>Audit this project for modern web best practices and modernization opportunities</em>。安装示例：<code>agy plugin install modern-web-guidance-plugin</code>。也可以在 <strong>Customizations &gt; Marketplace</strong>，或 <strong>Settings &gt; Customizations &gt; Build with Google Plugins</strong> 里启用。</li>
            </ul>
            <p>官方约 1 分 53 秒的演示视频里，实际出现的流程是：</p>
            <ol>
              <li>画面先进入 <strong>Customizations / Marketplace</strong>，高亮 <strong>Modern Web Guidance</strong>，光标移向 <strong>Chrome DevTools</strong>。</li>
            </ol>
            <Shot
              src={`${img}/cwv-marketplace.jpg`}
              alt="官方 Core Web Vitals 演示截帧：Customizations 的 Marketplace，高亮 Modern Web Guidance，光标在 Chrome DevTools 上。这是本地插件市场，不是远程 Agent 界面。"
              width={1280}
              height={720}
              caption="官方演示截帧：Marketplace 里高亮 Modern Web Guidance，光标移向 Chrome DevTools。只属于这条 CWV 演示，不是远程 Agent 的云端浏览器。"
              href={cwvPost}
              link="CWV 原帖"
            />
            <ol start={2}>
              <li>项目名是 <code>cozy-nook-bookshop</code>，并出现标题 <em>With Modern Web Guidance</em>。输入框里插入了 <code>modern-web-guidance</code> 技能芯片，工作区显示 <strong>New Worktree</strong>、分支 <strong>main</strong>，权限为 <strong>Turbo</strong>。这是本地工作区界面，不是 Remote 运行时。</li>
              <li>
                提示词原文：
                <pre className={styles.code}>{cwvPrompt}</pre>
              </li>
            </ol>
            <Shot
              src={`${img}/cwv-prompt.jpg`}
              alt="官方 Core Web Vitals 演示截帧：输入框插入 modern-web-guidance 技能，提示词要求对移动端做性能追踪，直到 Core Web Vitals 进入 good threshold，并分析了 chrome-devtools 的工具。"
              width={1280}
              height={720}
              caption="官方演示截帧：提示词和 modern-web-guidance 技能芯片。随后 Agent 读取 chrome-devtools 的 SKILL.md，并调用 list_pages、emulate、performance_start_trace 等工具。"
              href={cwvPost}
              link="CWV 原帖"
            />
            <ol start={4}>
              <li>Agent 读取了 <code>chrome-devtools</code> 的 <code>SKILL.md</code>，并调用了 <code>list_pages</code>、<code>emulate</code>、<code>performance_start_trace</code>、<code>navigate_page</code>、<code>performance_analyze_insight</code>、<code>evaluate_script</code> 等工具；同时检索 Modern Web Guidance 里关于图片优先级、延迟内容、布局偏移、字体回退的指南。界面显示 <em>Worked for 9m</em>。</li>
              <li>测试对象是站点 <strong>The Cozy Nook</strong>。条件写在结果里：模拟移动视口 <strong>390×844</strong>、<strong>3x DPR</strong>、<strong>Fast 3G</strong>、<strong>4x CPU throttling</strong>。</li>
              <li>官方演示给出的对照表（标题为 <em>Mobile Core Web Vitals Comparison (Fast 3G, 4x CPU Slowdown)</em>）是：</li>
            </ol>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>指标</th>
                    <th>Good 阈值</th>
                    <th>优化前</th>
                    <th>优化后</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>LCP</td>
                    <td>≤ 2,500 ms</td>
                    <td>52,392 ms（Poor）</td>
                    <td>2,339 ms（Good）</td>
                    <td>Pass（-95.5%）</td>
                  </tr>
                  <tr>
                    <td>CLS</td>
                    <td>≤ 0.10</td>
                    <td>0.18（Needs Improvement）</td>
                    <td>0.00（Good）</td>
                    <td>Pass（-100%）</td>
                  </tr>
                  <tr>
                    <td>INP</td>
                    <td>≤ 200 ms</td>
                    <td>演示表里优化前为空</td>
                    <td>49 ms（Good）</td>
                    <td>Pass</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>表里还拆了 LCP 的分项：TTFB 前后都是 5 ms；Resource Load Delay 从 17,954 ms 降到 584 ms；Resource Load Duration 从 34,409 ms 降到 1,721 ms。这些数字只属于这条官方演示，不是你站点上的承诺值。</p>
            <Shot
              src={`${img}/cwv-results-table.jpg`}
              alt="官方演示的 Mobile Core Web Vitals Comparison 表：LCP 从 52392 ms 到 2339 ms，CLS 从 0.18 到 0.00，INP 优化后 49 ms。数字只属于示例站点 The Cozy Nook，不是远程 Agent 的功能截图。"
              width={1280}
              height={720}
              caption="官方演示结果表，标题为 Mobile Core Web Vitals Comparison (Fast 3G, 4x CPU Slowdown)。数字只属于示例站点 The Cozy Nook。这张表不是远程 Agent 演示图。"
              href={cwvPost}
              link="CWV 原帖"
            />
            <p>
              演示里写明的改法包括：给首屏图补上真实 <code>src</code> 和 <code>fetchpriority=&quot;high&quot;</code>，把一张 302 KB 的 PNG 压成 46 KB 的 JPEG，给首屏以下的封面图加 <code>loading=&quot;lazy&quot;</code>，去掉 CSS <code>@import</code> 链，子集化图标字体，以及为图片补上宽高以避免 CLS。最后显示 <strong>11 files changed，+37 / -24</strong>。
            </p>
            <div className={styles.pair}>
              <Shot
                src={`${img}/cwv-optimizations.jpg`}
                alt="官方 Core Web Vitals 演示中的改法说明，包含首屏图优先级、图片压缩和去掉 CSS import 链。只属于 The Cozy Nook 示例。"
                width={1280}
                height={720}
                caption="官方演示截帧：改法说明。正文只转述官方已经写明的部分：真实 src、fetchpriority、302 KB PNG 到 46 KB JPEG、lazy、去掉 @import、子集化图标字体、补宽高。"
                href={cwvPost}
                link="CWV 原帖"
              />
              <Shot
                src={`${img}/cwv-guidance-applied.jpg`}
                alt="官方演示末尾：Modern Web Guidance 的改法已经写进补丁，底部显示 11 files changed，+37 / -24。"
                width={1280}
                height={720}
                caption="官方演示截帧：Modern Web Guidance 写明的改法，以及 11 files changed，+37 / -24。仍是本地工作区里的 Chrome DevTools 路径。"
                href={cwvPost}
                link="CWV 原帖"
              />
            </div>
            <p>站长如果要复现这条路径，更稳妥的做法是：在<strong>本地</strong> Antigravity 工作区安装上述两个官方插件，用类似提示词对你的站点（或本地预览）做移动端性能追踪，再人工 Review 补丁。官方视频用的是 performance trace，文档同时提到 Chrome DevTools 路径支持 Lighthouse 审计；演示画面里出现的是 Core Web Vitals 对照表，不是一张 Lighthouse 报告截图。</p>
          </section>

          <section className={styles.section} id="limits">
            <h2>8. 使用时要知道的限制</h2>
            <ul>
              <li>Remote Agents 仍在分批推送。没有入口时，先核对个人账号和 Pro / Ultra，不要假设已经全员开放。</li>
              <li>远程默认是 Turbo 权限，云环境虽然隔离，仍然不要把生产密钥写进仓库或 setup 脚本。</li>
              <li>远程 CLI 目前还缺一批本地能力，包括 <code>--print</code>、<code>/diff</code>、<code>/rewind</code>、<code>/btw</code>、语音，以及用 <code>@</code> 给子 Agent 发消息。只装在本机、没有上传或提交到仓库的 MCP、插件和技能，远程会话也用不了。</li>
              <li>单文件上传不超过 8 MiB，单项目最多 50 个文件、合计 100 MiB，账号总计 2 GiB。个人技能目录上限是 2 MiB、100 个文件。</li>
              <li><code>/swarm</code> 仍是预览，吃额度很快。</li>
              <li>本文没有登录账号复测以上任何一步。</li>
            </ul>
          </section>

          <section className={styles.section} id="faq">
            <h2>9. 常见问题</h2>
            {faqs.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </section>

          <section className={styles.section} id="related">
            <h2>相关阅读</h2>
            <ul>
              <li><Link href={upgradePath}>Antigravity 模型升级清单</Link></li>
              <li><Link href={quotaPath}>Antigravity + Gemini 4 Neon 省额度用法</Link></li>
              <li><Link href="/qwen4-35b-a3b-local-mac-api-guide">Qwen4-35B-A3B 开源上手：Mac 本地和 API</Link></li>
            </ul>
          </section>

          <section className={styles.section} id="sources">
            <h2>参考链接</h2>
            <ul>
              <li><Out href={remoteDocsUrl}>Remote Agents 官方文档</Out></li>
              <li><Out href={featuresUrl}>功能总览：Remote Agents、Automations、斜杠命令</Out></li>
              <li><Out href={slashUrl}>斜杠命令总览</Out></li>
              <li><Out href={swarmDocsUrl}><code>/swarm</code> 文档</Out></li>
              <li><Out href={automationUrl}><code>/automation</code> 文档</Out></li>
              <li><Out href={scheduleUrl}><code>/schedule</code> 文档</Out></li>
              <li><Out href={browserDocsUrl}>Browser use 文档</Out></li>
              <li><Out href={browserCommandUrl}><code>/browser</code> 文档</Out></li>
              <li><Out href={buildWithGoogleUrl}>Build with Google：Chrome DevTools 与 Modern Web Guidance</Out></li>
              <li><Out href={plansUrl}>套餐说明</Out></li>
              <li><Out href={changelogUrl}>Changelog</Out></li>
              <li><Out href={mainPost}>官方帖：远程与本地体验对齐（2026-12-05 09:03 北京时间）</Out></li>
              <li><Out href={browserPost}>官方演示：Browser use</Out></li>
              <li><Out href={automationsPost}>官方演示：Scheduled Automations</Out></li>
              <li><Out href={swarmPost}>官方演示：/swarm</Out></li>
              <li><Out href={cwvPost}>官方帖与视频：Core Web Vitals（2026-12-05 04:30 北京时间）</Out></li>
              <li><Out href={introVideoUrl}>官方 YouTube：Remote Agents 发布介绍（2026-11-06）</Out></li>
              <li><Out href={carbonBlogUrl}>官方博客：Gemini 4 Carbon 与 /swarm（2026-11-10）</Out></li>
            </ul>
          </section>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
