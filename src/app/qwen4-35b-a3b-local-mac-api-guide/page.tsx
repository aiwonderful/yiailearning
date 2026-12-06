import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './tutorial.module.css';

const pageTitle = 'Qwen4-35B-A3B 开源上手：3B 激活、100 万上下文，Mac 本地和 API 怎么用';
const title = 'Qwen4-35B-A3B 怎么用？Apache 2.0 开源、GGUF 本地部署、Mac 与 API 实操';
const description =
  '阿里 Qwen 团队 2026-12-04 开源 Qwen4-35B-A3B。本文整理官方规格和榜单，给出 API 与 Mac 本地步骤，并增补 GGUF 仓库、量化体积、llama.cpp / Ollama / LM Studio 命令和上下文限制。体积按仓库文件字节核对；本站没有下载复测。';
const pagePath = '/qwen4-35b-a3b-local-mac-api-guide';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/qwen4-35b-a3b-local-mac-api-guide';
const notebookPath = '/notebooklm-api-mcp-codex-antigravity';
const remotePath = '/antigravity-remote-agents-browser-automations-swarm';
const upgradePath = '/antigravity-model-upgrade-checklist';

const modelCardUrl = 'https://huggingface.co/Qwen/Qwen4-35B-A3B';
const hfBlogUrl = 'https://huggingface.co/blog/qwen4';
const qwenCloudUrl = 'https://www.qwencloud.com/models/qwen4-35b-a3b';
const bailianUrl = 'https://www.alibabacloud.com/help/zh/model-studio/qwen4-35b-a3b';
const officialPost = 'https://x.com/Alibaba_Qwen/status/2128672205282435077';
const devsPost = 'https://x.com/QwenDevs/status/2128676358192857276';
const ollamaUrl = 'https://ollama.com/library/qwen4';
const unslothUrl = 'https://unsloth.ai/docs/models/qwen4';
const ggufUrl = 'https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF';
const unslothGgufUrl = 'https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF';
const bartowskiGgufUrl = 'https://huggingface.co/bartowski/Qwen4-35B-A3B-GGUF';
const bartowskiQ4Url = 'https://huggingface.co/bartowski/Qwen4-35B-A3B-GGUF/blob/main/Qwen4-35B-A3B-Q4_K_M.gguf';
const lmstudioGgufUrl = 'https://huggingface.co/lmstudio-community/Qwen4-35B-A3B-GGUF';
const hfLmstudioDocsUrl = 'https://huggingface.co/docs/hub/lmstudio';
const lmstudioDownloadDocsUrl = 'https://lmstudio.ai/docs/app/basics/download-model';
const lmstudioAppUrl = 'https://lmstudio.ai/download';
const llamaPrUrl = 'https://github.com/ggml-org/llama.cpp/pull/33626';
const engramReadmeUrl = 'https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF/blob/main/engram/README.md';
const aaUrl = 'https://artificialanalysis.ai/models/qwen4-35b-a3b';
const plotlyUrl = 'https://plotly.com/blog/qwen4-35b-a3b-plotly-data-analytics-bench/';
const metarixUrl = 'https://metarix.io/qwen4-35b-a3b-benchmarks';
const simonUrl = 'https://simonwillison.net/2026/Dec/4/qwen4-35b-a3b/';
const pratikUrl = 'https://x.com/pratikg/status/2128747199072964721';
const otsoaUrl = 'https://x.com/otsoa_d/status/2128761233859867105';
const ferrisUrl = 'https://x.com/tferris/status/2129122385194570184';
const dustinUrl = 'https://x.com/bigredmachine/status/2129012044741386371';
const jcodeUrl = 'https://x.com/jmurillocode/status/2128887052343079418';
const vibeUrl = 'https://x.com/vibemapper/status/2129092424446476476';
const btheUrl = 'https://x.com/bthemouth/status/2129205107820732836';
const sglUrl = 'https://x.com/sgl_project/status/2128676813497135222';
const redditLaptopUrl = 'https://www.reddit.com/r/LocalLLaMA/comments/1ycm5zt/how_to_maxspeed_qwen435ba3b_on_8gb_vram_laptop/';
const pillitteriUrl = 'https://pasqualepillitteri.it/en/news/39173/qwen4-35b-a3b-local-speed-vram-pc-mac';
const redditLongUrl = 'https://www.reddit.com/r/LocalLLaMA/comments/1ycdxl0/qwen435ba3b_benchmarks_evaluations_ts_stats/';
const scoreOrigin = 'https://qianwen-res.oss-cn-beijing.aliyuncs.com/qwen4-35ba3b/score.png';
const archOrigin = 'https://huggingface.co/buckets/huggingface-projects/qwen-release-assets/resolve/qwen4-arch.png';
const thumbOrigin = 'https://huggingface.co/blog/assets/qwen4/thumbnail.png';

const apiExample = `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.getenv("DASHSCOPE_API_KEY"),
    base_url="https://ap-southeast-1.maas.qwencloudapi.com/compatible-mode/v1",  # Qwen Cloud 官方示例里的新加坡地址
)

completion = client.chat.completions.create(
    model="qwen4-35b-a3b",
    messages=[{"role": "user", "content": "用三句话解释什么是 MoE 模型"}],
    extra_body={"enable_thinking": True},
    stream=True,
)

for chunk in completion:
    if not chunk.choices:
        continue
    delta = chunk.choices[0].delta
    if getattr(delta, "content", None):
        print(delta.content, end="", flush=True)`;

const ollamaCmd = `ollama run qwen4`;

const llamaServe = `llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q6_K`;

const llamaQ4Serve = `# ggml-org，当前仓库里有的 4-bit（3 个分片会自动拉齐）
llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q4_K_M`;

const llamaMtp2 = `llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q4_K_M --spec-type draft-mtp --spec-draft-n-max 2`;

const bartowskiServe = `curl -LsSf https://llama.app/install.sh | sh
llama-server -hf bartowski/Qwen4-35B-A3B-GGUF:Q4_K_M`;

const unslothCtxCmd = `./llama.cpp/llama-server \\
    -hf unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_XL \\
    --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU \\
    --ctx-size 32768 \\
    --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0.0`;

const lmsGetCmd = `lms get https://huggingface.co/lmstudio-community/Qwen4-35B-A3B-GGUF@Q4_K_M`;

const llamaMtp = `llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q4_K_M --spec-type draft-mtp --spec-draft-n-max 3`;

const simonCmd = `llama-server \\
  --model Qwen4-35B-A3B-UD-Q4_K_S-00001-of-00002.gguf \\
  --mmproj mmproj-F32.gguf \\
  --alias Qwen4-35B-A3B \\
  --host 127.0.0.1 --port 8080 \\
  --ctx-size 32768 --parallel 1`;

const unslothCmd = `./llama.cpp/llama-server \\
    -hf unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_XL \\
    --load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU \\
    --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0.0`;

const mlxCmd = `mlx_lm.generate --model mlx-community/Qwen4-35B-A3B-4bit-text \\
  --prompt "用三句话解释稀疏注意力" \\
  --max-tokens 4096`;

const faqs = [
  {
    question: '它和 Qwen4-Max 是什么关系？',
    answer:
      '官方模型卡说 Qwen4-Max 是 Qwen4 系列的旗舰，开源系列基于相同的架构和训练技术。Max 目前是 API 服务；这次开源的是 35B-A3B。Plotly 的数据分析测试里，35B-A3B 得 34 分、Max 得 35 分，差一分在单次运行的噪声范围内。',
  },
  {
    question: '能商用吗？',
    answer:
      '许可是 Apache 2.0，一般可商用、可修改、可再分发，需保留许可证和版权声明、标注修改。具体条款请读官方许可证原文。',
  },
  {
    question: '免费的网页版在哪用？',
    answer:
      '本文没有核实到 Qwen Chat 是否已上线这个模型。官方明确给出的入口是 Hugging Face / ModelScope 的权重、Qwen Cloud / 百炼的 API，以及 Hugging Face 页面右侧的在线推理（由 OpenRouter 提供）。',
  },
  {
    question: '该选 API 还是本地？',
    answer:
      '想要稳定、不占内存：先用 API，价格很低。想要隐私、离线或批处理大量文件：本地，先用 24–32 GB 可跑的低比特量化试一遍，再决定要不要升级量化。',
  },
  {
    question: '我该怎么判断它值不值得换进我的流程？',
    answer:
      '照 Metarix 的建议：先看内存，再看分数；拿你自己的 5 到 10 个真实任务，在 high 档位跑一遍，对比你现在在用的模型，别只看发布日的榜单。',
  },
  {
    question: 'GGUF 该下哪个仓库？',
    answer:
      'Qwen 官方组织没有发布 GGUF。常用来源是 llama.cpp 官方组织的 ggml-org/Qwen4-35B-A3B-GGUF、Unsloth 的 Dynamic 量化、bartowski 的 imatrix 量化，以及 LM Studio 社区仓库。四份都是 Apache 2.0。请不要去下非官方的 uncensored 或 abliterated 量化。',
  },
  {
    question: 'GGUF 文件多大，Mac 要多少内存？',
    answer:
      '常见 4-bit 下载大约 32–37 GB，具体因仓库而异（ggml-org 的 Q4_K_M 约 32.9 GB，Unsloth 的 UD-Q4_K_M 约 35.2 GB，LM Studio 社区版约 36.08 GB，bartowski 的 Q4_K_M 约 37.31 GB）。Unsloth 文档写：把约 11.5 GB 的 n-gram 表放在 SSD 上之后，4-bit 权重大约还占 20.5–24.7 GB；他们给苹果统一内存的建议是 24 GB 从 UD-IQ4_XS 起，32 GB 可用 UD-Q4_K_XL。这是工具方数字，本站没有复测。Ollama 默认 36–37 GB，内存偏紧时不要直接 ollama run qwen4。',
  },
  {
    question: '上下文能开到 100 万吗？',
    answer:
      '模型原生支持 1,048,576 token，这是能力上限。公开材料没有给出「开到 100 万需要多少内存」的数字。KV cache 会随上下文变大。建议先从 32K 或 64K 起步，看机器余量再加。Ollama 页面虽写 1M 上下文，本站没有核实它的默认 num_ctx。',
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
  keywords: ['Qwen', 'Qwen4', 'Qwen4-35B-A3B', '本地部署', 'Apache 2.0', 'Mac'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
    images: [{
      url: `${img}/benchmark-score-og.jpg`,
      width: 1200,
      height: 800,
      alt: 'Qwen4-35B-A3B 官方模型卡榜单图，来源 Hugging Face 模型卡 Qwen/Qwen4-35B-A3B。',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${img}/benchmark-score-og.jpg`],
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

export default function Qwen4LocalMacApiPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        正文其余核对于 2026-12-05；GGUF 一节核对于 2026-12-06（北京时间，UTC+8）。规格、榜单、价格来自官方模型卡、Hugging Face 官方博客、Qwen Cloud / 阿里云百炼页面和 Qwen 官方 X 帖。GGUF 体积按仓库文件字节核对。实测案例都是别人发的，每条标了作者和原链接。本站没有自己在 Mac 上跑过这个模型，也没有下载或运行这些 GGUF。下面的命令来自官方或工具方文档，速度和内存数字来自作者自己的测试，不是本站复测。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>模型/工具快讯 · 2026-12-05</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>QWEN4 · LOCAL / API</p>
            <h1>{pageTitle}</h1>
            <p className={styles.intro}>
              2026-12-04 10:06（北京时间），官方账号 @Alibaba_Qwen 宣布开源 Qwen4-35B-A3B：35B 总参数里每个 token 只激活约 3B，原生 100 万 token 上下文，Apache 2.0。这篇整理官方规格和官方榜单，给出 API 与 Mac 本地步骤，并增补 GGUF 本地部署，另附 7 条带作者和链接的实测。本站没有下载或运行这些 GGUF，也没有在 Mac 上复测。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#specs">规格</a>
              <a href="#bench">官方榜单</a>
              <a href="#api">API 与本地</a>
              <a href="#gguf">GGUF</a>
              <Out href={modelCardUrl}>官方模型卡 ↗</Out>
            </nav>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={`${img}/benchmark-score-og.jpg`}
              alt="官方模型卡里的 Qwen4-35B-A3B 榜单图"
              width={1200}
              height={800}
              priority
            />
            <figcaption>
              <span>图：官方模型卡榜单图，来源 Qwen 官方，Hugging Face 模型卡 Qwen/Qwen4-35B-A3B。原图 qianwen-res.oss-cn-beijing.aliyuncs.com。材料核对于 2026-12-05。</span>
              <Out href={modelCardUrl}>模型卡</Out>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 正文其余核对于 2026-12-05；GGUF 一节核对于 2026-12-06（北京时间，UTC+8）</span>
          <Out href={officialPost}>官方 X 帖</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#glance">开头 一句话</a>
          <a href="#specs">1 官方规格</a>
          <a href="#bench">2 官方榜单</a>
          <a href="#api">3 调 API</a>
          <a href="#mac">4 Mac 本地</a>
          <a href="#gguf">5 GGUF 本地</a>
          <a href="#cases">6 真实案例</a>
          <a href="#limits">7 不擅长什么</a>
          <a href="#faq">8 FAQ</a>
          <a href="#related">相关阅读</a>
          <a href="#sources">参考链接</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="glance">
            <h2>一句话看懂</h2>
            <p>
              2026-12-04 10:06（北京时间），官方账号 <Out href={officialPost}>@Alibaba_Qwen</Out> 宣布开源 <strong>Qwen4-35B-A3B</strong>：原生多模态（文字、图片、视频输入，文字输出）的 MoE 模型，35B 总参数里每个 token 只激活约 3B，原生 100 万 token 上下文，<strong>Apache 2.0</strong> 许可，可商用。官方称它「超过稠密的 Qwen3.8-27B，并以约 1/3 的体量追平 Qwen3.8-Flash-Next」，量化后可在单卡上跑。
            </p>
            <p>对做网站和自媒体的人，它值得试的原因很具体：</p>
            <ol>
              <li><strong>便宜</strong>：官方 API 国际站价格是每百万 token 输入 0.06 美元、输出 0.36 美元。</li>
              <li><strong>能放在自己电脑里</strong>：量化后 20 多 GB 到 30 多 GB，24 GB 以上内存的 Mac 有人跑通。</li>
              <li><strong>长文档</strong>：100 万上下文，社区有人在 Mac 上实测 32K 上下文速度只降约 11%。</li>
            </ol>
            <p>
              但它不是全能：官方榜单里独立机构测的几项，它在高难度编程上还是输给更大的 Qwen3.8-Flash-Next；有人拿它和 Inkling 2 Mini 比自己的编程测试，输了。下面分开写。
            </p>
          </section>

          <section className={styles.section} id="specs">
            <h2>1. 它是什么（官方规格）</h2>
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
                    <td>类型</td>
                    <td>带视觉编码器的因果语言模型；输入文本、图片、视频，输出文本</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>参数</td>
                    <td>35B 主参数，约 3B 激活；另有约 20B n-gram embedding 和 2B MTP 模块（所以权重文件合计约 57B）</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>专家</td>
                    <td>MoE，256 个专家，每个 token 激活 8 个路由专家 + 1 个共享专家</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>结构</td>
                    <td>40 层，Gated DeltaNet（线性注意力）与 Qwen Sparse Attention 按 3:1 交替，再配 MoE</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>上下文</td>
                    <td>原生 1,048,576 token</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>许可</td>
                    <td>Apache 2.0</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>思考模式</td>
                    <td>默认开启思考；<code>reasoning_effort</code> 可选 <code>xhigh</code> / <code>high</code>（默认）/ <code>low</code> / <code>off</code>；<code>enable_thinking=False</code> 等同 <code>off</code></td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>推荐采样</td>
                    <td>思考：temperature 1.0、top_p 0.95、top_k 20；非思考：temperature 0.7、top_p 0.8、top_k 20、presence_penalty 1.5</td>
                    <td>官方模型卡</td>
                  </tr>
                  <tr>
                    <td>权重</td>
                    <td>BF16（约 114 GB）、FP8；社区有 GGUF、MLX、NVFP4</td>
                    <td>Hugging Face、Ollama 页面</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Shot
              src={`${img}/hf-model-card-top.png`}
              alt="Hugging Face 模型卡 Qwen/Qwen4-35B-A3B 页面顶部截图，可见 apache-2.0 许可和 57B params"
              width={1280}
              height={1600}
              caption="图：模型卡页面顶部截图（含许可 apache-2.0、57B params、Qwen Cloud 提示）。2026-12-05 23:10（北京时间）截取。"
              href={modelCardUrl}
              link="Qwen/Qwen4-35B-A3B"
            />
            <p>
              两个容易混的数字：官方模型卡写「3B 激活」，Hugging Face 的发布博客写「约 3.8B 激活、约 56B 总参」，是统计口径不同（是否把 n-gram 表、MTP 算进去）。Artificial Analysis 页面也写 35B 总参、3B 激活。这篇统一写「约 3B 激活」。
            </p>
            <Shot
              src={`${img}/hf-qwen4-arch.png`}
              alt="Hugging Face 博客给出的 Qwen4-35B-A3B 架构示意图"
              width={2945}
              height={2319}
              caption="图：Qwen4-35B-A3B 架构示意图，来源 Hugging Face 官方博客《Welcome Qwen 4》。"
              href={archOrigin}
              link="架构原图"
            />
            <Shot
              src={`${img}/hf-blog-thumbnail.png`}
              alt="Hugging Face 官方博客 Welcome Qwen 4 的封面，标题为 Qwen4-35B-A3B on Hugging Face"
              width={2400}
              height={1296}
              caption="图：Hugging Face 官方博客《Welcome Qwen 4》封面。"
              href={thumbOrigin}
              link="封面原图"
            />
            <p>
              模型卡里还有一条对本地运行很关键的信息：20B 的 n-gram 表每个 token 只读很少几行，所以运行时可以把它放在 SSD 上，不占内存。Unsloth 的文档就是这么把它塞进更小内存的（见下文）。
            </p>
          </section>

          <section className={styles.section} id="bench">
            <h2>2. 官方榜单怎么读</h2>
            <p>
              下表是官方模型卡里那张榜单图的数字（我对着原图逐项核对过），对比对象是 Qwen3.8-Flash-Next、Qwen3.8-27B 和 Inkling2 Mini。<strong>这些都是官方数据</strong>，口径见最后一列。
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.benchmark}>
                <thead>
                  <tr>
                    <th>测试</th>
                    <th>Qwen4-35B-A3B</th>
                    <th>Qwen3.8-Flash-Next</th>
                    <th>Qwen3.8-27B</th>
                    <th>Inkling2 Mini</th>
                    <th>谁测的（按官方脚注）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>DeepSWE v1.1（软件工程）</td>
                    <td><strong>61.8</strong></td>
                    <td>58.7</td>
                    <td>42.2</td>
                    <td>48.2</td>
                    <td>未注明，视为 Qwen 自测</td>
                  </tr>
                  <tr>
                    <td>Terminal Bench 4.1（终端 Agent）</td>
                    <td>21.2</td>
                    <td><strong>24.2</strong></td>
                    <td>5.6</td>
                    <td>5.6</td>
                    <td>Artificial Analysis</td>
                  </tr>
                  <tr>
                    <td>FrontierCode-AA 2.0</td>
                    <td>16.1</td>
                    <td><strong>27.1</strong></td>
                    <td>14.9</td>
                    <td>15.1</td>
                    <td>Artificial Analysis</td>
                  </tr>
                  <tr>
                    <td>NL2Repo（仓库级开发）</td>
                    <td><strong>51.7</strong></td>
                    <td>48.1</td>
                    <td>42.3</td>
                    <td>41.8</td>
                    <td>未注明</td>
                  </tr>
                  <tr>
                    <td>Work360（职场任务）</td>
                    <td>42.9</td>
                    <td><strong>43.7</strong></td>
                    <td>37.1</td>
                    <td>30.4</td>
                    <td>Qwen 内部基准</td>
                  </tr>
                  <tr>
                    <td>APEX Agents v1.1</td>
                    <td>59.0</td>
                    <td><strong>61.0</strong></td>
                    <td>47.5</td>
                    <td>50.9</td>
                    <td>引自 Mercor 榜单</td>
                  </tr>
                  <tr>
                    <td>AA-Briefcase v1.1（Elo）</td>
                    <td>1486</td>
                    <td><strong>1567</strong></td>
                    <td>1391</td>
                    <td>1263</td>
                    <td>Artificial Analysis</td>
                  </tr>
                  <tr>
                    <td>AutomationBench-AA</td>
                    <td><strong>57.9</strong></td>
                    <td>55.9</td>
                    <td>48.2</td>
                    <td>41.8</td>
                    <td>Artificial Analysis</td>
                  </tr>
                  <tr>
                    <td>HealthBench Professional</td>
                    <td><strong>47.4</strong></td>
                    <td>34.8</td>
                    <td>29.8</td>
                    <td>45.7</td>
                    <td>未注明</td>
                  </tr>
                  <tr>
                    <td>GPQA</td>
                    <td>86.9</td>
                    <td><strong>91.7</strong></td>
                    <td>89.2</td>
                    <td>86.9</td>
                    <td>未注明</td>
                  </tr>
                  <tr>
                    <td>Chartography（图表理解）</td>
                    <td><strong>27.8</strong></td>
                    <td>24.6</td>
                    <td>27.8</td>
                    <td>22.1</td>
                    <td>未注明（min_pixels 4096×32×32）</td>
                  </tr>
                  <tr>
                    <td>VideoIndex（视频理解）</td>
                    <td><strong>52.9</strong></td>
                    <td>51.4</td>
                    <td>51.9</td>
                    <td>44.0</td>
                    <td>未注明</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Shot
              src={`${img}/benchmark-score.png`}
              alt="官方模型卡里的 Qwen4-35B-A3B 榜单图"
              width={5400}
              height={3600}
              caption="图：官方模型卡榜单图，来源 Qwen 官方，Hugging Face 模型卡 Qwen/Qwen4-35B-A3B。"
              href={scoreOrigin}
              link="榜单原图"
            />
            <p>读这张表要注意三点：</p>
            <ul>
              <li>对 Qwen3.8-27B，它 12 项里赢 10 项、平 1 项（Chartography）、输 1 项（GPQA）。这和官方「超过 Qwen3.8-27B」的说法一致。</li>
              <li>对体量更大的 Qwen3.8-Flash-Next，是 6 胜 6 负，输的集中在最难的编程测试：FrontierCode-AA 2.0（16.1 对 27.1）和 Terminal Bench 4.1（21.2 对 24.2）。</li>
              <li>12 项里只有 4 项（Terminal Bench、FrontierCode-AA、AA-Briefcase、AutomationBench-AA）是独立机构 Artificial Analysis 的数据；赢得最多的 DeepSWE 和 NL2Repo 是官方自测，目前没有外部复现。</li>
            </ul>
            <p><strong>独立数据补充：</strong></p>
            <ul>
              <li>
                <Out href={aaUrl}>Artificial Analysis</Out> 给它的 Intelligence Index 是 25（xhigh 档位），在其统计的同级别开源权重模型里排第 1/17；每个评测任务平均成本 0.55 美元。同一页面也标注它「非常啰嗦」：跑完这套评测输出了 1.75 亿 token，同级中位数是 9590 万。
              </li>
              <li>
                <Out href={plotlyUrl}>Plotly</Out> 用自家 43 题的数据分析测试（DataAnalyticsBench）跑它：通过 34 题（79%），整套花 0.15 美元，每题中位 15 秒。它没有赢过上一代的 Qwen3.8-27B（38 题），但速度约 3.5 倍、成本约 1/10。弱项是数据质量检查和发现隐藏规律。注意这是一次运行的单样本。
              </li>
            </ul>
          </section>

          <section className={styles.section} id="api">
            <h2>3. 今天怎么用：方法一，直接调 API（最省事）</h2>
            <p>适合：不想折腾本地环境，或者机器内存不够。</p>
            <p><strong>官方 API 是 Qwen Cloud / 阿里云百炼，模型名 <code>qwen4-35b-a3b</code>。</strong></p>
            <ul>
              <li>价格（百炼文档页「国际」部署范围，原价，不含活动）：输入 0.06 美元 / 百万 token，输出 0.36 美元 / 百万 token，缓存命中输入 0.003 美元 / 百万 token。同一页面还列了其他地域的价格表，数字略有不同，请以你开通的地域为准。</li>
              <li>上下文：100 万；非思考模式最大输入 991K、最大输出 128K；思考模式最大输入 983K、最大输出 256K。</li>
              <li>能力：函数调用、结构化输出、联网搜索、显式 / 隐式缓存都支持。</li>
              <li>限流：TPM 500 万、RPM 3 万（页面写明按月消费分档，具体以控制台为准）。</li>
            </ul>
            <p>用官方示例的 OpenAI 兼容写法（密钥放环境变量，不要写进代码）：</p>
            <pre className={styles.code}>{apiExample}</pre>
            <p>几个小提示：</p>
            <ul>
              <li>想要更快更便宜，把 <code>enable_thinking</code> 设为 <code>False</code>；想要复杂任务质量，用思考模式。<strong>官方提醒：</strong> 多轮 Agent 任务里把推理档位调低，不一定更省时间，可能因为分析不足导致失败重试，总耗时反而变长。</li>
              <li>官方自建服务以外，Plotly 的文章提到 OpenRouter 上有多家托管，多数同样标 0.06 / 0.36 美元；本站没有逐家核对，要用请自己看 OpenRouter 的实时页面。</li>
              <li>国内账号走北京地域的接入地址和价格，本文没有核实，请到百炼控制台和 <Out href={bailianUrl}>百炼模型页</Out> 确认。</li>
            </ul>
          </section>

          <section className={styles.section} id="mac">
            <h2>4. 今天怎么用：方法二，在 Mac 上本地跑</h2>
            <p>
              先说内存。这个模型的<strong>文件比名字大</strong>：名字写 35B，权重文件约 57B 参数，Ollama 默认版本 36–37 GB。能不能跑，取决于你选的量化和是否把 n-gram 表放 SSD。按工具方和实测者给的数字：
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>Mac 统一内存</th>
                    <th>可参考的路线</th>
                    <th>依据</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>18 GB</td>
                    <td>Unsloth <code>UD-IQ3_XXS</code>，短上下文</td>
                    <td>Unsloth 文档：3-bit 约 17–19 GB</td>
                  </tr>
                  <tr>
                    <td>24 GB</td>
                    <td>Unsloth <code>UD-IQ4_XS</code> 作为起点</td>
                    <td>Unsloth 文档：4-bit 约 21–25 GB，n-gram 表放 SSD</td>
                  </tr>
                  <tr>
                    <td>32 GB</td>
                    <td><code>UD-Q4_K_XL</code>；或 NVFP4（作者自测常驻 20.2 GB）</td>
                    <td>Unsloth 文档；X 用户 @jmurillocode</td>
                  </tr>
                  <tr>
                    <td>48 GB</td>
                    <td>llama.cpp <code>Q4_K_M</code></td>
                    <td>X 用户 @otsoa_d 在 M4 Pro 48 GB 上跑通</td>
                  </tr>
                  <tr>
                    <td>64 GB 及以上</td>
                    <td>MLX 4-bit，余量充足</td>
                    <td>X 用户 @pratikg，实测峰值 34.5 GB</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              24 GB 以下的路线是工具方文档给的建议，本站没有验证；能跑不等于舒服，上下文长了内存会紧。Ollama 官方页没有给 Mac 最低内存，默认 36–37 GB 的文件，24–32 GB 的机器别直接 <code>ollama run qwen4</code>。
            </p>
            <h3>路线 A：Ollama（最省事，内存要够）</h3>
            <pre className={styles.code}>{ollamaCmd}</pre>
            <p>
              Ollama 页面列出的版本：<code>qwen4:35b-a3b</code>（36–37 GB）、<code>qwen4:35b-a3b-q4_K_M</code>（37 GB）、<code>qwen4:35b-a3b-nvfp4</code>（36 GB，MLX）、<code>qwen4:35b-a3b-bf16</code>（114 GB）。输入支持文本和图片。
            </p>
            <h3>路线 B：llama.cpp（Hugging Face 官方博客给的命令）</h3>
            <p>
              Hugging Face 与 Qwen 团队联合发布。官方博客写 ggml-org 提供 <code>Q4_K_M</code>、<code>Q6_K</code>、<code>Q8_0</code> 三档 GGUF，仓库是 <Out href={ggufUrl}>ggml-org/Qwen4-35B-A3B-GGUF</Out>。按该仓库的文件清单相加，<code>Q4_K_M</code> 三个分片合计约 32.9 GB，<code>Q8_0</code> 约 49 GB。博客原文命令：
            </p>
            <pre className={styles.code}>{llamaServe}</pre>
            <p>
              Hugging Face 官方博客原文确有 <code>Q6_K</code>，但 2026-12-06 核对其仓库文件列表时没有 <code>Q6_K</code>；请改用同仓库的 <code>Q4_K_M</code>，或看第 5 节里 Unsloth / bartowski / LM Studio 社区版的 <code>Q6_K</code>。上面这条博客原命令现在对不上仓库。
            </p>
            <p>要开 MTP 投机解码（官方博客称在 Apple M5 上用 <code>Q4</code> 量化提速约 22%）：</p>
            <pre className={styles.code}>{llamaMtp}</pre>
            <p>
              Unsloth 的文档说，Qwen4 支持在 llama.cpp 主线、并要求构建最新 <code>master</code>；他们的 M5 Max 测试里 MTP 草稿深度 2 是更稳的默认值（<code>--spec-draft-n-max 2</code>），深度 3、4 反而更慢。社区里也有人发现开 MTP 并不总是更快（见下文 @otsoa_d）。
            </p>
            <h3>路线 C：Unsloth 量化 + llama-server（Simon Willison 实测用的就是这条）</h3>
            <p>
              <Out href={simonUrl}>Simon Willison</Out> 在 128 GB 的 M5 MacBook Pro 上，用 llama.cpp 新版的 macOS <code>llama-server</code>，加载 Unsloth 的 <code>UD-Q4_K_S</code> 量化（含视觉文件约 36 GB），命令是：
            </p>
            <pre className={styles.code}>{simonCmd}</pre>
            <p>
              <code>--mmproj</code> 是视觉用的，不看图可以不加。启动后它会在本机 <code>127.0.0.1:8080</code> 提供 OpenAI 兼容接口，浏览器或你自己的脚本都能调。
            </p>
            <p>想省内存、让 n-gram 表走 SSD，Unsloth 文档给的 24 GB 以内参数是这样的（<code>-hf</code> 会自动下载量化和视觉文件）：</p>
            <pre className={styles.code}>{unslothCmd}</pre>
            <p>
              不想敲命令行，Unsloth 还有桌面版（<code>brew install --cask unsloth</code>），选 <code>unsloth/Qwen4-35B-A3B-GGUF</code> 的量化即可；也可以 <code>unsloth run --model unsloth/Qwen4-35B-A3B-GGUF:UD-Q4_K_XL</code> 起 API。这些是 Unsloth 官方文档写法，本站未试。
            </p>
            <h3>路线 D：MLX（苹果芯片原生）</h3>
            <p>
              官方博客说 Qwen4-35B-A3B 可用 oMLX 和 mlx-lm 在苹果芯片上跑，oMLX 对 n-gram 表（PLE）支持 SSD 卸载，量化包在 <code>mlx-community</code>：
            </p>
            <pre className={styles.code}>{mlxCmd}</pre>
            <p>
              博客同时写明：mlx-lm 对语言模型的支持「正在合入官方仓库」，所以如果命令报不识别架构，先升级 mlx-lm 到最新版本，或改用 oMLX。MLX 的文字版（<code>-text</code>）不带视觉。
            </p>
            <h3>接上你的工作流</h3>
            <ul>
              <li>本地服务暴露的是 OpenAI 兼容接口。把 <code>OPENAI_BASE_URL</code> 指向 <code>http://localhost:8080/v1</code>、<code>OPENAI_API_KEY</code> 随便填，官方模型卡里的 Python 示例就能直接用。</li>
              <li>
                官方模型卡点名的可连接工具是 Qoder CLI 和 Qwen Code。<strong><Link href={notebookPath}>Codex</Link> 和 <Link href={remotePath}>Antigravity</Link> 能不能接自定义的 OpenAI 兼容地址，本文没有验证</strong>，请以它们各自的文档为准；可以先用 Codex 或 Antigravity 帮你写一个调用本地接口的小脚本，验证效果后再决定要不要换成日常模型。
              </li>
              <li>
                官方给的长任务建议：思考内容最大输出设 262,144 token，最终回答设 131,072 token，别把输出上限卡太死。一篇汇总 r/LocalLLaMA 发帖的二手文章（<Out href={pillitteriUrl}>Pasquale Pillitteri</Out>）转述，有用户测到复杂编程题它会先思考 1.3 万到 2.9 万 token 才写代码，上限设 1.6 万会被截断；这条本站没有回到原帖核实。
              </li>
            </ul>
          </section>

          <section className={styles.section} id="gguf">
            <h2>5. GGUF 本地部署：选哪个仓库、哪种量化</h2>
            <p>
              GGUF 是 llama.cpp 用的本地权重格式。Ollama、LM Studio 在本地跑这个模型时，用的也是同一类文件。
            </p>
            <p>
              Qwen 官方组织（<code>Qwen/Qwen4-35B-A3B</code>）发布的是 Transformers / safetensors 权重，<strong>没有官方 GGUF 仓库</strong>。官方模型卡和 Hugging Face 官方博客把本地推理指向 llama.cpp、Ollama 等。下面四个仓库是目前最常用、有公开说明的来源，材料核对于 2026-12-06（北京时间）。本站没有下载或运行这些 GGUF。体积数字是仓库文件字节合计后按工具方页面的 GB 口径转述，本站没有复测。
            </p>
            <p>
              搜索这个模型时，还会看到不少标成 uncensored、abliterated 的非官方量化。那些不是 Qwen 发布的，本文不介绍、不给下载链接。请只用下面列出的来源。
            </p>
            <h3>五个要先记住的事实</h3>
            <ol>
              <li><strong>文件比名字大。</strong> 名字写 35B，权重文件还包含约 20B 的 n-gram 表（也叫 Engram / PLE）和 MTP 模块，合计约 57B 参数。</li>
              <li><strong>下载体积不等于运行内存。</strong> n-gram 表可以留在 SSD 上按需读取。ggml-org 的说明写：默认 <code>--lazy-mode auto</code> 时，这张表不会常驻内存。Unsloth 用 <code>--load-mode mmap --lazy-mode on -ot per_layer_token_embd=CPU</code> 达到类似效果。</li>
              <li><strong>原生上下文是 1,048,576 token，不代表你应该一上来就开到 100 万。</strong> 上下文越大，KV cache 越占内存。公开材料里没有「开到 100 万需要多少 GB」的官方数字。建议先从 32K 或 64K 起步，再按机器余量往上加。</li>
              <li><strong>不同仓库的同名量化，体积并不完全一样。</strong> 量化方法、是否含视觉、n-gram 表精度、MTP 放在主文件还是旁边，都会带来几个 GB 的差别。不要混着比。</li>
              <li>
                <strong>需要够新的 llama.cpp。</strong> ggml-org 和 Unsloth 都写明：要带 <code>qwen4_moe</code> 支持的版本，起点是 <Out href={llamaPrUrl}>llama.cpp #33626</Out>。请用最新 <code>master</code> 或当前稳定发行版，不要用发布日之前的旧构建。
              </li>
            </ol>
            <h3>四个常用仓库</h3>
            <div className={styles.tableWrap}>
              <table className={styles.ggufRepos}>
                <thead>
                  <tr>
                    <th>仓库</th>
                    <th>是谁</th>
                    <th>当前能直接看到的常用量化（下载体积）</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><Out href={ggufUrl}>ggml-org/Qwen4-35B-A3B-GGUF</Out></td>
                    <td>llama.cpp 官方组织；Hugging Face 官方博客推荐</td>
                    <td><code>Q2_K</code> 27.9 GB；<code>Q4_K_M</code> 32.9 GB；<code>Q8_0</code> 49.0 GB（均为 3 个分片合计）。另有视觉 <code>mmproj-Q8_0</code> 0.61 GB，以及 MTP 旁路文件 <code>Q4_0</code> 1.09 GB / <code>Q8_0</code> 2.01 GB / <code>BF16</code> 3.76 GB</td>
                    <td>仓库说明：<code>Q8_0</code> 和 <code>Q4_K_M</code> 未用 imatrix；20B PLE 表是 IQ4_NL；默认 lazy-load，表不常驻内存。许可 Apache 2.0</td>
                  </tr>
                  <tr>
                    <td><Out href={unslothGgufUrl}>unsloth/Qwen4-35B-A3B-GGUF</Out></td>
                    <td>Unsloth Dynamic 量化</td>
                    <td>从约 21.3 GB（<code>UD-IQ1_S</code>）到 112.8 GB（<code>BF16</code>）。常用：<code>UD-IQ3_XXS</code> 28.7 GB、<code>UD-IQ4_XS</code> 32.0 GB、<code>UD-Q4_K_S</code> 34.2 GB、<code>UD-Q4_K_M</code> 35.2 GB、<code>UD-Q4_K_XL</code> 36.2 GB、<code>UD-Q5_K_M</code> 42.4 GB、<code>UD-Q6_K</code> 50.9 GB、<code>UD-Q8_K_XL</code> 62.3 GB</td>
                    <td>每个量化是 2 个分片，第 2 个是 n-gram 表。另有 <code>mmproj-F16</code> / <code>BF16</code> 约 0.90 GB、<code>mmproj-F32</code> 1.79 GB。许可 Apache 2.0</td>
                  </tr>
                  <tr>
                    <td><Out href={bartowskiGgufUrl}>bartowski/Qwen4-35B-A3B-GGUF</Out></td>
                    <td>bartowski，用 llama.cpp b12969 + imatrix</td>
                    <td>作者建议先下 <Out href={bartowskiQ4Url}>Q4_K_M（37.31 GB）</Out>。其他常用：<code>IQ4_XS</code> 32.23 GB、<code>Q4_K_S</code> 35.79 GB、<code>Q5_K_M</code> 43.15 GB、<code>Q6_K</code> 53.34 GB、<code>Q8_0</code> 60.00 GB、<code>bf16</code> 112.81 GB</td>
                    <td>README 写明 MTP 已打进这些量化；另有 <code>mmproj</code> f16/bf16 约 0.90 GB。许可 Apache 2.0</td>
                  </tr>
                  <tr>
                    <td><Out href={lmstudioGgufUrl}>lmstudio-community/Qwen4-35B-A3B-GGUF</Out></td>
                    <td>LM Studio 团队用 llama.cpp 转的社区版</td>
                    <td><code>Q4_K_M</code> 36.08 GB（单文件）；<code>Q6_K</code> 51.31 GB（单文件）；<code>Q8_0</code> 59.99 GB（2 个分片）；<code>mmproj-BF16</code> 0.90 GB</td>
                    <td>适合在 LM Studio 里直接搜。许可 Apache 2.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              补充：ggml-org 当前文件列表里还有一份 <code>Q4_K</code>，3 个分片合计与 <code>Q4_K_M</code> 同为 32.90 GB。页面右侧的硬件表只标了 <code>Q4_K_M</code> 32.9 GB。Hugging Face 2026-12-04 的官方博客曾写 ggml-org 提供 <code>Q4_K_M</code>、<code>Q6_K</code>、<code>Q8_0</code> 三档；<strong>2026-12-06 核对该仓库时，没有 <code>Q6_K</code> 文件</strong>。如果要 6-bit，请用 Unsloth、bartowski 或 LM Studio 社区版的 <code>Q6_K</code>，不要再复制博客里的 <code>ggml-org/...:Q6_K</code>。
            </p>
            <Shot
              src={`${img}/ggml-org-gguf.png`}
              alt="ggml-org 的 Qwen4-35B-A3B-GGUF 模型卡页面截图"
              width={1280}
              height={1400}
              caption="图：ggml-org/Qwen4-35B-A3B-GGUF 模型卡，本机于 2026-12-06 19:49（北京时间）截取。可见 Q4_K_M 32.9 GB、Q8_0 49 GB，以及 PLE 默认不常驻内存的说明。"
              href={ggufUrl}
              link="ggml-org/Qwen4-35B-A3B-GGUF"
            />
            <h3>下载体积和「表放在 SSD 上」之后还占多少</h3>
            <p>Unsloth 文档把同一套量化拆成三列，比较清楚（文档更新于 2026-12-04）：</p>
            <div className={styles.tableWrap}>
              <table className={styles.ggufSizes}>
                <thead>
                  <tr>
                    <th>量化</th>
                    <th>下载体积</th>
                    <th>n-gram 表（可放 SSD）</th>
                    <th>表在磁盘上时的权重体积</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>UD-IQ3_XXS</code></td>
                    <td>28.7 GB</td>
                    <td>IQ4_NL / 11.5 GB</td>
                    <td>17.2 GB</td>
                  </tr>
                  <tr>
                    <td><code>UD-IQ4_XS</code></td>
                    <td>32.0 GB</td>
                    <td>IQ4_NL / 11.5 GB</td>
                    <td>20.5 GB</td>
                  </tr>
                  <tr>
                    <td><code>UD-Q4_K_M</code></td>
                    <td>35.2 GB</td>
                    <td>IQ4_NL / 11.5 GB</td>
                    <td>23.7 GB</td>
                  </tr>
                  <tr>
                    <td><code>UD-Q4_K_XL</code></td>
                    <td>36.2 GB</td>
                    <td>IQ4_NL / 11.5 GB</td>
                    <td>24.7 GB</td>
                  </tr>
                  <tr>
                    <td><code>UD-Q5_K_M</code></td>
                    <td>42.4 GB</td>
                    <td>Q5_1 / 15.4 GB</td>
                    <td>27.0 GB</td>
                  </tr>
                  <tr>
                    <td><code>UD-Q6_K</code></td>
                    <td>50.9 GB</td>
                    <td>Q8_0 / 21.8 GB</td>
                    <td>29.2 GB</td>
                  </tr>
                  <tr>
                    <td><code>UD-Q8_K_XL</code></td>
                    <td>62.3 GB</td>
                    <td>Q8_0 / 21.8 GB</td>
                    <td>40.5 GB</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              这是 Unsloth 对自己量化的测量，不能直接套到 bartowski 或 ggml-org 的同名文件上。看图还要另加 mmproj（约 0.6–1.8 GB）。上下文的 KV cache 也要另算，上表不含这一块。
            </p>
            <h3>Mac 上大概要多少内存</h3>
            <p>按 Unsloth 文档「RAM + VRAM，或苹果统一内存」：</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>量化档</th>
                    <th>工具方给出的内存需求</th>
                    <th>文档建议的起点</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>3-bit（如 <code>UD-IQ3_XXS</code>）</td>
                    <td>17–19 GB</td>
                    <td>总内存 18 GB 时，用短上下文试试</td>
                  </tr>
                  <tr>
                    <td>4-bit（如 <code>UD-IQ4_XS</code>、<code>UD-Q4_K_XL</code>）</td>
                    <td>21–25 GB</td>
                    <td>24 GB 统一内存的 Mac 从 <code>UD-IQ4_XS</code> 开始；32 GB 可用 <code>UD-Q4_K_XL</code></td>
                  </tr>
                  <tr>
                    <td>5-bit</td>
                    <td>26–28 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>6-bit</td>
                    <td>29–31 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>8-bit</td>
                    <td>41 GB</td>
                    <td>—</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>这些是工具方数字，本站没有在 Mac 上复测。「能加载」不等于「开到很大上下文还舒服」。</p>
            <p>
              其他仓库没有给出同样口径的 Mac 内存表。只能参考下载体积，并记住：若运行时把 n-gram 表放在 SSD，常驻内存会小于文件体积；若把整份文件都加载进统一内存，就要按文件体积再加 KV cache 来估。
            </p>
            <p>
              Ollama 官方库页把默认的 <code>qwen4</code> / <code>qwen4:35b-a3b</code> 标成 36–37 GB。24 GB 或刚满 32 GB 的机器，不要直接 <code>ollama run qwen4</code>，更容易选 Unsloth 的 3-bit / <code>UD-IQ4_XS</code>，并确认 n-gram 表走了 SSD。
            </p>
            <h3>用 llama.cpp 跑</h3>
            <p>先安装或编译最新的 llama.cpp（需要 Qwen4 支持）。Hugging Face 官方博客和 ggml-org 仓库给的启动方式：</p>
            <pre className={styles.code}>{llamaQ4Serve}</pre>
            <p>
              开 MTP 投机解码（博客示例用 3 个草稿 token；Unsloth 在自己的测试里更推荐 <code>--spec-draft-n-max 2</code>，并说深度 3、4 反而可能更慢。本站未测，建议先试 2）：
            </p>
            <pre className={styles.code}>{llamaMtp2}</pre>
            <p>bartowski 仓库的写法（他们的 README；安装脚本来自 llama.app）：</p>
            <pre className={styles.code}>{bartowskiServe}</pre>
            <p>
              MTP 同样加 <code>--spec-type draft-mtp</code>。启动后默认在 <code>http://localhost:8080</code> 提供网页对话。
            </p>
            <p>
              Unsloth 量化、并把 n-gram 表放 SSD 的写法（官方文档，24 GB 档也可把 <code>UD-Q4_K_XL</code> 换成 <code>UD-IQ4_XS</code>）：
            </p>
            <pre className={styles.code}>{unslothCtxCmd}</pre>
            <p>
              <code>--ctx-size 32768</code> 是 Simon Willison 实测时用的值，不是官方强制值。先用 32K 跑通，再视内存加大。不要一上来写成 1048576。
            </p>
            <p>
              如果要看图，按仓库说明加上对应的 <code>--mmproj</code>（例如 Unsloth 的 <code>mmproj-BF16.gguf</code> 或 ggml-org 的 <code>mmproj-Qwen4-35B-A3B-Q8_0.gguf</code>）。不看图可以不加。
            </p>
            <h3>用 Ollama 跑</h3>
            <pre className={styles.code}>{ollamaCmd}</pre>
            <p>Ollama 库页（2026-12-05 核过，标签名与体积以实时页面为准）曾列出：</p>
            <ul>
              <li><code>qwen4:latest</code> / <code>qwen4:35b-a3b</code>：36–37 GB，1M 上下文，文本 + 图片</li>
              <li><code>qwen4:35b-a3b-q4_K_M</code>：37 GB</li>
              <li><code>qwen4:35b-a3b-bf16</code>：114 GB</li>
              <li>另有 MLX / NVFP4 标签，不是 GGUF，这里不展开</li>
            </ul>
            <p>
              Ollama 把能力写成 1M 上下文，但<strong>本站没有核实它默认实际加载多大 <code>num_ctx</code></strong>。如果要加长上下文，请在 Ollama 的文档或模型参数里改，并看着内存，不要假设开箱即是 100 万。
            </p>
            <h3>用 LM Studio 跑</h3>
            <p>
              按 LM Studio 官方文档和 Hugging Face 的 <Out href={hfLmstudioDocsUrl}>GGUF usage with LM Studio</Out>：
            </p>
            <ol>
              <li>安装最新版 <Out href={lmstudioAppUrl}>LM Studio</Out>（官方写明支持苹果芯片 Mac）。</li>
              <li>如有需要，用 <code>⌘ Shift R</code> 管理 / 更新 llama.cpp 运行时，确保支持 Qwen4。</li>
              <li>
                打开 Discover（Mac 上 <code>⌘ 2</code>），搜索 <code>Qwen4-35B-A3B</code>，或把仓库地址贴进搜索框，例如 <Out href={lmstudioGgufUrl}>https://huggingface.co/lmstudio-community/Qwen4-35B-A3B-GGUF</Out>。选量化后下载。官方文档对一般模型的建议是：机器够的话选 4-bit 或更高。
              </li>
              <li>到 Chat，打开模型加载器，选刚下载的文件。加载时可以改上下文长度等参数，先用 32K 或 64K。</li>
              <li>也可以用命令行（Hugging Face 文档里的 <code>@量化名</code> 写法）：</li>
            </ol>
            <pre className={styles.code}>{lmsGetCmd}</pre>
            <p>
              LM Studio 社区仓库当前有 <code>Q4_K_M</code>、<code>Q6_K</code>、<code>Q8_0</code>。bartowski 的 README 也写这些量化可以在 LM Studio 里用。本站没有在 LM Studio 里实际点过下载。
            </p>
            <h3>上下文和思考模式的限制</h3>
            <ul>
              <li>模型原生支持 1,048,576 token，这是能力上限，不是推荐的默认加载长度。</li>
              <li>公开材料没有给出「GGUF + 100 万上下文需要多少统一内存」的数字。KV cache 会随上下文增长，和是否把 n-gram 表放 SSD 是两件事。</li>
              <li>官方模型卡建议：在 1M 上下文里，思考内容最大输出可设 262,144 token，最终回答 131,072 token。本地如果把输出上限设得太小，长思考可能被截断。</li>
              <li>默认是思考模式（<code>reasoning_effort=high</code>）。只想快问快答，在 llama.cpp 里用 <code>--reasoning off</code>，并改用非思考采样：temperature 0.7、top_p 0.8、presence_penalty 1.5。</li>
              <li>社区有测试提到，复杂编程题会先想一万多到两万多 token 才写代码。把上下文或输出上限卡在 16K，可能看起来像「模型没回答」。</li>
            </ul>
            <p>
              想把本地服务接到自己的脚本：把 <code>OPENAI_BASE_URL</code> 指到 <code>http://localhost:8080/v1</code>（或 Ollama / LM Studio 的本地端口）。Codex 和 Antigravity 能不能直接填自定义 OpenAI 兼容地址，请以它们自己的文档为准，本文没有验证。
            </p>
          </section>

          <section className={styles.section} id="cases">
            <h2>6. 真实案例：别人怎么用、跑多快</h2>
            <p>
              下面全部是发布后 1–2 天内别人公开发的测试，作者和链接都在表里。速度数字都是个人自测，上下文、量化、引擎版本不同，<strong>只能当量级参考，不能当排名</strong>。
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.cases}>
                <thead>
                  <tr>
                    <th>作者</th>
                    <th>设备 / 工具</th>
                    <th>他们做了什么、结果</th>
                    <th>链接</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Simon Willison</td>
                    <td>128 GB M5 MacBook Pro，llama-server + Unsloth <code>UD-Q4_K_S</code></td>
                    <td>输入超过 200 token/s，输出约 83 token/s；跑提示词时占约 22 GB 内存；用「骑自行车的鹈鹕 SVG」对比了 none / low / high / xhigh 四档推理</td>
                    <td><Out href={simonUrl}>博客</Out></td>
                  </tr>
                  <tr>
                    <td>Pratik Gandhi（@pratikg）</td>
                    <td>64 GB M5 Pro Mac mini，MLX 4-bit，关思考</td>
                    <td>生成约 69.8 token/s（短上下文）、32K 上下文 61.8 token/s；首 token 0.32 秒；峰值内存 34.5 GB；他自己的数学题 20/20、指令遵循 9/10、64K 以内藏的 8 个事实全找到</td>
                    <td><Out href={pratikUrl}>X 帖</Out></td>
                  </tr>
                  <tr>
                    <td>@otsoa_d（Otsoa）</td>
                    <td>Mac mini M4 Pro 48 GB，llama.cpp <code>Q4_K_M</code>，关思考</td>
                    <td>18K token 的 Agent 上下文下约 50 token/s，首答 33 秒，后续轮次 1–3 秒；对比 Inkling 2 Mini（Q5）24 token/s、首答 113 秒。他发现 MTP 在自己的 M4 Pro 上没有更快，所以关掉了</td>
                    <td><Out href={otsoaUrl}>X 帖</Out></td>
                  </tr>
                  <tr>
                    <td>Tommy Ferris（@tferris）</td>
                    <td>M5 Max Mac Studio，8-bit；用 Hermes Agent 做工具</td>
                    <td>同一个提示词，oMLX 104.5 token/s，LM Studio 75.5 token/s（约快 38%）；让 Agent 在 SolidCraft 里重建了一个汽车徽标模型，他自称是「好玩的验证」</td>
                    <td><Out href={ferrisUrl}>X 帖</Out></td>
                  </tr>
                  <tr>
                    <td>Dustin Goodwin（@bigredmachine）</td>
                    <td>M4 Pro Mac mini（Q6_K + 视觉）和一张 5090（NVFP4）</td>
                    <td>做结构化抽取和分类：55 份 OEM 规格 PDF 全部抽取成功，约 50 token/s，严格 JSON 合格率 96%；他自己也说不会替代前沿推理模型做开放难题，生产里仍要配语法约束解码</td>
                    <td><Out href={dustinUrl}>X 帖</Out></td>
                  </tr>
                  <tr>
                    <td>JCode（@jmurillocode）</td>
                    <td>32 GB Mac mini（作者标注型号），NVFP4，oMLX</td>
                    <td>解码 59 token/s（短），32K 上下文 43、71K 上下文 41；常驻内存 20.2 GB；首 token 从 0.4 秒涨到 23.5 秒</td>
                    <td><Out href={jcodeUrl}>X 帖</Out></td>
                  </tr>
                  <tr>
                    <td>Plotly 团队</td>
                    <td>通过 OpenRouter 调用</td>
                    <td>数据分析评测 34/43，成本 0.15 美元，每题中位 15 秒；详见上文</td>
                    <td><Out href={plotlyUrl}>博客</Out></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>非 Mac 的补充，说明它对硬件的适应面：</p>
            <ul>
              <li>
                <Out href={redditLaptopUrl}>r/LocalLLaMA 的 8 GB 显存笔电调优帖</Out>：楼主在 RTX 3070 8 GB、32 GB 内存的 Windows 笔电上，用 Unsloth <code>UD-Q4_K_XL</code> 做到 1,050 token/s 预填充、32 token/s 解码（96K 上下文，关思考）。页面没有显示楼主用户名，所以这里没写。
              </li>
              <li>
                <Out href={redditLongUrl}>r/LocalLLaMA 的长帖（测评和速度汇总）</Out>：有人在 4090 上用 <code>UD-IQ4_XS</code>、关思考、32K 上下文，不开 MTP 约 123 token/s、开 MTP 约 158 token/s。我这边无法直接打开 Reddit 页面，这条来自搜索摘要，作者用户名未能逐字核对。
              </li>
              <li>
                SGLang 官方账号 <Out href={sglUrl}>@sgl_project</Out>：RTX 5090 单并发 512.1 token/s；他们还做了 Paged Experts，16 GB 的 Blackwell 显卡能跑到 102 token/s，建议配 64 GB 内存。这是推理引擎方自己的数据。
              </li>
            </ul>
          </section>

          <section className={styles.section} id="limits">
            <h2>7. 它不擅长什么，用之前要知道</h2>
            <ul>
              <li>
                <strong>难编程别指望超过大模型。</strong> 独立机构测的 FrontierCode-AA 2.0，它 16.1，Qwen3.8-Flash-Next 27.1。有位用户 <Out href={vibeUrl}>@vibemapper</Out> 在 36 GB Mac 上 64K 提示词后测它：写出来 183–194 token/s，但自己的 16 个编程测试只得 11.1 分（7 次运行 9–13 分），Inkling 2 Mini 是 15 分、104 token/s。这是一个人的小样本，只说明「快不等于好」。
              </li>
              <li><strong>「3B 激活」不等于小内存。</strong> 见上文，文件 33–37 GB 起，24 GB 的机器要走 SSD 卸载和低比特量化。</li>
              <li><strong>啰嗦。</strong> Artificial Analysis 评测里它输出了同级中位数约 1.8 倍的 token；本地跑时间会被拉长。</li>
              <li>
                <strong>非英语要抽检。</strong> 上面这篇二手汇总文章提到，有用户用德语测试时看到夹杂英文词和拼写错误，也有人在德语回答里看到中文字符，换采样参数后消失。官方模型卡没有列出支持语言和中文评测，所以用于中文内容创作前，请自己用你的稿子试一遍。
              </li>
              <li>
                <strong>新模型支持很新。</strong> 官方模型卡写的是需要各框架的最新版本；Unsloth 要求 llama.cpp 最新 <code>master</code>；mlx-lm 的支持还在合入。遇到「不识别架构」先升级。
              </li>
              <li><strong>榜单只能当参考。</strong> 官方榜单里赢得最多的两项是自测。官方也说 Work360 是自家基准。</li>
              <li>
                <strong>有人做了「去审查」变体。</strong> 这是非官方的二次改造，不是 Qwen 发布的。本站不提供、也不推荐。仅陈述一条实测事实：<Out href={btheUrl}>@bthemouth</Out> 用 Hermes Agent 在 Mac 上跑 Exercism 任务，一个名为 OBLITERATED 的变体做对 11/11，和原版一样，但 token 用量是原版的 8.2 倍、耗时 35 分钟对 5 分钟，只跑了 44 题里的 11 题、一次运行。
              </li>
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
            <p>
              下面几篇是本站已有的 Codex、Antigravity 和模型教程。Qwen4-35B-A3B 能不能接到这些工具的自定义地址，本文没有验证。
            </p>
            <ul>
              <li><Link href={notebookPath}>NotebookLM API 和 MCP：接入 Codex 与 Antigravity</Link></li>
              <li><Link href={remotePath}>Antigravity 远程 Agent：云端浏览器、Automations 和 /swarm</Link></li>
              <li><Link href={upgradePath}>Antigravity 模型升级清单</Link></li>
            </ul>
          </section>

          <section className={styles.section} id="sources">
            <h2>参考链接</h2>
            <h3>官方</h3>
            <ul>
              <li><Out href={modelCardUrl}>Hugging Face 官方模型卡：Qwen/Qwen4-35B-A3B</Out></li>
              <li><Out href={hfBlogUrl}>Hugging Face 官方博客：Welcome Qwen 4</Out></li>
              <li><Out href={qwenCloudUrl}>Qwen Cloud 模型页：qwen4-35b-a3b</Out></li>
              <li><Out href={bailianUrl}>阿里云百炼模型页：qwen4-35b-a3b</Out></li>
              <li><Out href={officialPost}>官方 X 帖：@Alibaba_Qwen（2026-12-04 10:06 北京时间）</Out></li>
              <li><Out href={devsPost}>官方开发者账号：@QwenDevs</Out></li>
            </ul>
            <h3>工具方文档</h3>
            <ul>
              <li><Out href={ollamaUrl}>Ollama：qwen4</Out></li>
              <li><Out href={unslothUrl}>Unsloth：Qwen4 35B-A3B 本地运行指南</Out></li>
              <li><Out href={ggufUrl}>ggml-org GGUF 仓库</Out></li>
              <li><Out href={unslothGgufUrl}>Unsloth GGUF：unsloth/Qwen4-35B-A3B-GGUF</Out></li>
              <li><Out href={bartowskiGgufUrl}>bartowski GGUF：bartowski/Qwen4-35B-A3B-GGUF</Out></li>
              <li><Out href={lmstudioGgufUrl}>LM Studio 社区 GGUF：lmstudio-community/Qwen4-35B-A3B-GGUF</Out></li>
              <li><Out href={hfLmstudioDocsUrl}>Hugging Face：GGUF usage with LM Studio</Out></li>
              <li><Out href={lmstudioDownloadDocsUrl}>LM Studio：Download an LLM</Out></li>
              <li><Out href={llamaPrUrl}>llama.cpp #33626（qwen4_moe 支持）</Out></li>
              <li><Out href={engramReadmeUrl}>Unsloth Engram / n-gram 表说明</Out></li>
            </ul>
            <h3>独立数据与实测</h3>
            <ul>
              <li><Out href={aaUrl}>Artificial Analysis：Qwen4 35B A3B</Out></li>
              <li><Out href={plotlyUrl}>Plotly：数据分析评测</Out></li>
              <li><Out href={metarixUrl}>Metarix：哪些榜单分数站得住（谁测的）</Out></li>
              <li><Out href={simonUrl}>Simon Willison 的实测</Out></li>
              <li><Out href={pratikUrl}>@pratikg 实测</Out></li>
              <li><Out href={otsoaUrl}>@otsoa_d 实测</Out></li>
              <li><Out href={ferrisUrl}>@tferris 实测</Out></li>
              <li><Out href={dustinUrl}>@bigredmachine 实测</Out></li>
              <li><Out href={jcodeUrl}>@jmurillocode 实测</Out></li>
              <li><Out href={vibeUrl}>@vibemapper 对比测试</Out></li>
              <li><Out href={btheUrl}>@bthemouth 变体实测</Out></li>
              <li><Out href={sglUrl}>@sgl_project（SGLang）速度数据</Out></li>
              <li><Out href={redditLaptopUrl}>r/LocalLLaMA：8 GB 显存笔电调优</Out></li>
              <li><Out href={pillitteriUrl}>Pasquale Pillitteri：r/LocalLLaMA 速度与反馈汇总（二手）</Out></li>
              <li><Out href={redditLongUrl}>r/LocalLLaMA：测评与速度长帖</Out></li>
            </ul>
          </section>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
