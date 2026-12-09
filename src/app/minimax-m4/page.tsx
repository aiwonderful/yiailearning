import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './tutorial.module.css';

const pageTitle = 'MiniMax M4 是什么？2.74T 参数、100 万上下文，API 快速上手教程';
const title = 'MiniMax M4 是什么？API 接入教程：2.74T 参数、100 万上下文、价格与官方数据';
const description =
  'MiniMax 2026-12-03 发布 MiniMax M4（minimax-m4）：总参数 2.74 万亿、每 token 激活 660 亿、100 万 token 上下文的原生多模态模型。本文按官方资料整理它是什么、在哪里用（MiniMax API、M Plan、MiniMax Code）、minimax m4 api 的模型名和接入地址、Python/curl 调用示例、思考深度设置、国内外 API 价格和官方榜单。截至 2026-12-09 权重尚未发布。本站没有自己调用测试。';
const pagePath = '/minimax-m4';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/minimax-m4';
const qwenPath = '/qwen4-35b-a3b-local-mac-api-guide';
const notebookPath = '/notebooklm-api-mcp-codex-antigravity';

const blogEn = 'https://www.minimax.io/blog/m4';
const blogCn = 'https://www.minimax.cn/blog/m4';
const releaseNotes = 'https://platform.minimax.io/docs/release-notes/models';
const textGuideIo = 'https://platform.minimax.io/docs/guides/text-generation';
const textGuideCn = 'https://platform.minimax.cn/docs/guides/text-generation';
const modelsIntro = 'https://platform.minimax.io/docs/guides/models-intro';
const openaiApi = 'https://platform.minimax.io/docs/api-reference/text-openai-api';
const anthropicApi = 'https://platform.minimax.io/docs/api-reference/text-anthropic-api';
const pricingIo = 'https://platform.minimax.io/docs/pricing/overview';
const pricingCn = 'https://platform.minimax.cn/docs/pricing/overview';
const preparation = 'https://platform.minimax.io/docs/guides/quickstart-preparation';
const rateLimits = 'https://platform.minimax.io/docs/guides/rate-limits';
const mPlanIntro = 'https://platform.minimax.io/docs/m-plan/intro';
const mPlanFaq = 'https://platform.minimax.io/docs/m-plan/faq';
const codexIo = 'https://platform.minimax.io/docs/m-plan/codex';
const codexCn = 'https://platform.minimax.cn/docs/m-plan/codex';
const githubRepo = 'https://github.com/MiniMax-AI/MiniMax-M4';
const techReport = 'https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf';
const figureUrl = 'https://github.com/MiniMax-AI/MiniMax-M4/blob/main/figures/M4.png';
const minimaxCode = 'https://code.minimax.io/tools/minimax-m4';
const xLaunch = 'https://x.com/MiniMax_AI/status/2128508504067436763';
const xNotice = 'https://x.com/MiniMax_AI/status/2130170589197611136';
const venturebeat = 'https://venturebeat.com/technology/minimax-m4-is-here-a-new-frontier-model-optimized-for-non-nvidia-chips-with-open-weights-to-come';
const technode = 'https://technode.com/2026/12/04/minimax-launches-m4-flagship-model-with-million-token-context-and-domestic-chip-support/';
const stdaily = 'https://www.stdaily.com/web/gdxw/2026-12/04/content_624516.html';
const butisitopen = 'https://butisitopen.com/blog/minimax-m4-weights-license/';

const figureCaption = '图：MiniMax-M4 官方技术报告 Figure 1，来源 GitHub MiniMax-AI/MiniMax-M4。官方数据，本站未复测。';
const figureAlt = 'MiniMax-M4 官方技术报告 Figure 1，左侧为六项核心 agentic 测试，右侧为昇腾 950DT 上的单芯片解码吞吐。官方数据，本站未复测。';

const openaiPython = `# 首次使用前请先安装 OpenAI SDK：\`pip install openai\`
from openai import OpenAI

client = OpenAI(
    base_url="https://api.minimax.io/v1",
    api_key="<MINIMAX_API_KEY>",
)

response = client.chat.completions.create(
    model="MiniMax-M4",
    reasoning_effort="max",
    messages=[
        {"role": "user", "content": "Hi, how are you?"},
    ],
)

print(response.choices[0].message.content)`;

const openaiCurl = `curl https://api.minimax.io/v1/chat/completions \\
  -H "Authorization: Bearer <MINIMAX_API_KEY>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "MiniMax-M4",
    "reasoning_effort": "max",
    "messages": [
      {"role": "user", "content": "Hi, how are you?"}
    ]
  }'`;

const anthropicPython = `# 首次使用前请先安装 Anthropic SDK：\`pip install anthropic\`
import anthropic

client = anthropic.Anthropic(
    base_url="https://api.minimax.io/anthropic",
    api_key="<MINIMAX_API_KEY>",
)

message = client.messages.create(
    model="MiniMax-M4",
    output_config={"effort": "max"},
    max_tokens=4096,
    messages=[
        {"role": "user", "content": "Hi, how are you?"}
    ],
)

for block in message.content:
    if block.type == "thinking":
        print(f"Thinking:\\n{block.thinking}\\n")
    elif block.type == "text":
        print(f"Text:\\n{block.text}\\n")`;

const mediaPython = `response = client.chat.completions.create(
    model="MiniMax-M4",
    reasoning_effort="max",
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "Summarize what is happening here."},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": "https://example.com/image.png",
                        "detail": "default",
                    },
                },
                {
                    "type": "video_url",
                    "video_url": {
                        "url": "mm_file://file_id",
                        "detail": "default",
                    },
                },
            ],
        }
    ],
)`;

const codexToml = `model = "MiniMax-M4"
model_provider = "minimax"
model_context_window = 524288
preferred_auth_method = "apikey"
forced_login_method = "api"

[model_providers.minimax]
name = "MiniMax"
base_url = "https://api.minimax.cn/v1"
experimental_bearer_token = "<MINIMAX_API_KEY>"
wire_api = "responses"`;

const faqs = [
  {
    question: 'MiniMax M4 是什么时候发布的？',
    answer:
      '2026-12-03。依据是 MiniMax API 官方更新日志里的 “Dec. 3, 2026 — MiniMax M4”，以及官方 X 发布帖（北京时间 2026-12-03 23:15）。英文博客页面的结构化数据写了 datePublished: 2026-12-04T12:00Z（北京时间 12 月 4 日 20:00），更像是页面上线时间；发布日仍按 2026-12-03。',
  },
  {
    question: 'MiniMax M4 有多少参数？',
    answer:
      '总参数 2.74 万亿，每个 token 激活 660 亿，上下文 100 万 token。官方博客的英文写法是 2.74 trillion total parameters、66 billion active parameters per token、1-million-token context window。',
  },
  {
    question: 'MiniMax M4 开源了吗？能本地部署吗？',
    answer:
      '官方称为开源权重模型，但截至 2026-12-09 权重和许可证都还没发布。官方博客说，完成内部及第三方安全评测后会继续开放模型权重，「希望未来几周内完成」；GitHub README 写的是 “We will release the weights soon.” 截至这一天，官方 GitHub 仓库有 README、技术报告 PDF 和配图，没有权重文件，许可证名称也未公布。目前没有可下载的权重。',
  },
  {
    question: 'MiniMax M4 API 怎么调用？模型名是什么？',
    answer:
      '模型名是 MiniMax-M4。OpenAI 兼容地址是 https://api.minimax.io/v1（国内 https://api.minimax.cn/v1），Anthropic 兼容地址是 https://api.minimax.io/anthropic（国内 https://api.minimax.cn/anthropic）。官方更推荐 Anthropic 兼容接口。检索词 minimax m4 api 指的就是这套接口。',
  },
  {
    question: 'MiniMax M4 API 多少钱？',
    answer:
      '按量计费，每百万 token：海外输入 $0.80、输出 $3.10、缓存读取 $0.05；国内输入 5 元、输出 20 元、缓存读取 0.3 元。官方限流页写的是 RPM 200、TPM 10,000,000。M Plan 各档月费本页没有逐一核实。',
  },
  {
    question: 'MiniMax M4 能看图片和视频吗？能生成图片或视频吗？',
    answer:
      '能输入文本、图片和视频，音频输入暂不支持。输出是文本，思考内容会单独返回。官方展示的短片、3D 模型和游戏，是它写代码做出来的，不是模型直接输出图片、视频或音频。',
  },
  {
    question: '能关掉思考吗？',
    answer:
      '不能。思考默认开启，不需要另做配置，也不能关掉。发送 thinking 为 disabled，或 effort 为 none，会返回 400：model "MiniMax-M4" requires adaptive thinking。想少想一点，把 effort 调低。可选 low、medium、high、xhigh、max，不填默认 max。思考 token 会计入 max_tokens；设得太小会得到 finish_reason: "length"，content 是空的。',
  },
  {
    question: '在哪里用最稳妥？',
    answer:
      '用官方的 MiniMax API、M Plan 或 MiniMax Code。MiniMax 2026-12-08 在 X 上发公告说，有些第三方平台打着「MiniMax M4」的名义，实际用的是别的模型。',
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
  keywords: ['MiniMax M4', 'minimax-m4', 'MiniMax M4 API', 'minimax m4 api', 'MiniMax', 'API 教程', '大模型'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
    images: [{
      url: `${img}/m4-official-benchmark-og.jpg`,
      width: 1200,
      height: 800,
      alt: figureAlt,
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${img}/m4-official-benchmark-og.jpg`],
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

export default function MiniMaxM4Page() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        材料核对于 2026-12-09（北京时间，UTC+8）。规格、价格、接口和代码示例来自 MiniMax 官方博客（中英文）、MiniMax API 官方文档和官方 GitHub 技术报告；第三方平台提醒来自 MiniMax 官方 X 公告。本站没有自己调用过 MiniMax M4，下面的榜单都是官方数据，代码示例来自官方文档，本站没有运行过。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>模型/工具快讯 · 2026-12-09</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>MINIMAX M4 · API</p>
            <h1>{pageTitle}</h1>
            <p className={styles.intro}>
              搜 minimax-m4 或 minimax m4 api，查的是同一件事：2026-12-03 发布的 MiniMax M4，以及它的 API 怎么接。这篇只整理官方博客、API 文档、GitHub 技术报告和官方 X 公告。本站没有自己调用过 MiniMax M4。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#specs">规格</a>
              <a href="#where">去哪里用</a>
              <a href="#api">API</a>
              <a href="#price">价格</a>
              <Out href={blogCn}>中文官方博客 ↗</Out>
            </nav>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={`${img}/m4-official-benchmark-og.jpg`}
              alt={figureAlt}
              width={1200}
              height={800}
              priority
            />
            <figcaption>
              <span>{figureCaption}</span>
              <Out href={figureUrl}>Figure 1</Out>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 材料核对于 2026-12-09（北京时间，UTC+8）</span>
          <Out href={xLaunch}>官方 X 发布帖</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#glance">开头 一句话</a>
          <a href="#specs">1 官方规格</a>
          <a href="#where">2 去哪里用</a>
          <a href="#api">3 API 上手</a>
          <a href="#codex">4 Codex</a>
          <a href="#price">5 价格</a>
          <a href="#bench">6 官方榜单</a>
          <a href="#showcase">7 能力案例</a>
          <a href="#faq">8 FAQ</a>
          <a href="#related">相关阅读</a>
          <a href="#sources">参考链接</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="glance">
            <h2>开头：一句话看懂</h2>
            <p>
              2026-12-03，MiniMax 发布了新一代旗舰模型 <strong>MiniMax M4</strong>（API 模型名 <code>MiniMax-M4</code>）。检索词 minimax-m4、minimax m4 api 都指向它。
            </p>
            <ul>
              <li><strong>规模</strong>：总参数 2.74 万亿，每个 token 激活 660 亿，100 万 token 上下文。</li>
              <li><strong>多模态是指输入</strong>：从预训练开始就同时学文本、图片和视频。API 支持文本、图片、视频输入，暂不支持音频输入，输出是文本。</li>
              <li>
                <strong>擅长</strong>：官方称在编程、专业知识、芯片设计、金融与商业、电脑操作，以及 3D 建模、游戏、视频制作这类用代码完成的设计任务上，处于国内和开源模型的前沿。短片和游戏是它写代码做出来的。
              </li>
              <li>
                <strong>价格</strong>：海外 API 每百万 token 输入 $0.80、输出 $3.10、缓存读取 $0.05；国内每百万 token 输入 5 元、输出 20 元、缓存读取 0.3 元。
              </li>
              <li>
                <strong>权重</strong>：官方说会在完成内外部安全评测后开放权重，「希望未来几周内完成」。官方称为开源权重模型，但截至 2026-12-09 权重和许可证都还没发布。
              </li>
            </ul>
          </section>

          <section className={styles.section} id="specs">
            <h2>1. 它是什么（官方规格）</h2>
            <p>
              技术报告的原话是：M4 is a native multimodal model jointly trained on text, images, and videos from the outset of pre-training。它是原生多模态 MoE 模型，输出的是文本。
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>项</th>
                    <th>内容</th>
                    <th>出处</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>发布</td>
                    <td>2026-12-03</td>
                    <td><Out href={releaseNotes}>API 更新日志</Out>、<Out href={xLaunch}>官方 X</Out></td>
                  </tr>
                  <tr>
                    <td>类型</td>
                    <td>原生多模态 MoE 模型。预训练起就同时用文本、图片、视频</td>
                    <td><Out href={techReport}>技术报告</Out></td>
                  </tr>
                  <tr>
                    <td>参数</td>
                    <td>总参数 2.74T，每 token 激活 66B</td>
                    <td><Out href={blogEn}>官方博客</Out></td>
                  </tr>
                  <tr>
                    <td>上下文</td>
                    <td>1,000,000 token</td>
                    <td><Out href={textGuideIo}>API 模型表</Out></td>
                  </tr>
                  <tr>
                    <td>输入</td>
                    <td>文本、图片、视频。音频输入暂不支持</td>
                    <td><Out href={openaiApi}>API 文档</Out></td>
                  </tr>
                  <tr>
                    <td>输出</td>
                    <td>文本。思考内容单独返回</td>
                    <td><Out href={openaiApi}>API 文档</Out></td>
                  </tr>
                  <tr>
                    <td>思考</td>
                    <td>默认开启，不能关闭。深度 <code>low</code> / <code>medium</code> / <code>high</code> / <code>xhigh</code> / <code>max</code>，默认 <code>max</code></td>
                    <td><Out href={textGuideIo}>API 文档</Out></td>
                  </tr>
                  <tr>
                    <td>架构</td>
                    <td>68 层，前 4 层是 dense。全部注意力层用 MSA2 稀疏注意力。每 token KV 缓存比上一代少 4 倍。MFlashKV 把大部分 KV 缓存放到 SSD</td>
                    <td><Out href={blogEn}>官方博客</Out>、<Out href={techReport}>技术报告</Out></td>
                  </tr>
                  <tr>
                    <td>芯片适配</td>
                    <td>已在华为昇腾 950DT、平头哥真武 M890 超节点上做推理部署与优化</td>
                    <td><Out href={blogEn}>官方博客</Out></td>
                  </tr>
                  <tr>
                    <td>权重 / 许可证</td>
                    <td>尚未发布 / 未公布。官方称为开源权重模型，但截至 2026-12-09 权重和许可证都还没发布</td>
                    <td><Out href={githubRepo}>GitHub README</Out>、<Out href={blogCn}>官方博客</Out></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              中文博客写的是：「拥有 2.74 万亿参数、单 Token 激活 660 亿参数、支持百万 Token 上下文的原生多模态模型」。英文博客同一句是 “Natively multimodal with 2.74 trillion total parameters, 66 billion active parameters per token, and a 1-million-token context window”。
            </p>
            <p>
              权重还在等安全评测。中文博客：「完成内部及第三方安全评测后，我们将继续开放模型权重。我们希望能在未来几周内完成。」GitHub README：“Release Status — We will release the weights soon.” 官方发布帖里也有一句 “Open weights to follow.” 本站 2026-12-09 核对：这个 GitHub 仓库有 README、<code>docs/MiniMax_M4_Technical_Report.pdf</code> 和 figures，没有权重文件，也没有许可证文件；Hugging Face 官方组织 MiniMaxAI 的模型列表里没有 MiniMax-M4。许可证叫什么，官方未说明。
            </p>
            <p>
              官方博客还写了一条局限：a substantial gap remains compared with the very best overseas models。和闭源前沿模型相比仍有差距，官方自己也这么说。研发中他们发现模型有较强的网络安全能力，公开的通用版本减弱了部分这类能力（attenuated certain cybersecurity capabilities），并会另向合规的安全研究机构提供 Cyber 版本。
            </p>
            <Shot
              src={`${img}/m4-official-benchmark.png`}
              alt={figureAlt}
              width={2389}
              height={1155}
              caption={figureCaption}
              href={figureUrl}
              link="GitHub 上的 Figure 1"
            />
            <p>
              这张图左边是 6 项核心 agentic 测试，右边是昇腾 950DT 上的单芯片解码吞吐。图上的金融项写的是 Finance Agent v2.1，技术报告 Table 2 的文字写的是 Finance Agent v2。第 6 节不单列这一项，避免两个版本号混在一起。图中数字是官方数据，本站未复测。
            </p>
          </section>

          <section className={styles.section} id="where">
            <h2>2. 去哪里用</h2>
            <p>只列 MiniMax 自己的三个入口。2026-12-08 的官方公告见下面的提醒。</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>入口</th>
                    <th>说明</th>
                    <th>出处</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>MiniMax API（开放平台）</td>
                    <td>按量计费，拿 API Key 调用。国内 platform.minimax.cn，海外 platform.minimax.io</td>
                    <td><Out href={blogCn}>官方博客</Out></td>
                  </tr>
                  <tr>
                    <td>M Plan</td>
                    <td>个人订阅，四档：Go、Explore、Build、Scale，四档都包含 M4。订阅 Key 可以接到 Codex</td>
                    <td><Out href={mPlanIntro}>M Plan 介绍</Out></td>
                  </tr>
                  <tr>
                    <td>MiniMax Code</td>
                    <td>MiniMax 官方的 agent 应用，登录后可用 M Plan 权益</td>
                    <td><Out href={mPlanIntro}>M Plan 介绍</Out>、<Out href={minimaxCode}>MiniMax Code 的 M4 页面</Out></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={styles.note}>
              认准官方入口。MiniMax 官方 2026-12-08 13:20（北京时间）在 X 上发了《Important Notice on MiniMax M4》：有些第三方平台打着 “MiniMax M4” 的名义，实际用的是别的模型。公告写的官方渠道只有三个：MiniMax API、M Plan、MiniMax Code。本页因此不列其他平台。
            </p>
            <p>
              本地部署：目前不行。官方说权重稍后开放。截至 2026-12-09，还没有可下载的权重，许可证也还没发布。
            </p>
          </section>

          <section className={styles.section} id="api">
            <h2>3. MiniMax M4 API 快速上手</h2>
            <p>
              下面的地址、模型名和代码都来自 MiniMax API 官方文档（模型调用指南、OpenAI 兼容接口、Anthropic 兼容接口、前置准备）。标了官方示例的代码照文档抄，本站没有运行过。国内用户把地址里的 <code>api.minimax.io</code> 换成 <code>api.minimax.cn</code>。
            </p>

            <h3>第 1 步：拿 Key</h3>
            <p>在 MiniMax 开放平台注册登录。两种 Key 不能混用。</p>
            <ul>
              <li>按量计费：API Keys &gt; Create new secret key。费用从账户余额扣。</li>
              <li>M Plan：Billing &gt; M Plan。用的是订阅额度。</li>
            </ul>
            <p>
              M Plan FAQ 的原话：M Plan API keys are separate from standard pay-as-you-go API Keys and cannot be used interchangeably. Key 放在环境变量里，不要写进代码，也不要提交到仓库。下面示例里的 <code>&lt;MINIMAX_API_KEY&gt;</code> 是占位符。
            </p>

            <h3>第 2 步：选接口地址</h3>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>协议</th>
                    <th>海外</th>
                    <th>国内</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Anthropic 兼容（官方推荐）</td>
                    <td><code>https://api.minimax.io/anthropic</code></td>
                    <td><code>https://api.minimax.cn/anthropic</code></td>
                  </tr>
                  <tr>
                    <td>OpenAI 兼容</td>
                    <td><code>https://api.minimax.io/v1</code></td>
                    <td><code>https://api.minimax.cn/v1</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>官方文档还写了支持 OpenAI Responses 协议。第 4 节 Codex 的手动配置用的就是 <code>wire_api = &quot;responses&quot;</code>，base URL 仍是上面的 <code>/v1</code>。</p>

            <h3>第 3 步：调用</h3>
            <p>官方示例：OpenAI 兼容，Python。</p>
            <pre className={styles.code}>{openaiPython}</pre>
            <p>官方示例：OpenAI 兼容，curl。</p>
            <pre className={styles.code}>{openaiCurl}</pre>
            <p>官方示例：Anthropic 兼容（官方推荐），Python。这里的 SDK 只表示调用协议兼容，本页不展开。</p>
            <pre className={styles.code}>{anthropicPython}</pre>

            <h3>思考深度</h3>
            <p>
              <code>effort</code> 从 <code>low</code> 到 <code>max</code> 共 5 档：<code>low</code>、<code>medium</code>、<code>high</code>、<code>xhigh</code>、<code>max</code>。不填默认 <code>max</code>。越高想得越细，输出 token 越多、越慢。官方文档写：Thinking is on by default and needs no configuration. Thinking cannot be turned off.
            </p>
            <ul>
              <li>字段名：Anthropic 兼容用 <code>output_config.effort</code>，OpenAI 兼容用 <code>reasoning_effort</code>，OpenAI Responses 用 <code>reasoning.effort</code>。</li>
              <li>想关掉会报 400：<code>model &quot;MiniMax-M4&quot; requires adaptive thinking</code>。触发方式包括 <code>thinking: {`{"type": "disabled"}`}</code> 或 <code>effort: &quot;none&quot;</code>。</li>
              <li>思考内容：OpenAI 兼容协议里在 <code>reasoning_content</code>，<code>content</code> 只放最终答案。Anthropic 兼容示例里，思考在 <code>type == &quot;thinking&quot;</code> 的块。</li>
              <li>
                思考 token 算进输出上限。API 文档写：<code>max_tokens</code> 里 Thinking tokens count toward it too, so a value that is too small yields <code>finish_reason: &quot;length&quot;</code> with an empty <code>content</code>。
              </li>
              <li>OpenAPI 规格里的 <code>max_completion_tokens</code>：MiniMax-M4 建议 131072（128K），最大 262144（256K）。上面 Anthropic 示例里的 <code>max_tokens=4096</code> 是文档示例的取值，不是上限。</li>
            </ul>
            <p>
              官方技术报告：在 Code++、OSWorld v2.1、Frontier Finance 三项上，从 <code>low</code> 调到 <code>max</code>，分数分别提高 18.3、10.6、7.4 个百分点，输出 token 约为原来的 1.5、1.9、5.7 倍。这是官方数据，本站未复测。
            </p>

            <h3>传图片 / 视频</h3>
            <p>OpenAI 兼容接口可以在一条消息里放文本、图片和视频。官方示例（接在上面的 OpenAI 客户端之后）：</p>
            <pre className={styles.code}>{mediaPython}</pre>
            <p>同一份文档里的输入限制：</p>
            <ul>
              <li>图片：JPEG、PNG、GIF、WEBP。URL 或 base64，最多 10 MB。</li>
              <li>视频：MP4、AVI、MOV、MKV。URL 或 base64 最多 50 MB。更大的视频先用 Files API 上传，再用 <code>mm_file://{`{file_id}`}</code>，最多 512 MB。时长不超过 30 分钟。</li>
              <li>一次请求（含历史轮次）最多 200 张图片、20 个视频。</li>
              <li>OpenAI 兼容接口里，<code>temperature</code>、<code>top_p</code>、<code>presence_penalty</code> 等部分 OpenAI 参数会被忽略。</li>
            </ul>
          </section>

          <section className={styles.section} id="codex">
            <h2>4. 在 Codex 里用 MiniMax M4</h2>
            <p>
              官方有 Codex 接入指南（海外和国内各一份）。本节目的代码来自那份指南，本站没有配置运行过。官方文档给出两种办法。
            </p>
            <ol>
              <li>
                <strong>配置向导</strong>：运行 <code>npx -y mmx-cli@latest agent setup</code>，选择 Codex。官方建议 Codex CLI 0.146.0 或更新。
              </li>
              <li>
                <strong>手动配置</strong>：编辑 <code>~/.codex/config.toml</code>。
              </li>
            </ol>
            <p>官方示例：Codex 手动配置（国内地址）。</p>
            <pre className={styles.code}>{codexToml}</pre>
            <p>海外把 <code>base_url</code> 换成 <code>https://api.minimax.io/v1</code>。</p>
            <ul>
              <li>官方提醒：不要把 <code>none</code> 加进推理档位。M4 一直思考，选 <code>none</code> 会报 400。</li>
              <li>
                上下文：M4 最多支持 100 万 token。官方建议日常编码把工具里的上下文窗口设成 512K（524,288），也就是上面的 <code>model_context_window = 524288</code>。官方在 M3.1-Flash 上的对比里，512K 的估算费用低约 20%。这是官方对 M3.1-Flash 的估算，不是本站对 M4 的测量。
              </li>
            </ul>
          </section>

          <section className={styles.section} id="price">
            <h2>5. 价格</h2>
            <p>API 按量计费，单位是每百万 token。数字来自海外定价页、国内定价页和官方博客。</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>地区</th>
                    <th>输入</th>
                    <th>输出</th>
                    <th>缓存读取</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>海外</td>
                    <td>$0.80</td>
                    <td>$3.10</td>
                    <td>$0.05</td>
                  </tr>
                  <tr>
                    <td>国内</td>
                    <td>5 元</td>
                    <td>20 元</td>
                    <td>0.3 元</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li>限流：RPM 200，TPM 10,000,000。出处是官方限流页。</li>
              <li>
                官方发布帖的说法：“Frontier Scale, Flash Economics. 100 TPS at $0.8/M input and $3.1/M output.” 帖子里的单价和定价页的 $0.80、$3.10 是同一档价格。
              </li>
              <li>
                M Plan 订阅：官方 MiniMax Code 页面写 “M Plan · M4 Launch Offer From $22/month”。各档具体价格本页没有逐一核实，未核实，以订阅页为准。M Plan FAQ：年付相当于付 10 个月、送 2 个月。
              </li>
              <li>
                MiniMax Code 夜间优惠：官方文档 “Off-Peak Usage: 50% Off”。只在 MiniMax Code 里，每天 23:00 到次日 9:00（UTC+8），结束日期另行公布。
              </li>
              <li>免费额度：官方文档里没看到 MiniMax M4 的免费额度说明。官方未说明。</li>
            </ul>
          </section>

          <section className={styles.section} id="bench">
            <h2>6. 官方榜单怎么读（官方数据）</h2>
            <p>
              下表来自技术报告 Table 2「Benchmark results across five capability domains」和 6.5.2 节。对比的开源权重模型是 Kimi K3.1 Pro、DeepSeek-V4.1-Flash-1017、GLM-5.3；闭源模型是 Claude Fable 5.2、Claude Opus 5.5、GPT-6.2 Sol、Gemini 4 Neon。<strong>这些都是官方数据，本站未复测。</strong>
            </p>
            <Shot
              src={`${img}/m4-official-benchmark.png`}
              alt={figureAlt}
              width={2389}
              height={1155}
              caption={figureCaption}
              href={figureUrl}
              link="GitHub 上的 Figure 1"
            />
            <div className={styles.tableWrap}>
              <table className={styles.benchmark}>
                <thead>
                  <tr>
                    <th>方向</th>
                    <th>测试</th>
                    <th>MiniMax-M4</th>
                    <th>怎么读</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>编码</td>
                    <td>FrontierCode-AA 2.0</td>
                    <td>33.0</td>
                    <td>开源权重里最高（Kimi K3.1 Pro 25.5），但低于闭源（44.4–48.8）</td>
                  </tr>
                  <tr>
                    <td>编码</td>
                    <td>Terminal Bench 4.1</td>
                    <td>56.6</td>
                    <td>低于 Kimi K3.1 Pro 的 68.2</td>
                  </tr>
                  <tr>
                    <td>编码</td>
                    <td>SWE-Marathon v1.2</td>
                    <td>44.0</td>
                    <td>开源权重里最高，明显低于闭源（58.3–73.3）</td>
                  </tr>
                  <tr>
                    <td>编码（第三方竞技场）</td>
                    <td>Code Arena (WebDev Overall)</td>
                    <td>1725.0</td>
                    <td>开源权重里最高（Kimi K3.1 Pro 1682.0）</td>
                  </tr>
                  <tr>
                    <td>研究与系统工程</td>
                    <td>Posttrain Bench v1.2</td>
                    <td>38.2</td>
                    <td>开源权重里最高</td>
                  </tr>
                  <tr>
                    <td>通用 Agent</td>
                    <td>Agent Arena</td>
                    <td>1194.0</td>
                    <td>开源权重里最高</td>
                  </tr>
                  <tr>
                    <td>电脑操作</td>
                    <td>OSWorld v2.1</td>
                    <td>80.0</td>
                    <td>开源权重里最高，比 Claude Opus 5.5 低 1.8 分</td>
                  </tr>
                  <tr>
                    <td>设计（第三方竞技场）</td>
                    <td>DesignArena (HTML)</td>
                    <td>1440.0</td>
                    <td>接近 Claude Opus 5.5（1445.0）、Gemini 4 Neon（1437.0）</td>
                  </tr>
                  <tr>
                    <td>金融</td>
                    <td>Frontier Finance</td>
                    <td>64.1</td>
                    <td>高于 Claude Opus 5.5（57.2）、GPT-6.2 Sol（47.0）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              官方结论原文：“MiniMax-M4 achieves the highest reported score among the compared open-weight models on 27 of the 30 benchmarks”。6.5.2 节还写它在 11 项 agentic coding 对比里，有 10 项领先所比较的开源权重模型。同一份表里也有低于其他开源权重模型的项目，例如 Terminal Bench 4.1：M4 是 56.6，Kimi K3.1 Pro 是 68.2。
            </p>
            <p>
              技术报告把 M4 放进开源权重对比。权重本身截至 2026-12-09 还没发布，见第 1 节。和闭源前沿模型比，差距还在。FrontierCode-AA 2.0 上 M4 是 33.0，闭源在 44.4–48.8；SWE-Marathon v1.2 上 M4 是 44.0，闭源在 58.3–73.3。官方博客自己也说，和海外前沿模型相比仍有明显差距。这张表不是「每一项都领先」。
            </p>
          </section>

          <section className={styles.section} id="showcase">
            <h2>7. 官方展示的能力案例</h2>
            <p>
              下面几条都是官方博客 Showcase 里的说法，本站没有复现。官方把用代码做影像的例子叫 Code to Video：M4 can produce an entire short film in code: building scenes, choreographing camera moves, generating assets and music, and rendering and compositing the final cut。短片是代码渲染出来的，模型本身输出的仍是文本。
            </p>
            <ul>
              <li>从零写浏览器：给 M4 24 小时和一个空目录，它调用 4,000 多次工具，写了 12 万行纯 Rust，做出图形界面桌面浏览器，Acid3 兼容性测试 100/100。</li>
              <li>用代码做视频：一段 64 秒、7 个场景的短纪录片完全用代码制作。</li>
              <li>游戏：在 Unreal Engine 5 里用 C++、Python、Blender 做赛车、FPS、动作游戏。</li>
              <li>3D 建模：按照片、图纸和公开资料建 3D 模型，例如按 NASA 公开资料做的 86 个部件的哈勃望远镜交互模型。</li>
            </ul>
          </section>

          <section className={styles.section} id="faq">
            <h2>8. 常见问题</h2>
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
              <li><Link href={qwenPath}>Qwen4-35B-A3B 开源上手</Link></li>
              <li><Link href={notebookPath}>NotebookLM API 和 MCP 教程</Link></li>
            </ul>
          </section>

          <section className={styles.section} id="sources">
            <h2>参考链接</h2>
            <p>下面 1–21 是 2026-12-09 读过的官方材料。22–25 是第三方报道，只作旁证。</p>
            <h3>官方</h3>
            <ol>
              <li><Out href={blogEn}>MiniMax 官方博客（英文）：MiniMax M4: The Intelligence Frontier Under Compute Constraints</Out></li>
              <li><Out href={blogCn}>MiniMax 官方博客（中文）：MiniMax M4: 算力约束下的智能前沿</Out></li>
              <li><Out href={releaseNotes}>MiniMax API 更新日志（Dec. 3, 2026 — MiniMax M4）</Out></li>
              <li><Out href={textGuideIo}>MiniMax API 模型调用指南（海外）</Out></li>
              <li><Out href={modelsIntro}>MiniMax API 模型总览</Out></li>
              <li><Out href={openaiApi}>OpenAI 兼容接口</Out></li>
              <li><Out href={anthropicApi}>Anthropic 兼容接口</Out></li>
              <li><Out href={pricingIo}>海外定价页</Out></li>
              <li><Out href={pricingCn}>国内开放平台定价页</Out></li>
              <li><Out href={textGuideCn}>国内模型调用指南</Out></li>
              <li><Out href={preparation}>API Key 前置准备</Out></li>
              <li><Out href={rateLimits}>限流</Out></li>
              <li><Out href={mPlanIntro}>M Plan 介绍</Out></li>
              <li><Out href={mPlanFaq}>M Plan FAQ</Out></li>
              <li><Out href={codexIo}>在 Codex 里用 M4（海外接入指南）</Out></li>
              <li><Out href={codexCn}>国内 Codex 接入指南</Out></li>
              <li><Out href={githubRepo}>GitHub 官方仓库 MiniMax-AI/MiniMax-M4</Out></li>
              <li><Out href={techReport}>技术报告 PDF：MiniMax-M4: Scaling Model Intelligence Under Compute Constraints</Out></li>
              <li><Out href={minimaxCode}>MiniMax Code 的 M4 页面</Out></li>
              <li><Out href={xLaunch}>官方 X 发布帖（2026-12-03 23:15 北京时间）</Out></li>
              <li><Out href={xNotice}>官方 X 公告《Important Notice on MiniMax M4》（2026-12-08 13:20 北京时间）</Out></li>
            </ol>
            <h3>第三方报道</h3>
            <ol start={22}>
              <li><Out href={venturebeat}>VentureBeat（2026-12-03）</Out></li>
              <li><Out href={technode}>TechNode（2026-12-04）</Out></li>
              <li><Out href={stdaily}>科技日报（2026-12-04）</Out></li>
              <li><Out href={butisitopen}>butisitopen.com（2026-12-06，称没找到可下载权重和许可证）</Out></li>
            </ol>
          </section>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
