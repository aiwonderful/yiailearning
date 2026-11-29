import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './tutorial.module.css';

const title = 'Antigravity + Gemini 4 Neon 省额度用法：Orchestrator 模型搭配 + 50 小时实战清单';
const description =
  '按 2026-11-29 的官方文档和公开帖整理：在 Orchestrator Settings 里用 Gemini 4 Neon 规划、Gemini 4 Hydrogen 执行，思考档从 Neon High + Hydrogen High 起。对照一份自称超过 50 小时的个人清单，并分开写官方机制和个人偏好。基准分和省额度百分比都是官方博客或原帖作者的数字，本站没有复测。';
const pagePath = '/antigravity-neon-orchestrator-quota';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/antigravity-neon-orchestrator-quota';
const upgradePath = '/antigravity-model-upgrade-checklist';

const productUrl = 'https://antigravity.google/';
const modelsUrl = 'https://antigravity.google/docs/models/';
const settingsUrl = 'https://antigravity.google/docs/settings/';
const featuresUrl = 'https://antigravity.google/docs/features/';
const projectsUrl = 'https://antigravity.google/docs/projects/';
const rulesUrl = 'https://antigravity.google/docs/rules/';
const skillsUrl = 'https://antigravity.google/docs/skills/';
const grillUrl = 'https://antigravity.google/docs/commands/grill-me/';
const effortUrl = 'https://antigravity.google/docs/cli/commands/effort/';
const changelogUrl = 'https://antigravity.google/docs/changelog/';
const neonBlogUrl = 'https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/';
const hydrogenBlogUrl = 'https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/';

const exmPost = 'https://x.com/EXM7777/status/2126706945445048661';
const officialPost = 'https://x.com/antigravity/status/2126722791189660143';
const officialFollowPost = 'https://x.com/antigravity/status/2126722795258200237';
const mohanPost = 'https://x.com/_mohansolo/status/2124917777630961911';
const vishalPost = 'https://x.com/vishalsingh2972/status/2126308088148025672';
const laopaiOpusPost = 'https://x.com/laopai1990/status/2125797846263984492';
const laopaiCachePost = 'https://x.com/laopai1990/status/2126921113540407437';
const marsPost = 'https://x.com/Mars8BitX/status/2126731401374695774';
const quPost = 'https://x.com/quxiaosheng/status/2126936063986077813';
const cardPost = 'https://x.com/MrCard007/status/2126882169708831144';
const miclauPost = 'https://x.com/MiclauMarius/status/2126744669354889509';
const mlcarlPost = 'https://x.com/mlcarldev/status/2123753755279581552';
const upgradePr = 'https://github.com/aiwonderful/yiailearning/pull/15';

const settingsShot = 'mohansolo-orchestrator-settings-neon-high-hydrogen-high.jpg';
const checklistShot = 'exm7777-50h-checklist.jpg';
const officialThumb = 'antigravity-official-orchestrator-video-thumb.jpg';
const officialFrame = 'antigravity-official-orchestrator-settings-frame.jpg';

export const metadata: Metadata = {
  title,
  description,
  keywords: ['Antigravity', 'Gemini 4 Neon', 'Orchestrator', 'Gemini 4 Hydrogen', '额度', 'AGENTS.md'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
    images: [{
      url: `${img}/${settingsShot}`,
      width: 1448,
      height: 562,
      alt: 'Varun Mohan 的 Orchestrator Settings 截图：规划模型 Gemini 4 Neon High，执行模型 Gemini 4 Hydrogen High',
    }],
  },
  twitter: { card: 'summary_large_image', title, description },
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
  href: string;
  link: string;
}) {
  return (
    <figure className={styles.figure}>
      <Image src={src} alt={alt} width={width} height={height} />
      <figcaption>
        <span>{caption}</span>
        <Out href={href}>{link}</Out>
      </figcaption>
    </figure>
  );
}

function CheckItem({ kind, children }: { kind: string; children: ReactNode }) {
  return (
    <li>
      <label>
        <input type="checkbox" />
        <span>
          <span className={styles.tag}>{kind}</span>
          {children}
        </span>
      </label>
    </li>
  );
}

export default function AntigravityNeonOrchestratorQuotaPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        材料核对于 2026-11-29 约 19:13（Asia/Shanghai）。这篇把官方文档、官方账号和公开帖整理成可跟随的步骤，不是本站在 Antigravity 里的复测。文中的基准分、额度和“省了百分之几”都按原作者或官方博客自己的说法转述，并标明出处。X 互动数据是当时的快照，之后会变。没有在官方文档或原帖里核对到的内容，都标成「未核实」。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>动手教程 · 2026-11-29</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>ANTIGRAVITY · GEMINI 4 NEON</p>
            <h1>{title}</h1>
            <p className={styles.intro}>
              Neon 放进模型列表之后，常见反应是好用，但额度掉得快。官方现在允许在 Orchestrator Settings 里自己搭配：规划用 Neon 或 Carbon，执行用更快的 Hydrogen。产品负责人晒出的起点是 Gemini 4 Neon High + Gemini 4 Hydrogen High。下面对照一份自称超过 50 小时的个人清单，分开写哪些能照做、哪些只是个人偏好。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#settings">先把搭配设好</a>
              <a href="#pairing">搭配表</a>
              <a href="#workflow">50 小时清单</a>
              <a href="#ticks">可勾选清单</a>
              <Out href={productUrl}>下载 Antigravity ↗</Out>
            </nav>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={`${img}/${settingsShot}`}
              alt="Varun Mohan（@_mohansolo）2026-11-24 原帖截图：Orchestrator Settings。说明文字是更大的规划模型配更快、更便宜的执行模型，可以用更少 token 换高质量结果。Orchestrator Model 为 Gemini 4 Neon High，Executor Model 为 Gemini 4 Hydrogen High。这是产品负责人的自用搭配，不是基准测试，也不是本站复测。"
              width={1448}
              height={562}
              priority
            />
            <figcaption>
              <span>产品负责人自用搭配：Neon High 规划，Hydrogen High 执行。非本站复测。</span>
              <Out href={mohanPost}>@_mohansolo 原帖</Out>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 材料核对于 2026-11-29（Asia/Shanghai）</span>
          <Out href={modelsUrl}>官方模型文档</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#start">1 这篇解决什么</a>
          <a href="#orchestrator">2 Orchestrator</a>
          <a href="#settings">3 先把搭配设好</a>
          <a href="#pairing">4 推荐搭配表</a>
          <a href="#workflow">5 50 小时清单</a>
          <a href="#finer">6 更细的省法</a>
          <a href="#scenes">7 三个场景</a>
          <a href="#ticks">8 可勾选清单</a>
          <a href="#pitfalls">9 常见坑</a>
          <a href="#faq">10 FAQ</a>
          <a href="#sources">11 来源与未核实</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="start">
            <h2>Neon 为什么会显得很烧额度</h2>
            <p>
              Antigravity 把 Gemini 4 Neon 放进模型列表之后，很多人的第一反应是：这模型是好用，但额度掉得也快。11 月 29 日凌晨（Asia/Shanghai），Google Antigravity 官方账号发了一条设置说明：你可以在 <strong>Settings &gt; Models &gt; Orchestrator Settings</strong> 里自己搭配模型。用 Gemini 4 Neon 或 Carbon 做规划、架构和审查，用更快更便宜的 Gemini 4 Hydrogen 做搜索、改文件、构建和跑测试。产品负责人 Varun Mohan（<Out href={mohanPost}>@_mohansolo</Out>，简介写明在做 Antigravity / Google DeepMind）更早一天就晒出自己的搭配：<strong>Gemini 4 Neon High + Gemini 4 Hydrogen High</strong>。
            </p>
            <p>
              几乎同时，Machina（<Out href={exmPost}>@EXM7777</Out>）发了一份他自称「在 Antigravity 里用 Gemini 4 Neon 超过 50 小时」的清单：八成工作用 Medium，只有做规划时才开 High；主对话上下文控制在 40 万 token 以内；只留一份全局 <code>AGENTS.md</code>；用 git worktree，开一个主对话当分发器；多用子 Agent；关掉 90% 的 Skill。这是他的个人工作流，不是官方文档。
            </p>
            <p>
              下面把官方怎么配、他这份清单哪些能直接照做、哪些和官方或其他实测有出入，一次写清楚。文中的基准分和“省了百分之几”，都是原作者或官方博客自己的数字，本站没有复测。
            </p>
          </section>

          <section className={styles.section} id="orchestrator">
            <h2>先弄清 Orchestrator 是什么</h2>
            <p>
              如果还没跟上 11 月 24 日前后那一轮 Hydrogen、Carbon 和清单功能的更新，先看站内这篇：<Link href={upgradePath}>Antigravity 模型升级与清单功能</Link>（对应仓库 <Out href={upgradePr}>PR #15</Out>，合并后可点）。本文只补怎么搭配、怎么省额度，不再重讲模型谱系。
            </p>
            <p>
              根据官方文档 <Out href={modelsUrl}>Choose a model</Out>，Orchestrator 不是“看一眼你的提示词，然后整段任务丢给某一个模型”的路由器。它是在<strong>同一段对话里</strong>让两个模型来回交接：
            </p>
            <ul>
              <li><strong>规划模型（Orchestrator Model / planner）</strong>：先只读地摸代码、消除歧义、写出可执行计划，并写明什么情况下要重新规划。若你只是提问、做 code review 或解释，规划模型会直接回答，不必交接。</li>
              <li><strong>执行模型（Executor Model）</strong>：按计划搜索、改文件、写代码、跑构建和测试，并对照计划验收。</li>
              <li><strong>遇到摩擦就交回去</strong>：例如某一步验证连续失败两次、接口行为和计划不一致、或计划没拍板的设计选择，执行模型会把控制权交回规划模型，由它看当前状态、改计划，再交回去继续做。</li>
              <li><strong>长任务中途会审查</strong>：任务拉长时，以及你在执行过程中又发了一条消息时，执行模型会向规划模型汇报，规划模型对照计划决定收尾、继续，还是改计划。</li>
            </ul>
            <p>
              这些交接发生在<strong>同一次回复内部</strong>，你不必手动来回切模型。官方的说法是：这样既能保住顶档规划质量，又比“全程只用规划模型”更快、更省 token。
            </p>
            <p>
              两篇官方博客里有两组数字。引用时要写清测评对象，不要写成“Neon + Hydrogen 官方实测省 24%”：
            </p>
            <ul>
              <li>
                <Out href={hydrogenBlogUrl}>Gemini 4 Hydrogen and Orchestrator</Out>（2026-11-12）：当时 Orchestrator 主要讲的是 <strong>Carbon + Hydrogen</strong>。官方称在 Terminal-Bench 4.1 上，Orchestrator 的任务成功率接近 Carbon，同时平均少消耗 <strong>24%</strong> 额度，完成速度快 <strong>19%</strong>。这是官方基准测试声明，不是第三方复现，也不是 Neon 搭配的数据。
              </li>
              <li>
                <Out href={neonBlogUrl}>Gemini 4 Neon in Google Antigravity</Out>（2026-11-18）：官方称 Neon 在 Extra High 思考档时，Artificial Analysis Intelligence Index 为 <strong>61</strong>（总榜第 3）；Artificial Analysis Coding Agent Index <strong>58.6</strong>（总榜第 1）；Zapier AutomationBench <strong>56.3%</strong>（总榜第 1）。另外写道：Neon 在其 “default High thinking level” 下，每项任务成本比 Carbon 低 <strong>32%</strong>。这里的 “default High” 和产品界面里「单独选用模型时默认 Medium」并不完全同一句话。写成“官方博客在对比成本时使用的 High 档”，不要说成“产品默认就是 High”。
              </li>
            </ul>
            <p>谁能用 Orchestrator，以官方文档为准：</p>
            <ul>
              <li><strong>自定义规划/执行模型和思考档位</strong>：Google AI Ultra，以及付费的 Google AI Pro（或符合条件的设备试用）。入口在 App 的 Settings &gt; Models &gt; Orchestrator Settings。也可以把鼠标悬停在模型选择器的 Orchestrator 上，只改当前这一段对话的规划模型。</li>
              <li><strong>Gemini Enterprise / Application Default Credentials</strong>：Orchestrator 固定为 <strong>Gemini 4 Carbon（High）+ Gemini 4 Hydrogen（High）</strong>，不能在设置里改成 Neon 或 Claude。</li>
              <li><strong>Free / Google AI Plus</strong>：官方表格显示没有 Orchestrator，也没有 Neon。Hydrogen 在所有套餐都可用。</li>
              <li>文档写明规划模型可选 Claude Opus 5.5，执行模型可选 Claude Sonnet 5.5。Claude 5.5 在 Pro 上仅限非试用订阅。Antigravity CLI 的 <code>/model</code> 规划条目前只列 Neon / Carbon / Argon，并固定搭配 Hydrogen。Claude 角色和设置面板是 App 在 Pro/Ultra 上的能力。</li>
              <li><strong>到期提醒</strong>：官方模型表注明 Gemini 4 Argon、Gemini 3.8 Flash、GPT-OSS-120b 和 Claude 4.6 将在 <strong>2026-11-30</strong> 移除。不要再把 Argon 写成长期推荐。</li>
            </ul>
            <p><Out href={changelogUrl}>更新日志</Out>里还有三条和设置直接相关：</p>
            <ul>
              <li><strong>v2.34.0</strong>（2026-11-20）：符合条件的付费消费套餐迎来 Gemini 4 Neon 和 Orchestrator（Neon）。</li>
              <li><strong>v2.35.0</strong>（2026-11-23）：Settings &gt; Models 里，默认的 Orchestrator 和 Executor 思考档位，在可用时改为从 <strong>High</strong> 起，而不再是该模型「最高档」。这解释了为什么更早的用户会抱怨执行模型跑在 Extra High 上。</li>
              <li><strong>v2.36.0</strong>（2026-11-27）：修复了“规划和执行选成同一个模型时，会错误地回退到别的默认模型”的问题。现在若你故意两边都选同一个模型，应作为单模型 Agent 运行。</li>
            </ul>
          </section>

          <section className={styles.section} id="settings">
            <h2>动手步骤一：先把 Orchestrator 搭配设好</h2>
            <p>以下步骤来自官方文档和官方/负责人帖，不依赖第三方清单。</p>
            <h3>在 Antigravity App 里（Pro / Ultra）</h3>
            <ol className={styles.steps}>
              <li>
                <strong>1. 打开 Settings。</strong>
                可用 <code>Cmd + ,</code>（macOS），或点左侧栏底部的 Settings。
              </li>
              <li>
                <strong>2. 进入 Models &gt; Orchestrator Settings。</strong>
              </li>
              <li>
                <strong>3. 设置两个角色。</strong>
                界面文案与 @_mohansolo 截图一致：<strong>Orchestrator Model</strong> 是 Plans the work, makes design decisions, and reviews the result. <strong>Executor Model</strong> 是 Carries out the plan: searches, edits, builds, and tests.
              </li>
              <li>
                <strong>4. 先对齐负责人晒出的搭配。</strong>
                作为起点，可以先用 <strong>Gemini 4 Neon High + Gemini 4 Hydrogen High</strong>。
              </li>
              <li>
                <strong>5. 回到对话输入框下方的模型选择器，点 Orchestrator。</strong>
                文档说明：点击后使用你在设置里保存的默认规划模型（例如旁边会显示 <code>Gemini 4 Neon Medium</code> 或 <code>Gemini 4 Neon High</code>）。若只想改这一段对话，把鼠标悬停在 Orchestrator 上，再选规划模型和思考档位。
              </li>
              <li>
                <strong>6. Orchestrator 会保持选中，直到你再换一个模型。</strong>
                这和选其他模型一样。自定义的规划/执行搭配适用于本地对话。
              </li>
            </ol>
            <Shot
              src={`${img}/${settingsShot}`}
              alt="Varun Mohan（@_mohansolo）2026-11-24 原帖截图，放在设置步骤里。标题 Orchestrator Settings，副文案为 A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens. Orchestrator Model 已选 Gemini 4 Neon High，Executor Model 已选 Gemini 4 Hydrogen High。产品负责人自用搭配，不是本站复测。"
              width={1448}
              height={562}
              caption="步骤一就按这张截图对齐：Orchestrator Model 为 Gemini 4 Neon High，Executor Model 为 Gemini 4 Hydrogen High。Varun Mohan（@_mohansolo）2026-11-24 原帖，非本站复测。"
              href={mohanPost}
              link="@_mohansolo 原帖"
            />
            <div className={styles.pair}>
              <Shot
                src={`${img}/${officialThumb}`}
                alt="Google Antigravity（@antigravity）2026-11-29 官方 9 秒演示视频封面。画面是 Settings 的 Models，Orchestrator Settings 中规划模型显示 Gemini 4 Carbon High，执行模型显示 Gemini 4 Hydrogen High。这是封面画面，不是本站复测，也不要把这一帧当成必须改成 Extra High 的证据。"
                width={1200}
                height={675}
                caption="官方 9 秒演示的封面。这一帧设置里是 Carbon High + Hydrogen High。它是封面，不是本文的起点推荐，也不要读成 Extra High。"
                href={officialPost}
                link="@antigravity 原帖"
              />
              <Shot
                src={`${img}/${officialFrame}`}
                alt="从 Google Antigravity 官方演示视频约第 3 秒截出的模型选择器。Orchestrator 一行显示 Gemini 4 Neon Extra High，并标着 New。只说明入口在模型选择器，不要当成官方推荐的默认思考档。产品负责人截图和 v2.35.0 之后的设置默认是 High。"
                width={1920}
                height={1080}
                caption="同一条官方视频约第 3 秒：模型选择器里 Orchestrator 显示 Gemini 4 Neon Extra High。只用来看入口，不要当成推荐默认档。"
                href={officialPost}
                link="@antigravity 原帖"
              />
            </div>
            <p className={styles.note}>
              官方这条视频发布于 2026-11-29 01:00（Asia/Shanghai）。封面这一帧的设置是 Carbon High + Hydrogen High；视频里另有一帧模型选择器显示 Neon Extra High。两帧都不要单独拿来当“官方推荐默认档”。本文的起点仍是负责人截图里的 Neon High + Hydrogen High。原因见下文「常见坑」。
            </p>
            <h3>在 Antigravity CLI 里（Pro / Ultra）</h3>
            <ul>
              <li>交互式：运行 <code>/model</code>，选中 Orchestrator 行，用左右方向键或 Tab 在 Planner 条上选择 <code>Neon</code>、<code>Carbon</code> 或 <code>Argon</code>，回车确认。选择会跨会话保留。</li>
              <li>启动时可以指定模型，例如：</li>
            </ul>
            <pre className={styles.code}>{`agy --model "Orchestrator (Neon)"
agy -p "Add input validation to the signup form and run the tests." --model "Orchestrator (Carbon)"`}</pre>
            <ul>
              <li>用 <code>agy models</code> 查看当前账号能用的标识符。Enterprise 使用 <code>--model gemini-pro-orchestrator</code>。</li>
              <li>
                <strong>重要限制（官方原文）</strong>：CLI 里的 Orchestrator 使用固定推理预算，<code>--effort</code> 和 <code>/effort</code> 对它无效。若在 Orchestrator 下运行 <code>/effort</code>，CLI 会提示例如 <code>{"Effort isn't adjustable for Orchestrator (Carbon)."}</code> 想调思考档位，目前要以 App 的 Orchestrator Settings 为准。见 <Out href={effortUrl}>/effort 文档</Out>。
              </li>
            </ul>
            <p>
              <strong>什么时候不要用 Orchestrator：</strong>官方建议，若每一步都需要单一模型的最深推理（例如从零设计复杂分布式系统、排查微妙的并发竞态、跨多仓库迁移），直接选 Neon、Carbon 或 Argon，不要走编排。若只是升依赖、写样板、给已经定义清楚的函数补单测、改文档或写小脚本，可以直接选 Hydrogen，不必另开规划阶段。
            </p>
          </section>

          <section className={styles.section} id="pairing">
            <h2>推荐搭配表</h2>
            <p>
              下表把官方职责划分、负责人自用搭配，以及两位实践者的习惯放在一起。它是<strong>起点建议</strong>，不是保证省额度的公式。套餐以你账号实际能选的模型为准。
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>场景</th>
                    <th>规划模型</th>
                    <th>执行模型</th>
                    <th>思考档位怎么选</th>
                    <th>依据</th>
                    <th>注意</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>日常功能开发、修 bug、小范围重构（推荐默认）</td>
                    <td>Gemini 4 Neon</td>
                    <td>Gemini 4 Hydrogen</td>
                    <td>先用 Neon High + Hydrogen High（负责人自用，且与 v2.35.0 后的设置默认一致）</td>
                    <td>官方文档把 Orchestrator 作为日常开发推荐默认；@_mohansolo 截图即此搭配；官方职责划分也是 Neon/Carbon 规划审查，Hydrogen 搜索/修改/测试</td>
                    <td>这是「先这样用」的起点，不是唯一正确答案</td>
                  </tr>
                  <tr>
                    <td>想再省一点、任务并不难</td>
                    <td>Gemini 4 Neon</td>
                    <td>Gemini 4 Hydrogen</td>
                    <td>规划保持 High 或降到 Medium；执行降到 Medium / Low；单独干简单活时可直接用 Hydrogen Low，或按 @vishalsingh2972 的经验试试 Neon Low</td>
                    <td>@EXM7777 称 80% 工作用 Medium，只在规划时开 High；@vishalsingh2972 建议不要凡事 Extra High，简单事先 Low/Medium</td>
                    <td>@MrCard007 在 EXM 帖下回复：他这边 Medium 重试太多，日常反而一直开 High。若你也遇到反复返工，先加回 High，再看额度</td>
                  </tr>
                  <tr>
                    <td>架构、并发、跨仓库迁移等重活</td>
                    <td>可改用 Gemini 4 Carbon，或不用 Orchestrator、全程单一顶档模型</td>
                    <td>若仍用 Orchestrator，执行仍可用 Hydrogen</td>
                    <td>High；只有确实卡住再考虑 Extra / <code>xhigh</code></td>
                    <td>官方 When to use Orchestrator 把这类任务归于单一顶档模型</td>
                    <td>Extra 更费 token。@mlcarldev（2026-11-20）称 Extra High「加分不多、烧得更多」，这是个人感受，未核实</td>
                  </tr>
                  <tr>
                    <td>只要改文档、升包、写样板、补清晰单测</td>
                    <td>不用 Orchestrator</td>
                    <td>单独用 Gemini 4 Hydrogen</td>
                    <td>Low 或 Medium</td>
                    <td>官方建议</td>
                    <td>@vishalsingh2972 另有一条个人观察：他觉得 Neon Low 比 Hydrogen Medium 更省额度，所以不要默认“Hydrogen 一定更便宜”。此条为作者声称，未核实</td>
                  </tr>
                  <tr>
                    <td>想让 Claude 规划、Gemini 执行（App，Pro 非试用 / Ultra）</td>
                    <td>Claude Opus 5.5</td>
                    <td>Gemini 4 Hydrogen（或 Claude Sonnet 5.5）</td>
                    <td>按套餐可选档位</td>
                    <td>官方支持的角色列表；@laopai1990（2026-11-26 11:44 Asia/Shanghai）介绍过这一玩法</td>
                    <td>同一作者提醒「额度自己看着办」。Claude 和 Gemini 不共用同一块额度（@vishalsingh2972 也建议必要时用单独的 Claude 额度）。是否更省，本文未核实</td>
                  </tr>
                  <tr>
                    <td>Gemini Enterprise</td>
                    <td>固定 Carbon High</td>
                    <td>固定 Hydrogen High</td>
                    <td>不能自定义</td>
                    <td>官方文档</td>
                    <td>不要在企业账号里找 Neon 规划选项</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              关于思考档位，官方文档的口径是：大多数可调 Gemini 模型提供 Low / <strong>Medium（默认）</strong> / High；Neon 和 Hydrogen 额外提供界面上的 <strong>Extra</strong>（CLI 里是 <code>xhigh</code>，例如 <code>--model gemini-4-neon-xhigh</code> 或 <code>--effort xhigh</code>）。这与 Orchestrator 设置在 v2.35.0 之后「默认从 High 起」是两件事实，不要混成一句。
            </p>
          </section>

          <section className={styles.section} id="workflow">
            <h2>动手步骤二：对照 50 小时清单，搭日常工作流</h2>
            <p>
              以下条目全部来自 <Out href={exmPost}>@EXM7777</Out> 在 2026-11-28 23:57（Asia/Shanghai）发布的长帖及配图。作者自称「在 Antigravity 里用 Gemini 4 Neon 超过 50 小时」。抓取时该帖约 572 赞、884 收藏、2.99 万浏览。它是个人工作流，不是官方手册。每条后面补了官方文档或其他人的对照。
            </p>
            <Shot
              src={`${img}/${checklistShot}`}
              alt="Machina（@EXM7777）原帖配图：流程图 How to master Gemini 4 Neon inside Antigravity。图中包括主对话当路由器、git worktree、子 Agent、跳过 plan mode、通宵交给 Gemini、80% Medium、主对话 40 万 token 以内、关掉 90% Skill、只留全局 AGENTS.md。这些都是作者主张，不是官方文档。"
              width={2400}
              height={3000}
              caption="Machina（@EXM7777）的流程图《How to master Gemini 4 Neon inside Antigravity》。图中 AGENTS.md global only、skip plan mode、trust Gemini overnight、90% disabled 都是作者主张，正文同时给出官方对照。"
              href={exmPost}
              link="@EXM7777 原帖"
            />
            <h3>1）思考档位：80% Medium，规划才 High</h3>
            <p>
              这是他的核心省额度习惯。官方并没有写“80% 必须 Medium”。更稳妥的用法是：Orchestrator 先用 Neon High + Hydrogen High 打底；如果你已经觉得规划够用、执行在返工，再把日常执行降到 Medium，规划保持 High。
            </p>
            <h3>2）把主对话上下文压在 40 万 token 以内</h3>
            <p>
              官方写明 Neon 的上下文窗口最多 <strong>51.2 万</strong> token（512K）。「控制在 40 万以内」是他的使用建议，不是产品硬限制。做法是：主对话只保留目标与分发，把重阅读和写代码交给子 Agent，避免一条线程塞进几十个文件。<Out href={quPost}>@quxiaosheng</Out> 在该帖下留言（个人经验）：压缩时最先丢掉的常常是最早读过、而你正在改的入口文件，所以每轮开头他把要动的几个文件重新贴一次，不指望模型还记得。
            </p>
            <h3>3）只保留一份全局 AGENTS.md，其余交给代码和知识库</h3>
            <p>
              官方 <Out href={rulesUrl}>规则文档</Out>的口径不同，而且更完整：规则是<strong>累加</strong>的，不是互相覆盖。它会同时加载工作区（一直找到仓库根目录）和全局配置。全局文件包括 <code>~/.gemini/AGENTS.md</code>、<code>~/.gemini/GEMINI.md</code> 以及 <code>~/.gemini/config/</code> 下的对应文件；仓库里也可以放 <code>AGENTS.md</code> / <code>GEMINI.md</code> 或 <code>.agents/rules/*.md</code>。<code>AGENTS.md</code> 本身始终生效（<code>always_on</code>）。更细的规范，官方建议做成带 <code>trigger: model_decision</code> 或 <code>glob</code> 的条件规则，避免一上来把全部说明塞进系统提示。
            </p>
            <p>
              因此更准确的写法是：<strong>全局只放跨项目的短约束；仓库里只放构建命令、测试入口、不能踩的红线；能做成按需加载的，就不要写成 always-on。</strong> 不要把 “only use a global AGENTS.md” 理解成官方禁止仓库级规则。@Rachel_hkz、@nicodunlap0 在原帖下也提出了类似担心：项目特有的约束一旦省略，反而容易出事。
            </p>
            <h3>4）用 git worktree，留一个主对话当分发器</h3>
            <p>
              让分发器把每个项目的线程开在自己的 worktree 里。这与官方 <Out href={projectsUrl}>项目文档</Out>一致。新开对话时可选：
            </p>
            <ul>
              <li><strong>Local</strong>：直接改你当前的工作目录，适合快速、交互式修改。</li>
              <li><strong>New worktree</strong>：为这次对话新建 Git worktree，适合复杂任务，避免并行子 Agent 互相改同一批文件。</li>
            </ul>
            <p>
              官方还写：在 Knowledge Work 界面布局（<code>v2.30.0+</code>）里，新对话会直接在项目文件夹中进行，<strong>不一定再显示 worktree 选择器</strong>。若你要用隔离目录，先确认当前是 Software Engineering 布局，或在项目设置里明确选择 Worktree。设置页见 <Out href={settingsUrl}>Settings</Out>。
            </p>
            <h3>5）多用子 Agent，保持主上下文干净</h3>
            <p>
              你负责愿景和最终目标，工人负责调研和写代码。官方把 Orchestrator（同一段对话里规划/执行交接）和子 Agent / Swarm / Boost / Teamwork（多个 Agent 并行或互查）区分开，功能概览见 <Out href={featuresUrl}>Feature overview</Out>。子 Agent 可以在独立 worktree 里跑。EXM 的“主对话当路由器”是在官方能力上的用法，不是官方产品名。
            </p>
            <h3>6）跳过 plan mode，改用 /grill-me 或 Compound Engineering 插件</h3>
            <p>
              <code>/grill-me</code> 是官方命令（文档称 Design Interview）：Agent 先读代码，再一次只问一个问题，并给出推荐答案，直到双方对任务对齐。见 <Out href={grillUrl}>/grill-me</Out>。官方同时写明：若你希望先看到一份可审查的实现计划再改代码，应把命令叠在一起使用：
            </p>
            <pre className={styles.code}>{`/plan /grill-me Add per-user rate limiting to the bookmarks API`}</pre>
            <p>
              所以“完全跳过 plan”是他的偏好，不是官方建议。原帖下 <Out href={miclauPost}>@MiclauMarius</Out> 也明确表示，这一条他不认同。需要里程碑或合并前审查时，保留 <code>/plan</code> 更稳妥。Compound Engineering 插件是否优于 <code>/plan</code>，本文未核实。
            </p>
            <h3>7）新项目先做大量调研，再通宵交给 Gemini</h3>
            <p>
              原帖是：先做大量调研、堆一叠灵感参考，然后再「通宵交给 Gemini」。后半句是原帖里最大的夸张点。原文是 “then trust Gemini overnight, with the right references it can build literally anything”。这不是可复核的测试结果。更稳妥的做法：先把参考和验收标准（尤其是自动测试）准备好，再考虑长时间挂机；挂机前确认 worktree 能跑通测试。<Out href={marsPost}>@Mars8BitX</Out> 在原帖下提醒（个人经验）：新 worktree <strong>不会自动带上 <code>.env</code></strong>，通宵前要先拷进去并跑一遍测试，否则醒来可能是满屏报错。@arifbuildsai 则提醒：通宵可以，但要检查它是不是整晚卡在同一件事上循环。
            </p>
            <h3>8）关掉 90% 的 Skill，并画范围图</h3>
            <p>
              “90%”是他的个人比例，没有列出他保留了哪 2–3 个 Skill（有人在评论里追问，未见他在该线程里给出清单）。官方 <Out href={skillsUrl}>Skill 文档</Out>的机制是渐进披露：每轮只把 Skill 的名称和描述给模型，相关时才读取全文。关掉不用的 Skill、MCP，确实能减少选择噪音，但“必须关到 90%”没有官方依据。范围图（milestone map）是他推荐的项目跟踪方式，官方没有同名功能；你可以让 Agent 维护一份 <code>PROJECT_STATE.md</code> 或里程碑图，效果取决于你是否坚持让它更新。
            </p>
          </section>

          <section className={styles.section} id="finer">
            <h2>动手步骤三：再加几条更细的省额度做法</h2>
            <p>
              这些来自 Vishal Singh（<Out href={vishalPost}>@vishalsingh2972</Out>）在 2026-11-27 21:32（Asia/Shanghai）发的长帖。作者自称在测试如何节省 Antigravity 里的 Gemini 4 Neon 额度。抓取时约 217 赞、324 收藏、1.8 万浏览。同样是个人经验，不是官方保证。他的配图是装饰性霓虹字，不是设置截图，也不是清单正文，这里不把它当成界面说明。
            </p>
            <p>和 Orchestrator / 档位直接相关的几条：</p>
            <ul>
              <li>不要对所有事使用 Neon Extra High，先从 Low/Medium 开始，必要时再提高。</li>
              <li>简单任务用 Hydrogen Low。</li>
              <li>试试 Orchestrator：Neon 规划、Hydrogen 执行。</li>
              <li>不要频繁来回切换思考档位，作者认为这可能影响缓存效率（机制未核实）。</li>
              <li>不要为了用而开一堆 Agent；Swarm 和 Boost 并非总是值得。</li>
              <li>需要时使用单独的 Claude 额度。</li>
              <li>上下文膨胀时用 <code>/compact</code>；换到不相干任务时开新对话（CLI 里 <code>/clear</code>）。</li>
              <li>用 <code>@</code> 引用文件，不要把整文件贴进对话；修一个小问题时不要让 Agent 扫整个代码库。</li>
              <li>打开 <strong>Respect .gitignore</strong>，把无关文件排除在外。</li>
              <li>每次改动后跑针对性测试，而不是整套测试。</li>
              <li>把 <code>AGENTS.md</code> / <code>GEMINI.md</code> 和全局说明写短；用条件规则，而不是一上来加载全部指令；只用到时再加载 Skill；关掉不用的 MCP，并保持 lazy MCP loading。</li>
              <li>用 <code>/learn</code> 把反复出现的纠正沉淀成规则或 Skill。</li>
              <li>在 CLI 用 <code>/context</code>、<code>/usage</code> 和 agy-powerline 跟踪 token、缓存命中和剩余额度。</li>
              <li>他自认为最有用的一招：让 Antigravity <strong>分析你本地以往的 session 日志</strong>，找出 token 浪费点，再据此建议优化规则；应用前先自己审查。</li>
              <li>他的一条具体观察（未核实）：Neon Low 比 Hydrogen Medium 更省额度，不要默认 Hydrogen 一定更便宜。</li>
            </ul>
          </section>

          <section className={styles.section} id="scenes">
            <h2>三个可照着做的场景</h2>
            <h3>场景 A：改一个已有功能</h3>
            <p>
              例如给注册表单加校验并跑测试。在 App 中确认 Orchestrator 为 Neon High + Hydrogen High，新对话尽量选 Local（改动就在当前目录）。提示词写清文件范围和验收命令，例如官方文档用过的类似任务：<code>Add input validation to the signup form and run the tests.</code> 用 <code>@</code> 点名相关文件，不要让它先全库搜索。跑完后看测试结果和 diff，不要只看 Agent 的口头汇报。
            </p>
            <h3>场景 B：需求还不清楚的新功能</h3>
            <p>例如给书签 API 加按用户限流。先跑：</p>
            <pre className={styles.code}>{`/plan /grill-me Add per-user rate limiting to the bookmarks API`}</pre>
            <p>
              把限流对象、存储位置、超限返回值这些决策在改代码前问完，再批准计划。这是官方推荐的组合，也修正了 EXM 清单里“完全跳过 plan”的激进建议。复杂功能仍可用 Orchestrator；规划阶段若要更深，把规划模型保持在 High。
            </p>
            <h3>场景 C：同一仓库里并行做两件互不相干的事</h3>
            <p>
              按官方项目文档：新对话选 <strong>New worktree</strong>，让每个会话使用隔离的 Git worktree。主对话只负责任务目标和回收结果，具体探索和改代码交给子 Agent。开跑前检查：新 worktree 是否缺少 <code>.env</code>、是否能跑通最小测试、依赖是否安装。这不是“挂一夜就能交付”，而是减少文件冲突和主对话膨胀的办法。
            </p>
          </section>

          <section className={styles.section} id="ticks">
            <h2>可勾选清单</h2>
            <p>标「官方」的是文档或官方账号/负责人帖里能对上的；标「实践者」的是个人习惯，请按你的项目取舍。勾选只留在这一次打开的页面里。</p>
            <ul className={styles.checklist}>
              <CheckItem kind="官方">确认套餐：Neon 和可自定义的 Orchestrator 需要付费 Pro（或符合条件的试用）或 Ultra；Free/Plus 没有这两项。</CheckItem>
              <CheckItem kind="官方更新日志">已更新到近期 App 版本；至少了解 v2.35.0 把 Orchestrator 默认思考档从最高档改成了 High。</CheckItem>
              <CheckItem kind="官方">打开 Settings &gt; Models &gt; Orchestrator Settings，规划/执行模型和档位已显式选好，而不是沿用旧默认。</CheckItem>
              <CheckItem kind="负责人自用">日常开发先从 Neon High + Hydrogen High 起步，可再按任务下调。</CheckItem>
              <CheckItem kind="官方 + 实践者">简单维护任务直接用 Hydrogen（或更低档），不要为小事开顶档 Neon / Extra。</CheckItem>
              <CheckItem kind="官方">模型选择器里选中的是 Orchestrator，而不是误以为设置会自动套到所有单模型对话。</CheckItem>
              <CheckItem kind="官方">若用 CLI：知道 <code>/effort</code> 对 Orchestrator 无效。</CheckItem>
              <CheckItem kind="官方机制 + 实践者习惯"><code>AGENTS.md</code> 写得很短；仓库里只留构建/测试/红线；细规则尽量按需加载。</CheckItem>
              <CheckItem kind="实践者">已关掉明显用不到的 Skill 和 MCP。不必追求 “90%” 这个数字。</CheckItem>
              <CheckItem kind="实践者">已打开 Respect .gitignore。这与官方 Settings 中的同名选项一致，菜单文案以你的客户端版本为准。</CheckItem>
              <CheckItem kind="官方 + 实践者提醒">复杂或并行任务使用 New worktree；开跑前补齐 <code>.env</code> 并跑通最小测试。</CheckItem>
              <CheckItem kind="实践者">主对话保持目标与分发，重活交给子 Agent；主线程不要无限涨上下文。官方窗口是 512K，40 万是使用建议。</CheckItem>
              <CheckItem kind="官方">需求不清时用 <code>/grill-me</code>，需要书面计划时叠上 <code>/plan</code>。</CheckItem>
              <CheckItem kind="实践者">用 <code>@</code> 引用文件，改动后跑针对性测试。</CheckItem>
              <CheckItem kind="实践者">在 CLI 用 <code>/usage</code>、<code>/context</code> 看剩余额度和缓存情况。具体显示项以你的客户端为准。</CheckItem>
              <CheckItem kind="对原句的修正">不把“通宵挂机、什么都能做出来”当成可承诺的工作方式。</CheckItem>
            </ul>
          </section>

          <section className={styles.section} id="pitfalls">
            <h2>常见坑</h2>
            <h3>坑 1：以为开了 Orchestrator 就一定更省</h3>
            <p>
              官方基准说的是 Carbon + Hydrogen 的 Orchestrator，在 Terminal-Bench 4.1 上平均少用 24% 额度、快 19%，且是官方自己的测试。它不能直接外推到你的仓库，也不能直接说成 Neon 搭配的数据。
            </p>
            <p>
              另外，Patrick 老派（<Out href={laopaiCachePost}>@laopai1990</Out>）在 2026-11-29 14:08（Asia/Shanghai）发过一条个人实测，抓取时仅约 205 次浏览、0 赞，<strong>证据很弱，务必标明是作者声称、本文未核实</strong>：他写长任务会在 Neon 与 Hydrogen 之间切换 50～110 次；由于他认为 Antigravity 的 Prompt Cache 按模型隔离，频繁切换导致 44%～47% 的输入 token 按无缓存价格计费，而单独使用 Neon XHigh 的缓存命中率能到 90% 以上。他的结论是：本想让便宜模型省钱，钱却花在了重复读取上下文上，甚至可能比单独用 Neon XHigh 更费。若你也遇到 Orchestrator 异常费额度，可用 <code>/usage</code> 对照「同一任务只用 Neon」的消耗，再决定要不要改回单模型。官方文档没有写缓存是否按模型隔离，也没有写单次任务的典型切换次数。
            </p>
            <p>
              更早的 <Out href={mlcarlPost}>@mlcarldev</Out>（2026-11-20 20:22 Asia/Shanghai，也就是 v2.35.0 改默认档位之前）曾批评当时内置 Orchestrator 把 Hydrogen 放在 Extra High 上跑，并且约每 45 万 token 触发压缩。这些数字是作者声称。其中“默认跑最高档”这一现象，和后来官方把默认改成 High 的更新是对得上时间线的，但 45 万这个阈值我们没有在官方文档里看到。
            </p>
            <h3>坑 2：把演示视频里的 Extra High 当成官方推荐默认</h3>
            <p>
              官方 11 月 29 日 01:00（Asia/Shanghai）这条介绍视频里，模型选择器显示的是 <strong>Orchestrator / Gemini 4 Neon Extra High</strong>。同一功能，产品负责人在 11 月 24 日 01:27 的设置截图是 Neon High + Hydrogen High，更新日志也在 11 月 23 日把默认从最高档改为 High。不要用那一帧视频去教“请把规划档开到 Extra High”。上面设置步骤里已经并排放了封面和这一帧，方便对照，而不是把 Extra High 当成起点。
            </p>
            <h3>坑 3：新 worktree 里缺环境文件、缺依赖</h3>
            <p>
              见上文 <Out href={marsPost}>@Mars8BitX</Out> 的提醒。官方文档没有说会自动复制被 gitignore 的文件。
            </p>
            <h3>坑 4：主对话塞满后还继续聊</h3>
            <p>
              Neon 上限是 512K。实践者建议把主对话留在约 40 万以内，并用子 Agent、<code>/compact</code> 或新开对话。上下文被压缩后，正在改的入口文件也可能丢。这是使用经验，不是官方阈值。
            </p>
            <h3>坑 5：规则和 Skill 写得太满</h3>
            <p>
              官方是累加加载。全局一份、仓库一份、再加十几个 always-on Skill，主对话一开始就会很吵。条件规则和按需 Skill 更符合官方设计。
            </p>
            <h3>坑 6：在 Enterprise 或 CLI 里找和 App 完全一样的开关</h3>
            <p>
              Enterprise 不能自定义规划/执行组合。CLI 的 Orchestrator 不能用 <code>/effort</code> 调档，规划条也不包含 Claude。
            </p>
            <h3>坑 7：把 Hydrogen、Carbon 的入门说明在本文再写一遍</h3>
            <p>
              氢模型、Carbon 以及 11 月 24 日清单功能的背景，见 <Link href={upgradePath}>Antigravity 模型升级与清单功能</Link>。那篇路由是 <code>{upgradePath}</code>，对应尚未合并的 PR #15，合并后这条站内链接才能打开。
            </p>
          </section>

          <section className={styles.section} id="faq">
            <h2>FAQ</h2>
            <h3>Free 或 Plus 用户怎么跟做？</h3>
            <p>
              按官方模型表，这两种套餐没有 Neon，也没有 Orchestrator。可以用全套餐都提供的 Hydrogen 做日常修改，并把 <code>AGENTS.md</code>、worktree、子 Agent、<code>/grill-me</code> 这些与模型无关的习惯用起来。不要据此以为免费用户也能选 Neon 规划。
            </p>
            <h3>官方推荐的搭配，到底是 High 还是 Medium，还是 Extra High？</h3>
            <p>
              官方文档没有写死“必须 High”或“必须 Medium”。能对上的事实是：单独选模型时，Medium 是文档写明的默认思考档；Orchestrator 设置在 v2.35.0 之后默认从 High 起；产品负责人晒出的是 Neon High + Hydrogen High；EXM 的习惯是 80% Medium、规划 High；官方演示视频里出现过 Neon Extra High。本文把「Neon High + Hydrogen High」写成可跟随的起点，把 Extra 留给确实卡住的规划，把 Medium/Low 留给简单执行。
            </p>
            <h3>必须关掉 90% 的 Skill 吗？</h3>
            <p>
              不必把 90% 当成指标。官方 Skill 本来就是先露名称和描述、相关再读全文。关掉确定不用的即可。EXM 没有在该帖线程里列出他保留了哪些 Skill。
            </p>
            <h3>只写一份全局 AGENTS.md 可以吗？</h3>
            <p>
              可以当作极简习惯，但官方明确支持并会累加加载仓库级 <code>AGENTS.md</code> / 规则。构建命令、测试怎么跑、部署红线，放在仓库里更安全。
            </p>
            <h3>要不要跳过 /plan，只用 /grill-me？</h3>
            <p>
              <code>/grill-me</code> 适合把没说清的需求问清楚。若你还想在改代码前审一份计划，官方支持 <code>/plan /grill-me ...</code> 一起用。不把“跳过 plan mode”写成必须遵守的步骤。
            </p>
            <h3>通宵挂机靠谱吗？</h3>
            <p>
              EXM 的原话带有明显夸张（“it can build literally anything”）。没有自动测试、没有验收门槛、worktree 里还缺 <code>.env</code> 时，不把通宵挂机写成推荐做法。
            </p>
            <h3>Orchestrator 会不会反而更费额度？</h3>
            <p>
              官方基准给出的是 Carbon + Hydrogen 组合的平均节省。也有实践者（@laopai1990）声称长任务里频繁切换模型会打穿缓存，甚至比单独用 Neon XHigh 更贵。该帖互动很少，机制也未在官方文档中确认。若消耗异常，用同一任务做一次单模型对照。
            </p>
            <h3>CLI 和 App 的设置是不是同一套？</h3>
            <p>
              不完全是。App 可在 Orchestrator Settings 里选规划/执行模型和思考档位，还可把 Claude 放进角色。CLI 在 Pro/Ultra 上只能选 Neon/Carbon/Argon 作为规划模型并搭配 Hydrogen，且不能用 <code>/effort</code> 调节 Orchestrator。
            </p>
            <h3>这些数字是你们测出来的吗？</h3>
            <p>
              不是。24%、19%、32%、50+ 小时、80%、40 万、90% Skill、50～110 次切换、44%～47% 无缓存计费等，都是官方博客或原帖作者自己的数字。本站若后续自己跑对照实验，应另开“实测”段落，不要和转述混在一起。
            </p>
          </section>

          <section className={styles.section} id="close">
            <h2>结语</h2>
            <p>
              若只用一句话记住这篇：在 Antigravity 的 Orchestrator Settings 里，先把规划交给 Gemini 4 Neon、把执行交给 Gemini 4 Hydrogen，思考档位从 Neon High + Hydrogen High 起，再按任务往下减，而不是全程 Neon Extra High。工作流上，把主对话写瘦、规则写短、并行任务丢进 worktree 和子 Agent，需求不清时先 <code>/grill-me</code>（必要时加上 <code>/plan</code>）。@EXM7777 的 50 小时清单适合当对照表，其中“通宵就能做任何事”和“只留全局 AGENTS.md、关掉 90% Skill、完全跳过 plan”这几条，建议当成个人偏好，而不是标准流程。
            </p>
            <p>
              氢模型、Carbon 以及 11 月 24 日清单功能的背景，见 <Link href={upgradePath}>Antigravity 模型升级与清单功能</Link>。
            </p>
          </section>

          <section className={styles.section} id="sources">
            <h2>来源、图片与未能核实的事项</h2>
            <p>时间均为 Asia/Shanghai。互动数是 2026-11-29 约 19:13 抓取时的快照。外链在新标签打开。</p>
            <h3>原帖</h3>
            <ul>
              <li><Out href={exmPost}>Machina（@EXM7777）：50 小时以上清单与配图</Out>。2026-11-28 23:57。抓取时约 572 赞、884 收藏、36 转帖、41 回复、29,903 浏览。作者未在该线程里逐条回答“保留了哪几个 Skill”“如何设置上下文上限”。</li>
              <li><Out href={officialPost}>Google Antigravity（@antigravity）：可自定义 Orchestrator 搭配，附 9 秒演示</Out>。2026-11-29 01:00。抓取时主帖约 4,549 赞、1,616 收藏、312 转帖、272 回复、34.1 万浏览。随后的下载引导：<Out href={officialFollowPost}>官方跟帖</Out>（链到 <Out href={productUrl}>antigravity.google</Out>）。</li>
              <li><Out href={mohanPost}>Varun Mohan（@_mohansolo）：Orchestrator Settings 截图，Neon High + Hydrogen High</Out>。2026-11-24 01:27。抓取时约 5,717 赞、739 收藏、32.2 万浏览。这是产品负责人的自用搭配，不是基准测试。</li>
              <li><Out href={vishalPost}>Vishal Singh（@vishalsingh2972）：节省 Neon 额度的长清单</Out>。2026-11-27 21:32。抓取时约 217 赞、324 收藏、1.8 万浏览。“Neon Low 比 Hydrogen Medium 更省”为作者观察，未核实。</li>
              <li><Out href={laopaiOpusPost}>Patrick 老派（@laopai1990）：Opus 5.5 规划 + Hydrogen 执行</Out>。2026-11-26 11:44。抓取时约 42 赞、8,929 浏览。</li>
              <li><Out href={laopaiCachePost}>Patrick 老派（@laopai1990）：声称长任务切换 50～110 次、44%～47% 输入按无缓存计费</Out>。2026-11-29 14:08。抓取时约 205 浏览、0 赞，证据弱。</li>
            </ul>
            <h3>官方文档与博客</h3>
            <ul>
              <li><Out href={modelsUrl}>Choose a model</Out></li>
              <li><Out href={settingsUrl}>Settings</Out></li>
              <li><Out href={featuresUrl}>Feature overview</Out></li>
              <li><Out href={projectsUrl}>Projects</Out></li>
              <li><Out href={rulesUrl}>Rules</Out></li>
              <li><Out href={skillsUrl}>Agent skills</Out></li>
              <li><Out href={grillUrl}>/grill-me</Out></li>
              <li><Out href={effortUrl}>/effort</Out></li>
              <li><Out href={changelogUrl}>Changelog</Out>（v2.34.0、v2.35.0、v2.36.0）</li>
              <li><Out href={neonBlogUrl}>Gemini 4 Neon 官方博客</Out>（2026-11-18）</li>
              <li><Out href={hydrogenBlogUrl}>Gemini 4 Hydrogen and Orchestrator 官方博客</Out>（2026-11-12）</li>
            </ul>
            <h3>线程里引用过的回复</h3>
            <ul>
              <li><Out href={marsPost}>@Mars8BitX</Out>：新 worktree 不带 <code>.env</code>。</li>
              <li><Out href={quPost}>@quxiaosheng</Out>：压缩可能丢掉正在改的入口文件。</li>
              <li><Out href={cardPost}>@MrCard007</Out>：日常保持 Neon High，因为 Medium 重试太多。</li>
              <li><Out href={miclauPost}>@MiclauMarius</Out>：不认同跳过 plan mode。</li>
              <li><Out href={mlcarlPost}>@mlcarldev</Out>（2026-11-20，v2.35.0 之前）：时间早于可自定义档位的普及和默认从最高档改为 High，不能当成 11 月 29 日之后的现状。</li>
            </ul>
            <h3>图片</h3>
            <ul>
              <li><code>{checklistShot}</code>（2400×3000）：Machina（@EXM7777），<Out href={exmPost}>原帖</Out>。流程图总览。图中主张需与官方对照一起看。</li>
              <li><code>{settingsShot}</code>（1448×562）：Varun Mohan（@_mohansolo），<Out href={mohanPost}>原帖</Out>。放在设置步骤。界面已选 Gemini 4 Neon High 与 Gemini 4 Hydrogen High。</li>
              <li><code>{officialThumb}</code>（1200×675）与 <code>{officialFrame}</code>（1920×1080）：Google Antigravity（@antigravity），<Out href={officialPost}>原帖</Out>。封面，以及约第 3 秒的模型选择器截帧。截帧里的 Extra High 不是推荐默认档。</li>
            </ul>
            <p>配图版权仍归原作者或 Google。本页保留作者账号和原帖链接，不改写截图里的界面文案。</p>
            <h3>这次没有核实的</h3>
            <ul>
              <li>本站未在 Antigravity 里复测任何搭配的实际耗额、缓存命中率或任务成功率。文中步骤是把官方文档和公开帖整理成可跟随的操作，不是实测记录。</li>
              <li>官方 24% 额度 / 19% 速度只针对博客所述 Terminal-Bench 4.1 上的 Carbon + Hydrogen Orchestrator。32% 更低成本是 Neon 博客在 High 档相对 Carbon 的声明。两组数字都未在本文中复现，也不能安到 Neon + Hydrogen 或读者的项目上。</li>
              <li>Neon 的 Artificial Analysis / Zapier 分数是官方博客引用的第三方榜单成绩（Extra High 或榜单设定档），不是本站核对后的榜单截图。</li>
              <li>@EXM7777 的「50 小时以上」「80% Medium」「40 万」「90% Skill」「overnight / build literally anything」均为作者自称。他没有在该帖给出日志、额度截图或保留的 Skill 名单。</li>
              <li>@vishalsingh2972 的「Neon Low 比 Hydrogen Medium 更省额度」、切换档位影响缓存、分析本地 session 日志可给出优化规则，均未核实。</li>
              <li>@laopai1990 的 50～110 次切换、44%～47% 无缓存计费、90% 以上缓存命中，发帖时间很近且互动极少。官方文档未描述该缓存隔离机制。最多作为“有人这样抱怨”的坑，不能写成产品原理。</li>
              <li>@mlcarldev 的「2.5 天烧掉 25% 的 $200 套餐额度」、压缩间隔 45 万 token、当时 Orchestrator“完全不可用”等，发布于默认档位调整之前，不能当作当前结论。</li>
              <li>Compound Engineering 插件、RTK（Rust Token Killer）、agy-powerline、Context Mode 等第三方工具，本文只转述实践者提到它们，没有验证安装方式、效果或安全性。</li>
              <li>官方演示视频中 Orchestrator 显示 Extra High，与 v2.35.0 默认 High 及负责人截图不一致。原因可能是录制时的选择、会话覆盖或素材早于默认调整，本文未向官方确认。</li>
              <li>按 2026-11-29 的官方文档，不能通过 <code>/effort</code> 调整 CLI 里 Orchestrator 的思考档。是否有其他隐藏配置，未核实。</li>
              <li>“Respect .gitignore”“lazy MCP loading”等开关的准确路径，以读者客户端版本为准。文档 Settings 页提到了 Respect .gitignore，但各版本菜单文案可能不同。</li>
              <li>PR #15 在本文撰写时仍未合并，<code>{upgradePath}</code> 在线上不一定已经可访问。</li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
