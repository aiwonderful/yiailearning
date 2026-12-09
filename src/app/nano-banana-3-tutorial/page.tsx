import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import styles from './tutorial.module.css';

const pageTitle = 'Nano Banana 3 实测：一句话拆图层、出透明底，做游戏素材全流程';
const title = pageTitle;
const description =
  'Google 2026-12-08 发布 Nano Banana 3：点一下或一句话只改一个物体，把一张图拆成背景、物体、文字图层，直接出透明底 PNG。本文按官方文档整理入口和 API 代码，并放上本站 2026-12-09 在 Gemini App 里、不写代码做出的透明底、拆图层、只改/只抠单个物体结果图。本站在 App 里实测拆图层可用。附 fofr 的游戏 sprite 提示词和 API 价格（与 2.1 相同，8K 为新增档位）。8K 放大本站未测。';
const pagePath = '/nano-banana-3-tutorial';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/nano-banana-3-tutorial';

const blogUrl = 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/';
const geminiAppUrl = 'https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/';
const deepmindUrl = 'https://deepmind.google/models/nano-banana/nano-banana-3/';
const deepmindPost = 'https://x.com/GoogleDeepMind/status/2130347348953845824';
const loganPost = 'https://x.com/OfficialLoganK/status/2130348107565293715';
const loganPricePost = 'https://x.com/OfficialLoganK/status/2130348507618013435';
const imageDocsUrl = 'https://ai.google.dev/gemini-api/docs/image-generation';
const changelogUrl = 'https://ai.google.dev/gemini-api/docs/changelog';
const modelUrl = 'https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3';
const pricingUrl = 'https://ai.google.dev/gemini-api/docs/pricing';
const cloudPricingUrl = 'https://cloud.google.com/vertex-ai/generative-ai/pricing';
const cloudGuideUrl = 'https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3';
const fofrPost = 'https://x.com/fofrAI/status/2130387363301879969';
const pcmagUrl = 'https://www.pcmag.com/news/nano-banana-3-is-here-with-precise-editing-controls-for-objects-layers';

const seedreamPath = '/seedream-5-5-cases';
const gptImagePath = '/gpt-image-2-6-cases';
const qwenPath = '/qwen4-35b-a3b-local-mac-api-guide';

const loganQuote =
  'Support for up to 8K generation (1K and 2K native), improve aspect ratios, better human consistency, and more, all at the same price as Nano Banana 2.1!';

const deepmindQuote =
  'Nano Banana 3 is here. 🍌 Our most precise image model yet is built for step-by-step editing - letting you isolate objects, split scenes into layers, and create transparent backgrounds.';

const fofrPrompt = `Build a fast, simple, finessed web app showcasing Nano Banana 3 (gemini-nano-banana-3) native 4-channel RGBA transparency (response_format.background: 'transparent', mime_type: 'image/png') and multi-frame character consistency. Let people upload any photo as the basis of the sprite. Tuck a few fresh, non-cliche examples behind an Examples drawer, not the main nav. Allow users to pick a view (platformer, isometric, top-down) and an action ("jump"), generate a crisp transparent multi-frame sprite sheet in parallel, test it on a clean interactive canvas (no game graphics or scenery), and export the transparent PNG sheet plus JSON atlas.`;

const siteCompassPrompt = 'A brass steampunk compass game icon with crisp silhouette edges, isolated on a transparent background, no white outline, no outer glow, no drop shadow.';
const siteFoxPrompt = 'A cute chibi fox adventurer with a green scarf and a small backpack, full body, side view, 2D game character style, isolated on a transparent background.';
const siteMugEditPrompt = 'Change only the coffee mug to a red ceramic mug. Keep everything else exactly the same.';
const siteMugExtractPrompt = 'Segment and extract only the coffee mug onto a transparent background. Keep its original position, scale and edge detail. Remove everything else.';

const transparentExample = `from google import genai
import base64
client = genai.Client(http_options={"api_version": "v1beta"})
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input="A brass steampunk compass game icon with crisp silhouette edges, zero white outline, zero outer glow, and zero drop shadow.",
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "aspect_ratio": "1:1",
        "image_size": "2K",
    },
)
with open("compass_icon.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))`;

const layerExample = `from google import genai
import base64
client = genai.Client(http_options={"api_version": "v1beta"})
with open("poster.png", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/png", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Decompose this image into 4 separate full-canvas registered layers, "
                "keeping every element at its EXACT original pixel coordinates and scale "
                "(do not re-center, enlarge, or crop any layer): "
                "(1) the clean, fully inpainted background with all foreground subjects and text removed, "
                "(2) the vermilion torii gate isolated at its exact original position and size on a transparent background, "
                "(3) the calico cat and stone lantern isolated at their exact original position and size on a transparent background, and "
                "(4) the 'KYOTO' title lettering isolated at its exact original position and size on a transparent background."
            ),
        },
    ],
    generation_config={"thinking_level": "high"},
    response_format={
        "type": "image",
        "aspect_ratio": "3:4",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)
layer_index = 0
for step in interaction.steps:
    if step.type == "model_output":
        for content_block in step.content:
            if content_block.type == "image":
                with open(f"layer_{layer_index}.png", "wb") as f:
                    f.write(base64.b64decode(content_block.data))
                layer_index += 1`;

const segmentExample = `from google import genai
import base64
client = genai.Client(http_options={"api_version": "v1beta"})
with open("scene.jpg", "rb") as f:
    image_b64 = base64.b64encode(f.read()).decode("utf-8")
interaction = client.interactions.create(
    model="gemini-nano-banana-3",
    input=[
        {"type": "image", "mime_type": "image/jpeg", "data": image_b64},
        {
            "type": "text",
            "text": (
                "Segment and extract only the red espresso machine onto a transparent background. "
                "Keep the object at its original canvas position, scale, lighting, and edge detail. "
                "Remove all other objects, shadows on the counter, and background."
            ),
        },
    ],
    response_format={
        "type": "image",
        "background": "transparent",
        "mime_type": "image/png",
        "image_size": "2K",
    },
)
with open("espresso_machine.png", "wb") as f:
    f.write(base64.b64decode(interaction.output_image.data))`;

const faqs = [
  {
    question: 'Nano Banana 3 免费吗？',
    answer:
      'Gemini App 里 18 岁以上的用户都能用，但额度按订阅档位不同。API 只有付费档，没有免费档；AI Studio 需要付费 API key，或者是 Google AI Pro / Ultra 订阅用户。',
  },
  {
    question: '价格和 Nano Banana 2.1 一样吗？',
    answer:
      '1K、2K、4K 一样（$0.0336、$0.0504、$0.113 每张，标准档）。8K 是 NB3 新增的档位，$0.3402 每张。Logan Kilpatrick 在发布当天的回复里说「all at the same price as Nano Banana 2.1」。',
  },
  {
    question: '8K 是原生分辨率吗？',
    answer:
      '不是。官方博客写的是原生 1K 和 2K，最高可放大到 8K。4K 和 8K 都是放大出来的。直接放大到 8K 要求输入至少是 2K 档，1K 图要先放大到 2K，再放大到 8K。',
  },
  {
    question: 'Gemini App 里能拆图层吗？',
    answer:
      '官方 App 稿只写了选中单个物体编辑和透明背景，没提图层。PCMag 报道说拆图层首发时只对开发者开放。本站 2026-12-09 在 Gemini App 里实测拆图层可用。官方文档没有写 App 里有这个功能，推出范围可能因账号或地区而不同。开发者仍可以用 API。',
  },
  {
    question: '拆一次图层要花几张图的钱？',
    answer:
      'Google Cloud 定价页脚注说，图层分解里每一层都按单独一张图计费。拆成几层，就大约按几张算。',
  },
  {
    question: '透明底为什么边缘有白边或格子？',
    answer:
      '官方文档说，提示词里写了 "checkerboard"，模型可能把灰白格子画进像素；写了 "white/black/solid background"，边缘可能留浅色或深色描边。只描述主体。',
  },
  {
    question: 'fofr 的提示词是直接出图的吗？',
    answer:
      '不是。那段提示词是让编码模型写一个 sprite 网页应用，应用再去调用 gemini-nano-banana-3。',
  },
  {
    question: '生成的图有水印吗？',
    answer:
      '有。官方说所有用 Nano Banana 3 生成或编辑的图都带不可见的 SynthID 水印和 C2PA Content Credentials。',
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
  keywords: ['Nano Banana 3', 'gemini-nano-banana-3', '透明背景', '图层拆分', '游戏素材', 'sprite', 'Gemini'],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
      images: [{
      url: `${img}/site-compass.webp`,
      width: 1400,
      height: 1400,
      alt: '本站 2026-12-09 实测的透明底黄铜蒸汽朋克指南针图标，RGBA PNG，约 58% 的像素完全透明。',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`${img}/site-compass.webp`],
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
  alpha,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  href?: string;
  link?: string;
  alpha?: boolean;
}) {
  return (
    <figure className={alpha ? `${styles.figure} ${styles.alphaShot}` : styles.figure}>
      <Image src={src} alt={alt} width={width} height={height} />
      <figcaption>
        <span>{caption}</span>
        {href && link ? <Out href={href}>{link}</Out> : null}
      </figcaption>
    </figure>
  );
}

export default function NanoBanana3TutorialPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        材料核对于 2026-12-09（北京时间，UTC+8）。功能说明来自 Google 官方博客、Gemini App 官方稿、DeepMind 模型页和 Gemini API 官方文档；价格来自 Gemini Developer API 官方定价页和 Google Cloud 定价页；fofr 的 sprite 提示词来自他的 X 原帖全文。本站 2026-12-09 在 Gemini App 里、不写代码，实测了透明底、拆图层、只改/只抠单个物体（结果图见文中）。本站在 Gemini App 里实测拆图层可用；官方文档没有写 App 里有这个功能，推出范围可能因账号或地区而不同。8K 放大本站未测；其他未测步骤仍标「未实测」。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>实测教程 · 2026-12-09</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>NANO BANANA 3 · GAME ASSETS</p>
            <h1>{pageTitle}</h1>
            <p className={styles.intro}>
              2026-12-08，Google 发布了图像模型 Nano Banana 3（API 模型名 <code>gemini-nano-banana-3</code>）。这一代主打精确编辑：可以只改一个物体，把一张平面图拆成图层，也可以直接出透明底 PNG。原生输出是 1K 和 2K，最高可放大到 8K。本站 2026-12-09 在 Gemini App 里、不写代码，实测了透明底、拆图层、只改/只抠单个物体。8K 放大本站未测。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#layers">拆图层</a>
              <a href="#transparent">透明底</a>
              <a href="#price">价格</a>
              <Out href={imageDocsUrl}>官方文档 ↗</Out>
            </nav>
          </div>
          <figure className={`${styles.heroPhoto} ${styles.alphaShot}`}>
            <Image
              src={`${img}/site-compass.webp`}
              alt="本站 2026-12-09 实测的透明底黄铜蒸汽朋克指南针。棋盘格是网页垫底，用来显示透明区域。"
              width={1400}
              height={1400}
              priority
            />
            <figcaption>
              <span>图：本站 2026-12-09 实测的透明底指南针。棋盘格是网页垫在图下面的，不是生成进像素里的画面。8K 放大本站未测。</span>
              <a href="#transparent">实测图</a>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 材料核对于 2026-12-09（北京时间，UTC+8）</span>
          <Out href={blogUrl}>官方博客</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#glance">开头 一句话</a>
          <a href="#where">1 去哪里用</a>
          <a href="#transparent">2 透明底</a>
          <a href="#layers">3 拆图层</a>
          <a href="#object">4 只改一个物体</a>
          <a href="#sprite">5 sprite 提示词</a>
          <a href="#pipeline">6 游戏素材流程</a>
          <a href="#price">7 价格和限制</a>
          <a href="#faq">8 FAQ</a>
          <a href="#related">相关阅读</a>
          <a href="#sources">参考链接</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="glance">
            <h2>一句话看懂</h2>
            <p>
              2026-12-08，Google 发布了图像模型 <strong>Nano Banana 3</strong>（API 模型名 <code>gemini-nano-banana-3</code>）。这一代主打「精确编辑」：
            </p>
            <ul>
              <li><strong>只改一个物体</strong>：点一下、涂一下，或者用一句话描述，就能只改图里的一个东西，其余部分不动。</li>
              <li><strong>拆图层</strong>：一句话把一张平面图拆成背景、物体、文字等 3 到 6 层，被挡住的地方会自动补全。</li>
              <li><strong>透明底</strong>：直接生成透明背景的 PNG，或者把照片里的主体抠出来。</li>
              <li><strong>分辨率</strong>：原生 1K、2K，最高可放大到 8K。4K 和 8K 是放大出来的。</li>
              <li><strong>价格</strong>：API 上 1K、2K、4K 的单价和上一代 Nano Banana 2.1 一样，8K 是新增档位。</li>
            </ul>
            <p>
              对做游戏站、小游戏和自媒体配图的人来说，最实用的是<strong>透明底 + 拆图层</strong>：角色、道具、UI 图标可以不用再手动抠图，场景可以拆成前后景做视差滚动。
            </p>
            <p>
              Google DeepMind 在 2026-12-09 01:02（北京时间）的原帖里写道：{deepmindQuote}
              {' '}
              <Out href={deepmindPost}>原帖</Out>
            </p>
          </section>

          <section className={styles.section} id="where">
            <h2>1. 去哪里用</h2>
            <p>
              官方博客（Dec 08, 2026）的措辞是「开始逐步推出」（Starting today, Nano Banana 3 is rolling out globally）。下表按当天的官方入口整理。
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>入口</th>
                    <th>谁能用</th>
                    <th>能用到哪些功能</th>
                    <th>出处</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Gemini App</td>
                    <td>18 岁以上的 Gemini 用户都有，额度按订阅档位不同</td>
                    <td>官方稿：选中单个物体编辑、直接生成透明背景、模板和图库、自定义风格（用 @风格名 调用）；一次最多出 4 张，Google AI Pro / Ultra 最多 10 张。本站 2026-12-09 在 Gemini App 里实测拆图层可用，并实测了透明底、只改杯子和抠杯子。官方稿没写拆图层，推出范围可能因账号或地区而不同。</td>
                    <td>Gemini App 官方稿；拆图层为本站当天实测</td>
                  </tr>
                  <tr>
                    <td>Google Search、Gemini Notebook</td>
                    <td>「面向所有人」逐步推出</td>
                    <td>官方只说可以用 Nano Banana 3</td>
                    <td>官方博客</td>
                  </tr>
                  <tr>
                    <td>Google Flow</td>
                    <td>创作者；Pro / Ultra 有额外工具</td>
                    <td>可以请求 SVG 输出</td>
                    <td>官方博客、DeepMind 模型页</td>
                  </tr>
                  <tr>
                    <td>Google AI Studio</td>
                    <td>需要付费 API key，或者是 Google AI Pro / Ultra 订阅用户</td>
                    <td>开发者功能（透明底、拆图层、放大、SVG 等），界面操作 未实测</td>
                    <td>官方博客</td>
                  </tr>
                  <tr>
                    <td>Gemini API（付费档，没有免费档）</td>
                    <td>开发者</td>
                    <td>全部新功能，包括拆图层、物体分割、硬蒙版、直接放大、SVG 分层</td>
                    <td>API 更新日志、定价页</td>
                  </tr>
                  <tr>
                    <td>Google Antigravity</td>
                    <td>开发者</td>
                    <td>官方列为「For builders」的入口之一</td>
                    <td>官方博客</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className={styles.note}>
              官方 App 稿没有写拆图层。PCMag 报道说这个功能首发时只对开发者开放（AI Studio、Gemini API、Gemini Enterprise Agent Platform）。本站 2026-12-09 在 Gemini App 里实测拆图层可用。官方文档没有写 App 里有这个功能，推出范围可能因账号或地区而不同。开发者仍可以用下面的 API 代码。
            </p>
          </section>

          <section className={styles.section} id="transparent">
            <h2>2. 实操一：出透明底（贴纸、图标、角色立绘）</h2>
            <h3>在 Gemini App 里（不写代码）</h3>
            <p>
              官方说现在可以直接生成透明背景的图，适合做贴纸、图标和设计素材。本站 2026-12-09 在 Gemini App 里、不写代码，用本节末尾的英文提示词出了透明底指南针和狐狸。具体按钮位置官方没给截图说明，本文不写按钮路径。
            </p>
            <p>【示意提示词·本站编写】官方没有原样给过这句中文，本站也没跑过：</p>
            <blockquote className={styles.note}>
              一个黄铜蒸汽朋克风的指南针游戏图标，轮廓边缘清晰，透明背景。
            </blockquote>
            <h3>在 API 里</h3>
            <p>
              关键是 <code>response_format.background</code> 设成 <code>&quot;transparent&quot;</code>，输出 PNG。注意透明底相关功能要用 <code>v1beta</code>。
            </p>
            <p>【代码：官方示例，透明底生成】参数名按 Gemini API 官方文档照抄。</p>
            <pre className={styles.code}>{transparentExample}</pre>
            <Shot
              src={`${img}/compass-transparent.png`}
              alt="官方文档示意图：左侧是透明底的黄铜蒸汽朋克指南针，右侧是把材质改成铜绿后仍保留透明通道的同一只指南针。棋盘格是文档的透明示意，不是本站生成的图。"
              width={1320}
              height={706}
              caption="图：Gemini API 官方文档「Generate a transparent RGBA asset」。左侧是文档里的透明底指南针，右侧是编辑材质后仍保留透明通道。棋盘格是文档用来显示 alpha 的底。下面两张才是本站实测。"
              href={imageDocsUrl}
              link="图像生成文档"
            />
            <p>官方给的透明底提示词注意事项：</p>
            <ul>
              <li>不要写 &quot;checkerboard&quot;（棋盘格），模型可能把灰白格子画进图像像素。上面这张官方示意图里的棋盘格是文档排版，不是提示词。</li>
              <li>不要写 &quot;white background&quot;、&quot;black background&quot;、&quot;solid background&quot;，否则轮廓边缘可能留下浅色或深色描边。只描述主体，或者写 &quot;isolated on a transparent background&quot;。</li>
              <li>玻璃、烟雾、柔和阴影这类半透明效果，要同时写明材质和透明程度。</li>
              <li><code>background: &quot;transparent&quot;</code> 配 <code>mime_type: &quot;image/jpeg&quot;</code> 会返回 <code>400 INVALID_ARGUMENT</code>。</li>
              <li>切 sprite 或算紧贴边框时，把 {'alpha < 16'} 的像素当作空白（空白处可能有 alpha 1 到 5 的零星像素）。</li>
            </ul>
            <h3>本站实测（2026-12-09）</h3>
            <p>
              下面两张是本站 2026-12-09 在 Gemini App 里、不写代码出的透明底图。棋盘格是网页垫在图下面的，用来看出透明区域，不是写进提示词、也不是画进像素里的。
            </p>
            <p>指南针提示词：</p>
            <blockquote className={styles.code}>{siteCompassPrompt}</blockquote>
            <Shot
              src={`${img}/site-compass.webp`}
              alt="本站 2026-12-09 实测的透明底黄铜蒸汽朋克指南针，背景是网页垫的棋盘格。"
              width={1400}
              height={1400}
              caption="本站实测：透明底指南针。原文件 2048×2048 RGBA，大约 58% 的像素完全透明。"
              alpha
            />
            <p>角色提示词：</p>
            <blockquote className={styles.code}>{siteFoxPrompt}</blockquote>
            <Shot
              src={`${img}/site-fox.webp`}
              alt="本站 2026-12-09 实测的透明底 Q 版狐狸冒险者，绿围巾和小背包，侧面全身。"
              width={1050}
              height={1400}
              caption="本站实测：透明底狐狸角色。原文件 1752×2336 RGBA。"
              alpha
            />
          </section>

          <section className={styles.section} id="layers">
            <h2>3. 实操二：一句话拆图层</h2>
            <p>
              API 里<strong>不需要额外参数</strong>：把图传进去，用提示词要求拆成几层，并<strong>点名每一层是什么</strong>。一次请求拆成 3 到 6 张铺满整张画布的 PNG。返回的多张图按顺序就是图层：
            </p>
            <ul>
              <li>第 0 层（第一张返回）：去掉前景并补全后的背景。</li>
              <li>第 1 到 N 层：每个前景主体、道具或图形元素，放在原位置、保持原大小的透明 PNG。</li>
              <li>把第 0 层放最底下，再依次叠上去，就能还原原图，也可以拿来做视差动画。</li>
            </ul>
            <p>【代码：官方示例，海报拆成 4 层】参数名按 Gemini API 官方文档照抄。</p>
            <pre className={styles.code}>{layerExample}</pre>
            <Shot
              src={`${img}/kyoto-layers.png`}
              alt="官方文档示意图：一张京都海报被拆成输入图、补全后的背景、鸟居、坐着的猫，以及 KYOTO 标题和边框。透明层用棋盘格表示。"
              width={1568}
              height={501}
              caption="图：Gemini API 官方文档里的京都海报拆层示意图。从左到右是输入图、第 0 层补全背景、鸟居、猫、标题和边框。棋盘格是文档用来表示透明区域的底。下面是本站自己的拆层结果。"
              href={imageDocsUrl}
              link="图像生成文档"
            />
            <h3>本站实测（2026-12-09）</h3>
            <p>
              本站 2026-12-09 在 Gemini App 里实测拆图层可用，没有写代码。原图是本站在 App 里生成的 3:4 海报。拆层用的就是上面那段官方提示词，原文没有改。第 0 层是补全后的背景，鸟居、猫、石灯和标题都去掉了。第 1 到第 3 层是透明 PNG，物体留在原来的位置和大小。标题层里有 KYOTO 和 JAPAN。透明层下面的棋盘格是网页垫底。官方文档没有写 App 里有拆图层，推出范围可能因账号或地区而不同。开发者仍可以用上面的 API 代码。
            </p>
            <div className={styles.layerGrid}>
              <figure className={`${styles.figure} ${styles.spanAll}`}>
                <Image src={`${img}/site-kyoto-original.webp`} alt="本站生成的京都海报原图，鸟居、猫、石灯和 KYOTO 标题都在画面里。" width={1050} height={1400} />
                <figcaption><span>原图</span></figcaption>
              </figure>
              <figure className={styles.figure}>
                <Image src={`${img}/site-kyoto-layer0.webp`} alt="拆层第 0 层：补全后的背景，鸟居、猫、石灯和标题已去掉。" width={1050} height={1400} />
                <figcaption><span>第 0 层 背景</span></figcaption>
              </figure>
              <figure className={`${styles.figure} ${styles.alphaShot}`}>
                <Image src={`${img}/site-kyoto-layer1.webp`} alt="拆层第 1 层：鸟居留在原位置的透明 PNG。" width={1050} height={1400} />
                <figcaption><span>第 1 层 鸟居</span></figcaption>
              </figure>
              <figure className={`${styles.figure} ${styles.alphaShot}`}>
                <Image src={`${img}/site-kyoto-layer2.webp`} alt="拆层第 2 层：猫和石灯留在原位置的透明 PNG。" width={1050} height={1400} />
                <figcaption><span>第 2 层 猫和石灯</span></figcaption>
              </figure>
              <figure className={`${styles.figure} ${styles.alphaShot}`}>
                <Image src={`${img}/site-kyoto-layer3.webp`} alt="拆层第 3 层：KYOTO 和 JAPAN 标题留在原位置的透明 PNG。" width={1050} height={1400} />
                <figcaption><span>第 3 层 标题</span></figcaption>
              </figure>
            </div>
            <p>官方给的拆图层注意事项：</p>
            <ul>
              <li>拆图层时不要设 <code>background: &quot;transparent&quot;</code>，否则底层背景也会变透明；<code>mime_type</code> 设成 <code>&quot;image/png&quot;</code>，第 0 层才会是 PNG。</li>
              <li><code>aspect_ratio</code> 要和原图一致，否则图层可能错位；复杂版面用 <code>thinking_level: &quot;high&quot;</code>。</li>
              <li>点名每一层（例如「背景、主角、中景道具、标题文字」）比只说「拆成图层」边界更干净。</li>
              <li>第 0 层是整张重新生成的，没被挡住的背景像素也可能有变化。</li>
              <li>复杂的多层拆分可能要几分钟，客户端超时设 300 秒以上。</li>
              <li>
                分层输出是位图 PNG；要可编辑的文字，用 SVG 分层（<code>task: &quot;svg_layering&quot;</code>，API 或 Google Flow），返回带 <code>{'<text>'}</code>、<code>{'<g>'}</code> 的 SVG 和一张压平的 PNG 预览。
              </li>
            </ul>
            <p>
              改单层再合成：官方示例是只改第 0 层背景，再用 Pillow 的 <code>Image.alpha_composite</code> 按顺序把前景层叠回去（见官方文档「Re-composite and swap a single layer」）。
            </p>
          </section>

          <section className={styles.section} id="object">
            <h2>4. 实操三：只改 / 只抠一个物体</h2>
            <p>有三种做法：</p>
            <h3>1. Gemini App 编辑器</h3>
            <p>
              官方说新编辑器能识别画布上的单个物体，选中后只改这个元素。DeepMind 模型页写的是可以用点击、拖动、涂抹或提示词来选。
            </p>
            <h3>2. API 物体分割</h3>
            <p>
              传图 + 描述目标 + <code>background: &quot;transparent&quot;</code>，得到这个物体的透明底 PNG。可以指定「留在原位置」（方便叠回原图）或「居中单独输出」（适合图标、贴纸）。
            </p>
            <p>【代码：官方示例，抠出单个物体】参数名按 Gemini API 官方文档照抄。</p>
            <pre className={styles.code}>{segmentExample}</pre>
            <Shot
              src={`${img}/espresso-cutout.png`}
              alt="官方文档示意图：左侧是厨房台面上的红色咖啡机，右侧是把这台咖啡机按原位置抠到透明底上的结果。棋盘格表示透明。"
              width={1400}
              height={591}
              caption="图：Gemini API 官方文档里的物体分割示意图。左侧是厨房场景，右侧是按原画布位置抠出的红色咖啡机。棋盘格是文档用来表示透明区域的底。下面是本站用杯子做的实测。"
              href={imageDocsUrl}
              link="图像生成文档"
            />
            <ul>
              <li>一次请求可以抠多个物体，每个物体返回一张透明 PNG。</li>
              <li>画面里有很多相似物体时：在一份副本上用红色框、圈或箭头标出目标，把干净原图（图 1）和标注副本（图 2）一起发过去，要求从<strong>图 1</strong>里抠出被标记的物体，避免红线渗到边缘上。</li>
            </ul>
            <h3>3. API 硬蒙版编辑</h3>
            <p>
              给一张和原图尺寸完全一样的黑白 PNG 蒙版（白色 = 要改，黑色 = 保留），只改白色区域。蒙版必须是无损 PNG；底图要在 512×512 到 2K 之间。
            </p>
            <p>
              改透明 PNG 时想保留透明：继续设 <code>background: &quot;transparent&quot;</code>；想换成新场景：设 <code>background: &quot;opaque&quot;</code>。
            </p>
            <h3>本站实测（2026-12-09）</h3>
            <p>
              本站 2026-12-09 在 Gemini App 里实测，没有写代码。原图是本站在 App 里生成的书桌照片，画面里是一只白色杯子。先只改杯子，再把改完的红杯子抠到透明底上，并留在原来的位置。上面的 API 代码是给开发者的另一种做法。
            </p>
            <p>只改杯子的提示词：</p>
            <blockquote className={styles.code}>{siteMugEditPrompt}</blockquote>
            <div className={styles.pair}>
              <Shot
                src={`${img}/site-desk-original.webp`}
                alt="本站生成的书桌照片，台面上是一只白色杯子。"
                width={1400}
                height={1050}
                caption="原图：白色杯子。"
              />
              <Shot
                src={`${img}/site-desk-red-mug.webp`}
                alt="同一张书桌照片，杯子改成了红色陶瓷，其余场景还在，杯子形状略有变化。"
                width={1400}
                height={1050}
                caption="只改杯子之后：场景留着，杯子变成红色陶瓷，形状也略有变化。"
              />
            </div>
            <p>抠出杯子的提示词：</p>
            <blockquote className={styles.code}>{siteMugExtractPrompt}</blockquote>
            <Shot
              src={`${img}/site-mug-extracted.webp`}
              alt="红色杯子按原位置抠到透明底上，周围是网页垫的棋盘格。"
              width={1400}
              height={1050}
              caption="抠出的红色杯子，留在原来的位置。棋盘格是网页垫底。原文件是 RGBA PNG。"
              alpha
            />
            <h3 id="findings">实测结论</h3>
            <ul>
              <li>透明通道是真的：结果是带 alpha 的 RGBA PNG，不是把棋盘格画进画面。</li>
              <li>拆出来的图层留在原来的位置和大小。</li>
              <li>第 0 层把被去掉的前景补全了，背景是干净的。</li>
              <li>只改杯子时，场景其余部分留着，但杯子的形状略有变化。</li>
            </ul>
          </section>

          <section className={styles.section} id="sprite">
            <h2>5. fofr 的游戏 sprite 提示词（原文 + 出处）</h2>
            <p>
              fofr（@fofrAI）在 2026-12-09 03:41（北京时间）发帖说，可以用 Neon（Gemini 4 Neon）加 Nano Banana 3，从一张参考图做出游戏 sprite，并给出了下面这段「做一个这样的应用」的提示词。fofr 说的 Neon 是 Google 的 Gemini 4 Neon。原文逐字如下：
            </p>
            <blockquote className={styles.code}>{fofrPrompt}</blockquote>
            <p>
              原帖：<Out href={fofrPost}>https://x.com/fofrAI/status/2130387363301879969</Out>
            </p>
            <p>
              中文意思：做一个快速、简单、精致的网页应用，展示 Nano Banana 3 原生 4 通道 RGBA 透明（<code>response_format.background: &apos;transparent&apos;</code>、<code>mime_type: &apos;image/png&apos;</code>）和多帧角色一致。用户可以上传任意照片作为 sprite 的基础；几个新鲜、不落俗套的示例放进 Examples 抽屉，不放在主导航。用户可以选视角（横版、等距、俯视）和动作（如 &quot;jump&quot;），并行生成清晰的透明多帧 sprite 表，在一个干净的交互画布上测试（不要游戏画面或场景），最后导出透明 PNG sprite 表和 JSON 图集。
            </p>
            <p>
              这是一段<strong>让编码模型写一个网页应用</strong>的提示词，不是直接生成图片的提示词。怎么用：把这段英文原样交给 <strong>Codex</strong> 或 <strong>Antigravity</strong>，让它写这个小工具；应用要调用 Gemini API，需要一个<strong>付费档</strong>的 API key。本站没有照这段提示词搭过这个应用（未实测）。
            </p>
          </section>

          <section className={styles.section} id="pipeline">
            <h2>6. 游戏素材全流程（把上面几招串起来）</h2>
            <p className={styles.note}>
              透明底、拆图层、只改/只抠单个物体，本站 2026-12-09 在 Gemini App 里已有结果图，没有写代码。sprite 小工具、视差页面和 8K 放大没有整套跑过（未实测）。
            </p>
            <ol className={styles.steps}>
              <li>
                <strong>定角色</strong>：准备一张参考图（照片、手绘或之前生成的角色）。官方文档说 Nano Banana 3 最多可以用 14 张参考图，其中最多 4 张用来保持角色一致。
              </li>
              <li>
                <strong>出透明底角色</strong>：在 API 里用 <code>background: &quot;transparent&quot;</code> 生成角色，或者从照片里把角色抠出来（物体分割）。
              </li>
              <li>
                <strong>做动作帧 / sprite 表</strong>：用 fofr 的提示词让 Codex 或 Antigravity 搭一个 sprite 小工具，选视角和动作，导出透明 PNG sprite 表 + JSON 图集。切图时把 {'alpha < 16'} 当作空白。
              </li>
              <li>
                <strong>做场景分层</strong>：把一张场景图拆成背景 + 中景 + 前景几层（拆图层），在网页里按不同速度滚动，做视差效果。
              </li>
              <li>
                <strong>做 UI 图标和道具</strong>：透明底生成图标，或从画面里抠出道具。
              </li>
              <li>
                <strong>放大</strong>：需要高清时用直接放大（<code>task: &quot;upscale&quot;</code>）到 2K、4K 或 8K。最高可放大到 8K。放大到 8K 要求输入至少是 2K 档；4K、8K 放大建议客户端超时 300 秒以上。8K 放大本站未测。
              </li>
              <li>
                <strong>检查和标注</strong>：生成的图带 SynthID 水印和 C2PA 凭证。发视频或文章时，按平台要求标注 AI 生成内容。
              </li>
            </ol>
          </section>

          <section className={styles.section} id="price">
            <h2>7. 价格和限制</h2>
            <p>
              <strong>Gemini Developer API 官方定价页（2026-12-09 核对）：</strong>
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>输出尺寸</th>
                    <th>Nano Banana 3 标准</th>
                    <th>Nano Banana 3 Batch</th>
                    <th>Nano Banana 2.1 标准</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1K</td>
                    <td>$0.0336 / 张</td>
                    <td>$0.0168 / 张</td>
                    <td>$0.0336 / 张</td>
                  </tr>
                  <tr>
                    <td>2K</td>
                    <td>$0.0504 / 张</td>
                    <td>$0.0252 / 张</td>
                    <td>$0.0504 / 张</td>
                  </tr>
                  <tr>
                    <td>4K</td>
                    <td>$0.113 / 张</td>
                    <td>$0.0567 / 张</td>
                    <td>$0.113 / 张</td>
                  </tr>
                  <tr>
                    <td>8K</td>
                    <td>$0.3402 / 张</td>
                    <td>$0.1701 / 张</td>
                    <td>不提供</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Logan Kilpatrick 在 2026-12-09 01:07（北京时间）回复：&quot;{loganQuote}&quot;
              {' '}
              <Out href={loganPricePost}>原帖</Out>
              。官方博客写的是原生 1K 和 2K，最高可放大到 8K。
            </p>
            <ul>
              <li>按 token 算：输入每百万 $1.50，文字和思考输出每百万 $7.50，图片输出每百万 $30.00（Batch 减半）。</li>
              <li><strong>两个模型都没有 API 免费档。</strong></li>
              <li>图层分解和 SVG 分层：<strong>每一层按单独一张图计费</strong>（Google Cloud 定价页脚注 [5]：Each layer in Layer decomposition and SVG Layering features count as separate images.）。拆成 5 层，大约按 5 张图收钱。</li>
              <li>SVG 分层按普通的文字和图片输出 token 价格计费，没有单独档位。</li>
              <li>直接放大：每张输入图消耗 1,120 个输入 token；输出按实际解码出的分辨率档位计费。</li>
              <li>Gemini App：18 岁以上用户都有，额度按订阅档位不同。App 里的具体免费额度官方没写数字，<strong>未核实</strong>。</li>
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
              <li><Link href={seedreamPath}>Seedream 5.5 案例合集</Link></li>
              <li><Link href={gptImagePath}>GPT Image 2.6 案例合集</Link></li>
              <li><Link href={qwenPath}>Qwen4-35B-A3B 开源上手</Link></li>
            </ul>
          </section>

          <section className={styles.section} id="sources">
            <h2>参考链接</h2>
            <p>下面这些页面都是 2026-12-09 读的。</p>
            <h3>官方</h3>
            <ol>
              <li><Out href={blogUrl}>Google 官方博客《Introducing Nano Banana 3》（Dec 08, 2026）</Out></li>
              <li><Out href={geminiAppUrl}>Google 官方博客（Gemini App）《Introducing Nano Banana 3 and a fresh new image experience in Gemini》（Dec 08, 2026）</Out></li>
              <li><Out href={deepmindUrl}>Google DeepMind 模型页：Nano Banana 3</Out></li>
              <li><Out href={deepmindPost}>Google DeepMind X 原帖（2026-12-09 01:02 北京时间）</Out></li>
              <li><Out href={loganPost}>Logan Kilpatrick 发布帖</Out></li>
              <li><Out href={loganPricePost}>Logan Kilpatrick 价格回复（2026-12-09 01:07 北京时间）</Out></li>
              <li><Out href={imageDocsUrl}>Gemini API 图像生成文档（透明度、图层分解、物体分割、放大、SVG、硬蒙版）</Out></li>
              <li><Out href={changelogUrl}>Gemini API 更新日志（NB3 GA，仅付费档）</Out></li>
              <li><Out href={modelUrl}>Gemini API 模型页 gemini-nano-banana-3</Out></li>
              <li><Out href={pricingUrl}>Gemini Developer API 定价页</Out></li>
              <li><Out href={cloudPricingUrl}>Google Cloud 定价页（脚注 [5]：图层分解和 SVG 分层里每一层都按单独一张图计费）</Out></li>
              <li><Out href={cloudGuideUrl}>Google Cloud 开发者指南</Out></li>
            </ol>
            <h3>第三方 / 作者</h3>
            <ol start={13}>
              <li><Out href={fofrPost}>fofr sprite 提示词原帖（2026-12-09 03:41 北京时间）</Out></li>
              <li><Out href={pcmagUrl}>PCMag：图层拆分首发时只对开发者开放</Out></li>
            </ol>
          </section>
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
