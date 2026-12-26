import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getHomepageStats } from '../lib/published-content';
import { getAllPosts } from '../lib/posts';
import PostCard from '../components/PostCard';
import { defaultOgImage, siteConfig } from '../lib/config';

const homeTitle = '小亦的 AI 学习实验室：AI 工具与学习路线';
const homeDescription = '小亦记录 AI 工具、Vibe Coding、Loop Engineering，以及从认识工具到做出作品的学习路线。';

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: siteConfig.url,
    images: [defaultOgImage],
  },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

const focusAreas = [
  {
    label: 'AI Workflow',
    title: 'AI 工作流与工具实践',
    description: '关注 Cursor、Codex、自动化工具和真实使用场景，把复杂工具拆成普通人能跟上的方法。',
  },
  {
    label: 'Agent Loop',
    title: 'Loop Engineering 与 Agent 协作',
    description: '研究如何让 AI 不只是回答问题，而是参与可验证、可复盘、可持续的任务循环。',
  },
  {
    label: 'Knowledge Lab',
    title: '个人知识库与学习资料',
    description: '把 AI 学习、内容创作、资料整理和个人项目连接起来，形成长期可回看的学习资产。',
  },
];

const featuredEntries = [
  {
    title: 'Loop Engineering 学习指南',
    description: '从 Prompt 到可运行的 Agent 循环，系统理解目标、状态、验证和停止条件。',
    href: '/loop-engineer',
  },
  {
    title: '资料库',
    description: '集中放置 AI 工具、学习路线、实践资料和可复用的内容索引。',
    href: '/resources',
  },
  {
    title: 'Vibe Coding',
    description: '记录用 AI 辅助开发、快速验证想法和搭建可展示作品的实践。',
    href: '/vibe-coding',
  },
];

const heroNotes = [
  {
    label: 'Agent Loop',
    title: 'Loop Engineering',
    description: '把目标、状态、验证和停止条件整理成可运行的闭环。',
    href: '/loop-engineer',
  },
  {
    label: 'Knowledge Base',
    title: '资料库',
    description: '把感兴趣的课题先变成资料包，再慢慢沉淀成文章。',
    href: '/resources',
  },
  {
    label: 'Build Log',
    title: 'Vibe Coding',
    description: '记录 AI 辅助开发中的真实尝试、卡点和复盘。',
    href: '/vibe-coding',
  },
];

const builtProjects = [
  {
    title: 'Try Seedance 2 AI',
    domain: 'tryseedance2ai.com',
    description: '我做的 Seedance 2.0 AI 视频生成网站，支持从文字或图片开始生成视频。',
    href: 'https://tryseedance2ai.com',
    type: 'Live Website',
    action: '访问网站',
    tags: ['AI Video', 'Seedance 2.0', 'Website'],
  },
  {
    title: '情侣超甜头像',
    domain: '微信小程序',
    description: '已经上架的情侣头像小程序，整理适合恋爱氛围、日常表达和社交展示的头像内容。',
    type: 'Mini Program',
    action: '微信内搜索',
    tags: ['情侣头像', '微信小程序', '内容工具'],
  },
  {
    title: '早睡打卡鸭',
    domain: '微信小程序',
    description: '用轻量打卡方式陪伴早睡习惯养成，把每天的小目标变成更容易坚持的记录。',
    type: 'Mini Program',
    action: '微信内搜索',
    tags: ['习惯打卡', '早睡计划', '微信小程序'],
  },
];

export default async function HomePage() {
  const allPosts = await getAllPosts();
  const featuredPost = allPosts[0];
  const recentPosts = allPosts.slice(0, 3);
  const stats = getHomepageStats(allPosts);

  return (
    <div className="space-y-24">
      <section className="overflow-hidden rounded-[1.75rem] border border-[#DCE4DD] bg-[#F8F7F2] p-5 shadow-soft md:p-8 lg:p-10">
        <div className="mb-10 flex flex-col gap-5 rounded-2xl border border-[#E7D8C8] bg-[#FFFDF8]/85 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-5">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#F3A164]/35 bg-[#FFF7EB] shadow-soft">
              <Image
                src="/brand/xiaoyi-avatar-v2.png"
                alt="小亦头像"
                width={320}
                height={320}
                priority
                className="h-full w-full object-cover"
              />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#A65A2A]">Xiaoyi</span>
              <span className="block truncate font-serif text-xl font-black text-[#20242A]">小亦的 AI 学习实验室</span>
            </span>
          </Link>

          <nav aria-label="首页导航" className="flex gap-2 overflow-x-auto md:justify-end">
            {siteConfig.navigation.map((item) => (
              <Link
                key={`hero-${item.name}`}
                href={item.href}
                className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-[#59616B] transition-colors hover:bg-[#F4A261]/12 hover:text-[#A65A2A]"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="space-y-8">
            <div className="max-w-xl text-sm leading-6 text-[#59616B]">
              <span className="font-semibold text-[#20242A]">用真实项目记录 AI 工具、Agent 工作流和知识管理。</span>
              <span className="ml-2 text-[#A65A2A]">持续更新</span>
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-balance font-serif text-4xl font-black leading-tight text-[#20242A] md:text-6xl">
                我是小亦，记录 AI 工具、Agent 工作流和学习路线。
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[#59616B]">
                这里是我的公开学习实验室：不追逐宏大叙事，只记录我如何使用 AI、理解新工具、搭建工作流，并把学习过程变成可复用的经验。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/loop-engineer" className="btn btn-primary px-6 py-3 text-base">
                学习 Loop Engineering
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/roadmap" className="btn btn-secondary px-6 py-3 text-base">
                完整的 AI 学习路线图 →
              </Link>
              <Link href="/resources" className="btn btn-secondary px-6 py-3 text-base">
                查看资料库
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#6E7F91]/15 bg-[#6E7F91]/8 p-4">
                <div className="text-sm text-[#59616B]">已发布内容</div>
                <div className="mt-2 text-3xl font-black text-[#3F566E]">{stats.publishedCount}</div>
              </div>
              <div className="rounded-xl border border-[#7D8F81]/20 bg-[#7D8F81]/10 p-4">
                <div className="text-sm text-[#59616B]">覆盖标签</div>
                <div className="mt-2 text-3xl font-black text-[#20242A]">{stats.tagCount}</div>
              </div>
              <div className="rounded-xl border border-[#C26A4A]/15 bg-[#C26A4A]/8 p-4">
                <div className="text-sm text-[#59616B]">最近更新</div>
                <div className="mt-2 text-lg font-bold text-[#9C563F]">{stats.latestUpdateLabel}</div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-[1.25rem] border border-[#E7D8C8] bg-[#FFFDF8] p-5">
            <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#F4A261]/15" />
            <div className="absolute -bottom-20 left-12 h-52 w-52 rounded-full bg-[#7D8F81]/12" />

            <div className="relative flex h-full min-h-[380px] flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#A65A2A]">
                    Xiaoyi Desk
                  </div>
                  <h2 className="mt-3 max-w-sm font-serif text-3xl font-black leading-tight text-[#20242A]">
                    今天把一个学习课题整理成可以继续推进的材料。
                  </h2>
                </div>
                <div className="hidden h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#F3A164]/35 bg-[#FFF7EB] shadow-soft sm:block">
                  <Image
                    src="/brand/xiaoyi-avatar-v2.png"
                    alt="小亦头像"
                    width={320}
                    height={320}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-8 space-y-3">
                {heroNotes.map((note, index) => (
                  <Link
                    key={note.href}
                    href={note.href}
                    className="group grid grid-cols-[42px_1fr] gap-4 rounded-2xl border border-[#E7D8C8] bg-[#F8F7F2]/88 p-4 shadow-soft transition-colors hover:border-[#F3A164]/55 hover:bg-[#FFF7EB]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#20242A] font-serif text-lg font-black text-[#FFFDF8]">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#A65A2A]">
                        {note.label}
                      </span>
                      <span className="mt-1 block text-lg font-bold text-[#20242A]">{note.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-[#59616B]">{note.description}</span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#7D8F81]/20 bg-[#7D8F81]/10 p-4 text-sm leading-6 text-[#4D6254]">
                这里不是展示“AI 很厉害”，而是记录我怎样把 AI 用进学习、写作、开发和个人知识库。
              </div>
            </div>
          </div>
        </div>
      </section>

      <Link href="/kling-scifi-short-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>上手教程 · Kling 4.5</span>
          <span>GPT 6.3 / 可灵 / Opus 5.6</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">零剪辑基础 2 天拍出 AI 科幻短片：Kling 4.5、GPT 6.3 和 Opus 5.6 六步工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          按 @jiroucaigou 公开的六步整理：定方向、写剧本和时长、用 GPT 6.3 出参考图、写分镜、用可灵 4.5 先出草稿再提高画质，最后用 Opus 5.6 剪辑配乐。案例与画面版权归 @jiroucaigou，本文仅使用静帧。本站没有自己跑过这套流程。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Kling 科幻短片上手教程 →</span>
      </Link>

      <Link href="/minimax-m4" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新快讯 · MiniMax M4</span>
          <span>2.74T / 100 万上下文 / API 上手</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">MiniMax M4 是什么：2.74T 参数、100 万上下文，API 快速上手。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          MiniMax 2026-12-03 发布 MiniMax M4：总参数 2.74 万亿、每 token 激活 660 亿、100 万 token 上下文。按官方博客、API 文档和技术报告整理规格、官方入口、MiniMax M4 API 和价格。截至 2026-12-09 权重和许可证都还没发布。本站没有自己调用过 MiniMax M4。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 MiniMax M4 介绍 →</span>
      </Link>

      <Link href="/nano-banana-3-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>实测教程 · Nano Banana 3</span>
          <span>拆图层 / 透明底 / 游戏素材</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">Nano Banana 3 实测：一句话拆图层、出透明底，做游戏素材。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          Google 2026-12-08 发布 Nano Banana 3。本站 2026-12-09 在 Gemini App 里、不写代码，实测了透明底、拆图层、只改/只抠单个物体。本站在 App 里实测拆图层可用。最高可放大到 8K，8K 放大本站未测。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Nano Banana 3 实测 →</span>
      </Link>

      <Link href="/qwen4-35b-a3b-local-mac-api-guide" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新快讯 · Qwen</span>
          <span>Qwen4-35B-A3B / 本地 / API</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">Qwen4-35B-A3B 开源了：3B 激活、100 万上下文，Mac 能跑，API 也很便宜。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          按官方模型卡和官方 X 帖整理规格与官方榜单，给出 API 和 Mac 本地运行步骤，并整理了 GGUF 仓库、量化体积和 llama.cpp / Ollama / LM Studio 的跑法，附 7 条带作者和链接的实测，以及它在难编程上的短板。本站没有自己复测。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Qwen4-35B-A3B 上手快讯 →</span>
      </Link>

      <Link href="/antigravity-remote-agents-browser-automations-swarm" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新快讯 · Antigravity</span>
          <span>Remote Agents / Automations / /swarm</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">远程 Agent 现在能在云里打开浏览器、定时跑任务、拉起 /swarm。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          按 2026-12-05 的官方帖和文档整理套餐、开启步骤和三个站长场景。同日 Core Web Vitals 演示来自 Chrome DevTools 插件，不能写成远程 Agent 自带功能。本站没有登录复测。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读远程 Agent 更新快讯 →</span>
      </Link>

      <Link href="/notebooklm-api-mcp-codex-antigravity" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新教程 · NotebookLM</span>
          <span>官方 MCP / Codex / Antigravity</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">让 Codex、Antigravity 自动把资料塞进笔记本。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          Google 把 NotebookLM 改名 Gemini Notebook，并开放 API 和官方 MCP。本文实测了 7 个工具。官方 MCP 现在不能向笔记本提问。登录后的步骤按文档转述，未实测的都标了出来。材料核对于 2026-12-01。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 NotebookLM API 和 MCP 教程 →</span>
      </Link>

      <Link href="/antigravity-neon-orchestrator-quota" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新教程 · Antigravity</span>
          <span>Neon High / Hydrogen High / 50 小时清单</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">先把规划交给 Neon，把执行交给 Hydrogen。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          按 2026-11-29 的官方文档和公开帖整理 Orchestrator 搭配，并对照一份自称超过 50 小时的个人清单。数字都是官方或原作者的说法，本站没有复测。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Orchestrator 省额度教程 →</span>
      </Link>

      <Link href="/claude-install-as-app" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新指南 · Claude Install as app</span>
          <span>beta / 6.28899.0 / Mac 与 Windows</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">把网页小工具装成带图标和窗口的桌面应用。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          按官方帮助中心、介绍文和演示视频整理安装、三档权限和卸载。本站这次没有在 Mac 或 Windows 上真机复测。材料核对于 2026-11-25。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Install as app 上手指南 →</span>
      </Link>

      <Link href="/antigravity-model-upgrade-checklist" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新实测教程 · Antigravity</span>
          <span>Hydrogen / 付费 Pro Carbon / 进度清单</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">Hydrogen 全员可用，付费 Pro 在 Antigravity 里解锁 Carbon。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          按 2026-11-24 的官方原帖和文档整理模型档位、额度重置，以及进度清单（Progress checklist）。这次没有登录账号复测，截图都标明出处。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Antigravity 模型升级教程 →</span>
      </Link>

      <Link href="/ui-ux-pro-max-skill-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新实测教程 · UI UX Pro Max</span>
          <span>同一份 brief / 2.15.0</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">同一份 brief，写成两张营销页。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          官方 CLI 2.15.0 的设计系统把深色紫调收成浅底、Calistoga 和橙色黑字按钮。版式没有变。数字核对于 2026-11-16。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 UI UX Pro Max 实测教程 →</span>
      </Link>

      <Link href="/scroll-world-landing-page-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新实测教程 · Scroll-World</span>
          <span>HeyGen Video 1 / 滚动倒放</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">用一条 30 秒镜头，做向下滚就倒放的落地页。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          拆解 Meng To 公开的四步、提示词，以及 ffmpeg 每 4 帧一个关键帧。只引用他已经发出的原文，费用只转述 HeyGen 官方页面。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Scroll-World 实测教程 →</span>
      </Link>

      <Link href="/gemini-4-carbon-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新专题 · Gemini 4 Carbon</span>
          <span>78 个案例 / 7 个分类</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">先看效果图，再分清纯 Carbon 和混用工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          3D 场景、物理仿真、游戏原型和同题对比。3D 和仿真类案例占比较高。每条署名作者并链回原帖；混用案例按步骤写清 Gemini 4 Carbon 和其他工具。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 Gemini 4 Carbon 案例合集 →</span>
      </Link>

      <Link href="/seedream-5-5-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新专题 · Seedream 5.5</span>
          <span>64 个案例 / 8 个分类</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">先看效果图，再分清纯 5.5 和混用工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          多轮编辑、透明素材、人像、海报和模型对比。每条署名作者并链回原帖；混用案例按步骤写清 Seedream 5.5 和其他工具。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 Seedream 5.5 案例合集 →</span>
      </Link>

      <Link href="/gpt-image-2-6-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新专题 · GPT Image 2.6</span>
          <span>64 个案例 / 9 个分类</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">先看效果图，再分清纯 2.6 和混用工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          GIF 动图、表情包、人像、海报和模型对比。每条署名作者并链回原帖；混用案例按步骤写清 GPT Image 2.6 和其他工具。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 GPT Image 2.6 案例合集 →</span>
      </Link>

      <Link href="/fable-5-2-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] shadow-soft md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]">
          <span>新专题 · Claude Fable 5.2</span>
          <span>54 个案例 / 7 个分类</span>
        </div>
        <h2 className="mt-5 font-serif text-2xl font-black leading-relaxed md:text-3xl">先看效果图，再打开那个案例。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">
          官方科研、三维与 Blender、可玩原型、动态设计和落地页。每条署名作者并链回原帖，工具和公开提示词按原帖标注。
        </p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 Claude Fable 5.2 案例合集 →</span>
      </Link>

      <section id="focus-areas" className="grid gap-10 lg:grid-cols-[0.36fr_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4D6254] dark:text-[#C9D7CC]">Focus Areas</div>
          <h2 className="mt-3 font-serif text-3xl font-black leading-tight text-text-main-light dark:text-text-main-dark md:text-4xl">
            我长期关注的三个方向
          </h2>
          <p className="mt-5 leading-8 text-secondary dark:text-muted">
            这些内容面向同样想用 AI 提升学习、创作和开发效率的人。重点不是炫技，而是把真实过程讲清楚。
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {focusAreas.map((area, index) => (
            <article key={area.title} className="relative overflow-hidden rounded-xl border border-subtle/70 bg-card-light p-6 shadow-soft dark:border-white/10 dark:bg-card-dark">
              <span className="absolute right-4 top-2 font-serif text-6xl font-black text-primary/10">
                0{index + 1}
              </span>
              <div className="relative">
                <span className="inline-flex rounded-full bg-[#7D8F81]/12 px-3 py-1 text-xs font-bold text-[#4D6254] dark:bg-white/10 dark:text-[#D7E4DA]">
                  {area.label}
                </span>
                <h3 className="mt-5 text-xl font-bold text-primary">{area.title}</h3>
                <p className="mt-4 leading-7 text-secondary dark:text-muted">{area.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[1.75rem] bg-[#20242A] px-7 py-10 text-[#F8F7F2] shadow-soft md:px-10">
        <div className="mb-8 max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#B9C3AC]">Start Here</div>
          <h2 className="mt-3 font-serif text-3xl font-black leading-tight md:text-4xl">
            可以从这些入口开始了解我在研究什么
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredEntries.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              className="rounded-xl border border-[#F8F7F2]/10 bg-[#F8F7F2]/6 p-5 transition-colors hover:border-[#B9C3AC]/45 hover:bg-[#F8F7F2]/10"
            >
              <h3 className="font-bold text-[#F8F7F2]">{entry.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#D9DED7]">{entry.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-[1.75rem] border border-[#E7D8C8] bg-[#FFFDF8] p-7 shadow-soft md:p-10 lg:grid-cols-[0.38fr_1fr]">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A65A2A]">Built By Xiaoyi</div>
          <h2 className="mt-3 font-serif text-3xl font-black leading-tight text-[#20242A] md:text-4xl">
            我做的作品
          </h2>
          <p className="mt-5 leading-8 text-[#59616B]">
            这里会放我用 AI 辅助开发、部署并持续迭代的真实项目。包括已经上线的网站，也包括已经上架的微信小程序。
          </p>
          <Link href="/vibe-coding" className="mt-6 inline-flex font-semibold text-primary hover:text-primary-hover">
            查看完整作品集 <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {builtProjects.map((project) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-2xl border border-[#E7D8C8] bg-[#F8F7F2] p-6 shadow-soft transition-transform hover:-translate-y-1"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#F4A261]/15" />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-[#7D8F81]/12 px-3 py-1 text-xs font-bold text-[#4D6254]">
                    {project.type}
                  </span>
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#A65A2A] group-hover:underline"
                    >
                      {project.action} →
                    </a>
                  ) : (
                    <span className="text-sm font-semibold text-[#A65A2A]">{project.action}</span>
                  )}
                </div>
                <h3 className="mt-5 font-serif text-2xl font-black leading-tight text-[#20242A]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#6E7F91]">{project.domain}</p>
                <p className="mt-4 leading-7 text-[#59616B]">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[#E7D8C8] bg-[#FFFDF8] px-3 py-1 text-xs font-semibold text-[#59616B]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4D6254] dark:text-[#C9D7CC]">Latest Notes</div>
            <h2 className="mt-3 font-serif text-3xl font-black text-text-main-light dark:text-text-main-dark md:text-4xl">最近更新</h2>
            <p className="mt-3 text-secondary dark:text-muted">我最近公开记录的 AI 学习、工具使用和项目实践。</p>
          </div>
          <Link href="/posts" className="btn btn-secondary">
            查看全部文章
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <PostCard
              key={post.slug}
              slug={post.slug}
              title={post.meta.title}
              date={post.meta.date}
              tags={post.meta.tags}
              excerpt={post.meta.excerpt}
            />
          ))}
        </div>
      </section>

      {featuredPost && (
        <section className="grid gap-8 rounded-[1.75rem] border border-[#DCE4DD] bg-[#ECEFE8] p-7 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9C563F]">Featured Note</div>
            <h2 className="mt-3 font-serif text-3xl font-black leading-tight text-[#20242A] md:text-4xl">
              当前推荐阅读
            </h2>
            <p className="mt-5 leading-8 text-[#59616B]">
              如果你是第一次来到这里，可以先读这篇文章，再继续浏览资料库和专题页面。
            </p>
          </div>

          <Link href={`/posts/${featuredPost.slug}`} className="rounded-xl bg-[#F8F7F2] p-6 shadow-soft transition-transform hover:-translate-y-1">
            <div className="text-sm font-semibold text-[#4D6254]">
              {new Date(featuredPost.meta.date).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <h3 className="mt-4 text-2xl font-bold leading-snug text-[#20242A]">{featuredPost.meta.title}</h3>
            {featuredPost.meta.excerpt && (
              <p className="mt-4 leading-7 text-[#59616B]">{featuredPost.meta.excerpt}</p>
            )}
            <span className="mt-6 inline-flex font-semibold text-primary">
              开始阅读 <span aria-hidden="true">→</span>
            </span>
          </Link>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            name: homeTitle,
            description: homeDescription,
            url: siteConfig.url,
            inLanguage: 'zh-CN',
          },
          {
            '@type': 'Organization',
            name: siteConfig.title,
            url: siteConfig.url,
            logo: `${siteConfig.url}/logo.png`,
            sameAs: siteConfig.author.sameAs,
          },
        ],
      }) }} />
    </div>
  );
}
