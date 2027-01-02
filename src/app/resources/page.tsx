import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import PageTitle from '../../components/PageTitle';
import { defaultOgImage, siteConfig } from '@/lib/config';

const title = 'AI 资料库：案例、教程与手册';
const description = 'AI 资料库把案例合集、实测教程、Grok Bot 手册和 Loop Engineering 指南放在一起，方便按课题接着写成文章。';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteConfig.url}/resources` },
  openGraph: {
    title: `${title} | ${siteConfig.title}`,
    description,
    url: `${siteConfig.url}/resources`,
    images: [defaultOgImage],
  },
  twitter: { card: 'summary_large_image', images: [defaultOgImage.url] },
};

const resourceTypes = [
  {
    title: '课题资料包',
    description: '围绕一个主题收集背景资料、关键链接、工具、案例和术语解释。',
    examples: ['AI Agent 入门', 'Cursor 工作流', '个人网站发布'],
  },
  {
    title: '工具实践卡',
    description: '记录一个工具真实解决了什么问题、怎么用、适合谁、不适合谁。',
    examples: ['视频下载工具', '自动化脚本', 'AI 写作流程'],
  },
  {
    title: '项目复盘',
    description: '把一个小项目的需求、实现、卡点、结果和下一步整理成可复用经验。',
    examples: ['博客优化', 'Vibe Coding 作品', '飞书同步流程'],
  },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-14">
      <section className="rounded-[1.75rem] border border-[#DCE4DD] bg-[#F8F7F2] p-7 shadow-soft md:p-10">
        <div className="max-w-3xl">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#4D6254]">
            Resource Library
          </div>
          <PageTitle className="text-[#20242A]">AI 资料库</PageTitle>
          <p className="mt-5 text-lg leading-8 text-secondary">
            这里会承接我对某个课题产生兴趣后的第一批整理：资料、链接、工具、案例和自己的判断。它不要求一开始完美，但要求可以被继续更新。
          </p>
          <p className="mt-5">
            <Link href="/roadmap" className="font-semibold text-[#20242A] underline decoration-[#20242A]/30 underline-offset-4">
              完整的 AI 学习路线图 →
            </Link>
          </p>
        </div>
      </section>

      <Link href="/kling-scifi-short-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>上手教程 · Kling 4.5</span><span>GPT 6.3 / 可灵 / Opus 5.6</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">零剪辑基础 2 天拍出 AI 科幻短片：Kling 4.5、GPT 6.3 和 Opus 5.6 六步工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">按 @jiroucaigou 公开的六步整理：定方向、写剧本和时长、用 GPT 6.3 出参考图、写分镜、用可灵 4.5 先出草稿再提高画质，最后用 Opus 5.6 剪辑配乐。案例与画面版权归 @jiroucaigou，本文仅使用静帧。本站没有自己跑过这套流程。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Kling 科幻短片上手教程 →</span>
      </Link>

      <Link href="/minimax-m4" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新快讯 · MiniMax M4</span><span>2.74T / 100 万上下文 / API 上手</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">MiniMax M4 是什么：2.74T 参数、100 万上下文，API 快速上手。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">MiniMax 2026-12-03 发布 MiniMax M4：总参数 2.74 万亿、每 token 激活 660 亿、100 万 token 上下文。按官方博客、API 文档和技术报告整理规格、官方入口、MiniMax M4 API 和价格。截至 2026-12-09 权重和许可证都还没发布。本站没有自己调用过 MiniMax M4。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 MiniMax M4 介绍 →</span>
      </Link>

      <Link href="/nano-banana-3-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>实测教程 · Nano Banana 3</span><span>拆图层 / 透明底 / 游戏素材</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">Nano Banana 3 实测：一句话拆图层、出透明底，做游戏素材。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">Google 2026-12-08 发布 Nano Banana 3。本站 2026-12-09 在 Gemini App 里、不写代码，实测了透明底、拆图层、只改/只抠单个物体。本站在 App 里实测拆图层可用。最高可放大到 8K，8K 放大本站未测。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Nano Banana 3 实测 →</span>
      </Link>

      <Link href="/qwen4-35b-a3b-local-mac-api-guide" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新快讯 · Qwen</span><span>Qwen4-35B-A3B / 本地 / API</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">Qwen4-35B-A3B 开源了：3B 激活、100 万上下文，Mac 能跑，API 也很便宜。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">按官方模型卡和官方 X 帖整理规格与官方榜单，给出 API 和 Mac 本地运行步骤，并整理了 GGUF 仓库、量化体积和 llama.cpp / Ollama / LM Studio 的跑法，附 7 条带作者和链接的实测，以及它在难编程上的短板。本站没有自己复测。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Qwen4-35B-A3B 上手快讯 →</span>
      </Link>

      <Link href="/antigravity-remote-agents-browser-automations-swarm" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新快讯 · Antigravity</span><span>Remote Agents / Automations / /swarm</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">远程 Agent 现在能在云里打开浏览器、定时跑任务、拉起 /swarm。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">按 2026-12-05 的官方帖和文档整理套餐、开启步骤和三个站长场景。同日 Core Web Vitals 演示来自 Chrome DevTools 插件，不能写成远程 Agent 自带功能。本站没有登录复测。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读远程 Agent 更新快讯 →</span>
      </Link>

      <Link href="/notebooklm-api-mcp-codex-antigravity" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新教程 · NotebookLM</span><span>官方 MCP / Codex / Antigravity</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">让 Codex、Antigravity 自动把资料塞进笔记本。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">Google 把 NotebookLM 改名 Gemini Notebook，并开放 API 和官方 MCP。本文实测了 7 个工具。官方 MCP 现在不能向笔记本提问。登录后的步骤按文档转述，未实测的都标了出来。材料核对于 2026-12-01。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 NotebookLM API 和 MCP 教程 →</span>
      </Link>

      <Link href="/antigravity-neon-orchestrator-quota" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新教程 · Antigravity</span><span>Neon High / Hydrogen High / 50 小时清单</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">先把规划交给 Neon，把执行交给 Hydrogen。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">按 2026-11-29 的官方文档和公开帖整理 Orchestrator 搭配，并对照一份自称超过 50 小时的个人清单。数字都是官方或原作者的说法，本站没有复测。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Orchestrator 省额度教程 →</span>
      </Link>

      <Link href="/claude-install-as-app" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新指南 · Claude Install as app</span><span>beta / 6.28899.0 / Mac 与 Windows</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">把网页小工具装成带图标和窗口的桌面应用。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">按官方帮助中心、介绍文和演示视频整理安装、三档权限和卸载。本站这次没有在 Mac 或 Windows 上真机复测。材料核对于 2026-11-25。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Install as app 上手指南 →</span>
      </Link>

      <Link href="/antigravity-model-upgrade-checklist" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新实测教程 · Antigravity</span><span>Hydrogen / 付费 Pro Carbon / 进度清单</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">Hydrogen 全员可用，付费 Pro 在 Antigravity 里解锁 Carbon。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">按 2026-11-24 的官方原帖和文档整理模型档位、额度重置，以及进度清单（Progress checklist）。这次没有登录账号复测，截图都标明出处。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Antigravity 模型升级教程 →</span>
      </Link>

      <Link href="/ui-ux-pro-max-skill-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新实测教程 · UI UX Pro Max</span><span>同一份 brief / 2.15.0</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">同一份 brief，写成两张营销页。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">官方 CLI 2.15.0 的设计系统把深色紫调收成浅底、Calistoga 和橙色黑字按钮。版式没有变。数字核对于 2026-11-16。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 UI UX Pro Max 实测教程 →</span>
      </Link>

      <Link href="/scroll-world-landing-page-tutorial" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新实测教程 · Scroll-World</span><span>HeyGen Video 1 / 滚动倒放</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">用一条 30 秒镜头，做向下滚就倒放的落地页。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">拆解 Meng To 公开的四步、提示词，以及 ffmpeg 每 4 帧一个关键帧。只引用他已经发出的原文，费用只转述 HeyGen 官方页面。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 Scroll-World 实测教程 →</span>
      </Link>

      <Link href="/gemini-4-carbon-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新专题 · Gemini 4 Carbon</span><span>78 个案例 / 7 个分类</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">先看效果图，再分清纯 Carbon 和混用工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">3D 场景、物理仿真、游戏原型和同题对比。3D 和仿真类案例占比较高。每条署名作者并链回原帖；混用案例按步骤写清 Gemini 4 Carbon 和其他工具。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 Gemini 4 Carbon 案例合集 →</span>
      </Link>

      <Link href="/seedream-5-5-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新专题 · Seedream 5.5</span><span>64 个案例 / 8 个分类</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">先看效果图，再分清纯 5.5 和混用工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">多轮编辑、透明素材、人像、海报和模型对比。每条署名作者并链回原帖；混用案例按步骤写清 Seedream 5.5 和其他工具。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 Seedream 5.5 案例合集 →</span>
      </Link>

      <Link href="/gpt-image-2-6-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新专题 · GPT Image 2.6</span><span>64 个案例 / 9 个分类</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">先看效果图，再分清纯 2.6 和混用工作流。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">GIF 动图、表情包、人像、海报和模型对比。每条署名作者并链回原帖；混用案例按步骤写清 GPT Image 2.6 和其他工具。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 GPT Image 2.6 案例合集 →</span>
      </Link>

      <Link href="/fable-5-2-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新专题 · Claude Fable 5.2</span><span>54 个案例 / 7 个分类</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">先看效果图，再打开那个案例。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">官方科研、三维与 Blender、可玩原型、动态设计和落地页。每条署名作者并链回原帖，工具和公开提示词按原帖标注。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">打开 Claude Fable 5.2 案例合集 →</span>
      </Link>

      <Link href="/gpt-6-cases" className="group block rounded-[1.75rem] border border-[#4b5546] bg-[#202920] p-7 text-[#f8f6ec] md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#d6b47b]"><span>新专题 · GPT-6 Astra</span><span>20 个案例 / 10 条实践</span></div>
        <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-3xl">从一次演示，到你的下一次实践。</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-[#d4d9cc]">从网页、3D 与视频，到音乐、办公和机器人。按场景阅读案例，展开输入与流程，查看原始来源，把值得借鉴的做法带走。</p>
        <span className="mt-6 inline-block border-b border-[#d6b47b] pb-1 text-base text-[#e9bf78]">阅读 GPT-6 案例集 →</span>
      </Link>

      <section className="grid gap-6 rounded-[1.75rem] border border-primary/20 bg-card-light p-7 shadow-soft dark:bg-card-dark md:grid-cols-[1fr_auto] md:items-center md:p-10">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Featured Guide</div>
          <h2 className="mt-3 font-serif text-3xl font-black text-text-main-light dark:text-text-main-dark">Grok Bot 学习手册</h2>
          <p className="mt-4 max-w-2xl leading-8 text-secondary dark:text-muted">
            从创建 Bot、写清任务开始，跟着真实案例练习内容协作与 AI 编程。17 个章节配有笔记、进度记录和情景测验。
          </p>
        </div>
        <Link href="/grok-bot-guide" className="btn btn-primary">开始学习 →</Link>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {resourceTypes.map((type, index) => (
          <article key={type.title} className="relative overflow-hidden rounded-xl border border-subtle/70 bg-card-light p-6 shadow-soft dark:border-white/10 dark:bg-card-dark">
            <span className="absolute right-4 top-2 font-serif text-6xl font-black text-primary/10">
              0{index + 1}
            </span>
            <div className="relative">
              <h2 className="text-xl font-bold text-primary">{type.title}</h2>
              <p className="mt-4 leading-7 text-secondary dark:text-muted">{type.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {type.examples.map((example) => (
                  <span key={example} className="rounded-full bg-[#7D8F81]/12 px-3 py-1 text-xs font-semibold text-[#4D6254] dark:bg-white/10 dark:text-[#D7E4DA]">
                    {example}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-[1.75rem] border border-subtle/70 bg-card-light p-7 shadow-soft dark:border-white/10 dark:bg-card-dark md:p-10">
        <h2 className="font-serif text-3xl font-black text-text-main-light dark:text-text-main-dark">这些资料我会持续补全</h2>
        <p className="mt-4 max-w-3xl leading-8 text-secondary dark:text-muted">
          我通常会先写清楚这个课题为什么值得看，补上关键链接，再写下自己的判断，而不是只搬运资料。
        </p>
      </section>

      <section className="rounded-[1.75rem] border border-subtle/70 bg-card-light p-7 shadow-soft dark:border-white/10 dark:bg-card-dark md:p-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2 className="font-serif text-3xl font-black text-text-main-light dark:text-text-main-dark">资料会慢慢整理成文章</h2>
            <p className="mt-4 max-w-3xl leading-8 text-secondary dark:text-muted">
              资料库里的专题、工具笔记和项目复盘，后面会写成博客。想先看已经写完的内容，可以从文章库开始。
            </p>
          </div>
          <Link href="/posts" className="btn btn-primary">
            查看文章库
          </Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: `${siteConfig.url}/resources`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: resourceTypes.map((type, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: type.title,
            description: type.description,
          })),
        },
      }) }} />
    </div>
  );
}
