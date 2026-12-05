import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';
import {
  antigravityBearer,
  antigravityGoogleCredentials,
  codexConfigToml,
  notebookHeadersSh,
  officialMcpPrompt,
} from './snippets';
import styles from './tutorial.module.css';

const pageTitle = 'NotebookLM 开放 API 和 MCP 实测：让 Codex、Antigravity 自动把资料塞进你的笔记本';
const title = 'NotebookLM API 和 MCP 教程：接入 Codex 与 Antigravity（2026 实测）';
const description =
  'Google 把 NotebookLM 改名 Gemini Notebook 并开放 API 和官方 MCP（公开预览、免费）。本文实测工具列表，手把手配置 Codex 和 Antigravity，用 AI 批量导入网页、YouTube、PDF，并讲清它现在还不能直接提问的限制。';
const pagePath = '/notebooklm-api-mcp-codex-antigravity';
const pageUrl = `${siteConfig.url}${pagePath}`;
const img = '/images/notebooklm-api-mcp-codex-antigravity';
const upgradePath = '/antigravity-model-upgrade-checklist';
const quotaPath = '/antigravity-neon-orchestrator-quota';

const docsUrl = 'https://developers.google.com/notebook/docs';
const quickstartUrl = 'https://developers.google.com/notebook/docs/quickstart';
const mcpUrl = 'https://developers.google.com/notebook/docs/mcp';
const authUrl = 'https://developers.google.com/notebook/docs/authentication';
const notebooksUrl = 'https://developers.google.com/notebook/docs/notebooks';
const sourcesUrl = 'https://developers.google.com/notebook/docs/sources';
const limitsUrl = 'https://developers.google.com/notebook/docs/rate-limits';
const roadmapUrl = 'https://developers.google.com/notebook/docs/roadmap';
const termsUrl = 'https://developers.google.com/notebook/docs/terms';
const restUrl = 'https://developers.google.com/notebook/reference/rest';
const gcloudUrl = 'https://cloud.google.com/sdk/docs/install';
const codexMcpUrl = 'https://developers.openai.com/codex/mcp';
const codexConfigUrl = 'https://developers.openai.com/codex/config-reference';
const antigravityMcpUrl = 'https://antigravity.google/docs/mcp/';
const notebookWeb = 'https://notebook.google.com';

const xiaohuPost = 'https://x.com/xiaohu/status/2127244721009590355';
const songnanPost = 'https://x.com/songnan1024/status/2127388877736305114';
const fengshaoPost = 'https://x.com/FengshaoL/status/2127522305014370563';
const sunPost = 'https://x.com/2049_sun/status/2127619207475126640';
const ltPost = 'https://x.com/lt5573486353754/status/2127577051167109181';
const suchuanyiPost = 'https://x.com/Suchuanyi/status/2127398574010892683';
const bluematUrl = 'https://www.bluemat.ca/article/2026-11-05-brief-1870';
const nlmToolsUrl = 'https://www.nlmtools.com/blog/notebooklm-api';
const geekikiUrl = 'https://www.geekiki.com/blog/google-api-gemini-notebook-previa-publica-servidor-mcp';
const unofficialUrl = 'https://github.com/jacob-bd/gemini-notebook-mcp-cli';

const cover = 'official-mcp-tools-table.png';
const xiaohuShot = 'xiaohu-notebooklm-logo.jpg';
const toolsShot = 'test-03-mcp-tools-list.png';
const deniedShot = 'test-04-tools-call-401.png';
const endpointShot = 'official-mcp-endpoint-auth.png';
const prereqShot = 'official-quickstart-prereq.png';
const limitsShot = 'official-rate-limits.png';
const typesShot = 'official-sources-types.png';
const roadmapShot = 'official-roadmap.png';
const addShot = 'test-01-codex-mcp-add.png';
const getShot = 'test-02-codex-config-get.png';
const helperShot = 'test-05-codex-header-helper.png';
const codexDocsShot = 'codex-mcp-streamable-http.png';
const appStepsShot = 'antigravity-mcp-app-steps.png';
const credsShot = 'antigravity-mcp-google-credentials.png';

const codexBearerToml = `[mcp_servers.gemini-notebook-api]
url = "https://notebook.googleapis.com/mcp"
bearer_token_env_var = "NOTEBOOK_ACCESS_TOKEN"`;

const codexEnvHeader = 'env_http_headers = { "x-goog-user-project" = "GOOGLE_CLOUD_PROJECT" }';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'NotebookLM API',
    'NotebookLM MCP',
    'Gemini Notebook',
    'Codex MCP',
    'Antigravity MCP',
    'mcp_config.json',
    'config.toml',
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'article',
    images: [{
      url: `${img}/${cover}`,
      width: 1400,
      height: 1000,
      alt: 'Google 官方文档里的 Gemini Notebook MCP 工具表：7 个工具，文件上传不在其中',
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

function Note({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

export default function NotebookLmApiMcpPage() {
  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link href="/resources">资料库</Link>
        <span aria-hidden="true">/</span>
        <span>教程</span>
      </div>
      <p className={styles.copyrightBanner}>
        材料核对于 2026-12-01 约 14:50–15:20（Asia/Shanghai）。官方文档、X 原帖和线程都逐条读过。本站在 Linux 测试机上做了部分实测（Node v24.22.1，codex-cli 0.172.0），见文末实测记录。没有登录任何 Google 账号，没有建任何真实笔记本。需要登录后才能看到的结果按官方文档转述，并标了「文档」或「未实测」。X 互动数据是当时的快照，之后会变。
      </p>
      <header className={styles.hero}>
        <div className={styles.edition}>
          <span>小亦的 AI 学习实验室</span>
          <span>动手教程 · 2026-12-01</span>
        </div>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>GEMINI NOTEBOOK · MCP</p>
            <h1>{pageTitle}</h1>
            <p className={styles.intro}>
              NotebookLM 已经改名 Gemini Notebook，并开放了 API 和官方 MCP。公开预览期间免费。官方 MCP 现在只有 7 个工具：建笔记本、查看、列出、改名，以及加资料、查资料状态。没有「向笔记本提问」的工具，也不能返回带引用的答案。这篇写 Codex 和 Antigravity 怎么自动把资料塞进去，提问仍然在网页里做。
            </p>
            <nav className={styles.heroLinks} aria-label="本页目录">
              <a href="#start">能做什么</a>
              <a href="#codex">接入 Codex</a>
              <a href="#antigravity">接入 Antigravity</a>
              <Out href={mcpUrl}>官方 MCP 文档 ↗</Out>
            </nav>
          </div>
          <figure className={styles.heroPhoto}>
            <Image
              src={`${img}/${cover}`}
              alt="Google 官方 MCP 文档的工具表截图，列出 create_notebook、get_notebook、list_notebooks、update_notebook、create_source、get_source、list_sources 共 7 个工具，并说明文件上传不是 MCP 工具。截图来自 developers.google.com，2026-12-01。"
              width={1400}
              height={1000}
              priority
            />
            <figcaption>
              <span>官方文档：MCP 的 7 个工具，文件上传不在其中。截图来自 Google 官方文档，2026-12-01。</span>
              <Out href={mcpUrl}>MCP 文档</Out>
            </figcaption>
          </figure>
        </div>
        <div className={styles.heroFoot}>
          <span>整理：小亦 · 材料核对于 2026-12-01（Asia/Shanghai）</span>
          <Out href={docsUrl}>Gemini Notebook API 概览</Out>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="教程目录">
          <a href="#start">开头 能做什么</a>
          <a href="#tools">1 官方工具</a>
          <a href="#limits">2 使用门槛</a>
          <a href="#prep">3 准备工作</a>
          <a href="#codex">4 接入 Codex</a>
          <a href="#antigravity">5 接入 Antigravity</a>
          <a href="#prompt">6 配置提示词</a>
          <a href="#scenes">7 三个场景</a>
          <a href="#upload">8 上传本地文件</a>
          <a href="#pitfalls">9 常见坑</a>
          <a href="#faq">10 FAQ</a>
          <a href="#close">11 结语</a>
          <a href="#sources">附录 实测与来源</a>
        </nav>

        <article className={styles.article}>
          <section className={styles.section} id="start">
            <h2>NotebookLM 改名之后，接口能做什么</h2>
            <p>
              11 月 30 日，小互（<Out href={xiaohuPost}>@xiaohu</Out>）发了一条「Google NotebookLM 正式推出 API 和 MCP」，一天多就有 860 多赞、1000 多收藏。其实官方文档 11 月初就上线了，产品现在也已经改名叫 <strong>Gemini Notebook</strong>：旧地址 <code>notebooklm.google.com</code> 会直接跳到 <Out href={notebookWeb}>notebook.google.com</Out>，网页标题就是「Gemini Notebook」（2026-12-01 实测，301 跳转）。Google 没有发发布会或博客公告，正文不写具体上线日，也不写具体改名日期。
            </p>
            <Shot
              src={`${img}/${xiaohuShot}`}
              alt="小互 @xiaohu 2026-11-30 原帖配图：NotebookLM 标志。这是原帖插图，不是 API 或 MCP 的界面截图。"
              width={1200}
              height={675}
              caption="小互（@xiaohu）原帖配图，NotebookLM 标志。可选的原帖引用，不是封面，也不是接口实测图。"
              href={xiaohuPost}
              link="@xiaohu 原帖"
            />
            <p>先说结论，省得你白折腾：</p>
            <ul>
              <li>
                <strong>能做的</strong>：让 Codex 或 Antigravity 帮你自动建笔记本、批量加资料（网页链接、YouTube 视频、纯文本、Markdown），再查每条资料有没有处理成功。PDF、Word、音频、图片这类本地文件，API 也能传，但<strong>不在 MCP 工具里</strong>，要让 Agent 跑一段 REST 请求。
              </li>
              <li>
                <strong>还不能做的</strong>：让 Agent 向笔记本提问、拿带引用的答案；生成音频概览等产出；删除笔记本或资料。官方 Roadmap 把 “Retrieving information from a notebook” 列为计划中，没有时间表。
              </li>
              <li>
                <strong>门槛</strong>：要个人 Google 账号（Workspace 账号暂不支持）、一个 Google Cloud 项目、装 gcloud。预览期免费。
              </li>
            </ul>
            <p>
              原帖说「AI 助手就能直接调用你笔记本里的文档背景来回答问题」。按 Google 官方 MCP 文档和我们实测拿到的工具列表，这句话对不上。官方 MCP 现在只有 7 个工具，没有提问工具。线程里 <Out href={sunPost}>@2049_sun</Out>、<Out href={fengshaoPost}>@FengshaoL</Out>、<Out href={songnanPost}>@songnan1024</Out> 也都指出了这一点。所以目前最实在的用法是：<strong>Agent 负责搬资料，你在 Gemini Notebook 网页里提问、看引用。</strong>
            </p>
            <Shot
              src={`${img}/${roadmapShot}`}
              alt="Google 官方 Roadmap 截图：Retrieving information from a notebook、Generating artifacts、删除等条目标为计划中。截图来自 developers.google.com/notebook/docs/roadmap，2026-12-01。"
              width={1400}
              height={800}
              caption="截图来自 Google 官方文档 Roadmap，2026-12-01。从笔记本检索、生成产出、删除都在计划中，没有时间表。"
              href={roadmapUrl}
              link="Roadmap"
            />
          </section>

          <section className={styles.section} id="tools">
            <h2>1. 官方 MCP 到底有哪些工具</h2>
            <p>
              官方 MCP 服务器地址是 <code>https://notebook.googleapis.com/mcp</code>，走 Streamable HTTP。我们在测试机上直接请求了它的 <code>tools/list</code>（不用登录就能列出工具，真正调用才要登录），拿到的正好是 7 个，名称和官方文档一致，并带 <code>readOnlyHint</code>。<code>initialize</code> 返回的 <code>serverInfo.name</code> 是 <code>StatelessServer</code>。
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>工具名</th>
                    <th>干什么</th>
                    <th>只读？</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>create_notebook</code></td>
                    <td>新建笔记本</td>
                    <td>否</td>
                  </tr>
                  <tr>
                    <td><code>get_notebook</code></td>
                    <td>查看一个笔记本的信息</td>
                    <td>是</td>
                  </tr>
                  <tr>
                    <td><code>list_notebooks</code></td>
                    <td>列出你能访问的笔记本</td>
                    <td>是</td>
                  </tr>
                  <tr>
                    <td><code>update_notebook</code></td>
                    <td>改笔记本名字</td>
                    <td>否</td>
                  </tr>
                  <tr>
                    <td><code>create_source</code></td>
                    <td>往笔记本里加资料：网页链接、YouTube、纯文本、Markdown</td>
                    <td>否</td>
                  </tr>
                  <tr>
                    <td><code>get_source</code></td>
                    <td>查一条资料的处理状态（<code>PROCESSING</code> / <code>ACTIVE</code> / <code>FAILED</code>）</td>
                    <td>是</td>
                  </tr>
                  <tr>
                    <td><code>list_sources</code></td>
                    <td>列出笔记本里的所有资料</td>
                    <td>是</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Shot
              src={`${img}/${toolsShot}`}
              alt="本站 2026-12-01 终端实测：不带登录 POST 官方 MCP 的 tools/list，HTTP 200，返回 7 个工具名。"
              width={1200}
              height={373}
              caption="实测：直接请求官方 MCP 的 tools/list，返回 7 个工具。不带登录。2026-12-01。"
            />
            <Shot
              src={`${img}/${cover}`}
              alt="Google 官方文档 MCP 工具表，与实测的 7 个工具名一致，并写明 File uploads are not available as an MCP tool。"
              width={1400}
              height={1000}
              caption="官方文档：MCP 的 7 个工具，文件上传不在其中。截图来自 Google 官方文档，2026-12-01。"
              href={mcpUrl}
              link="MCP 文档"
            />
            <p>注意两点：</p>
            <ol>
              <li>没有「提问 / 检索」类工具。<code>get_source</code> 返回的是标题、类型、状态、原始链接，<strong>不返回资料正文</strong>。</li>
              <li>官方原话：<code>File uploads aren&apos;t available as an MCP tool</code>。本地文件要走 REST 的 <code>UploadSource</code>（第 8 节）。</li>
            </ol>
            <p>
              不带登录凭据直接调 <code>create_notebook</code>，服务器返回 HTTP 401：<code>Request is missing required authentication credential...</code>。不带 token 的 <code>GET /v1/notebooks</code> 同样是 401，状态是 <code>UNAUTHENTICATED</code> / <code>CREDENTIALS_MISSING</code>。这说明接下来的登录步骤省不掉。
            </p>
            <Shot
              src={`${img}/${deniedShot}`}
              alt="本站 2026-12-01 终端实测：不带凭据调用 create_notebook，HTTP 401，提示缺少认证凭据。"
              width={1200}
              height={394}
              caption="不带凭据调用会返回 401。本站实测，2026-12-01。"
            />
          </section>

          <section className={styles.section} id="limits">
            <h2>2. 使用门槛：账号、费用、额度</h2>
            <p>以下全部来自官方文档（2026-11-19 / 11-20 更新版），不是登录账号后的复测。</p>
            <h3>账号</h3>
            <ul>
              <li>预览期<strong>只支持个人 Google 账号</strong>。用 Google Workspace（公司/学校）账号会报 <code>403 PERMISSION_DENIED</code>（<code>WORKSPACE_ACCOUNT_NOT_SUPPORTED</code>）。</li>
              <li>这个账号必须<strong>先在 Gemini Notebook 网页登录过一次</strong>（<Out href={notebookWeb}>https://notebook.google.com</Out>）。没登录过，建笔记本会报 <code>404 NOT_FOUND</code>（<code>Account not found for user.</code>）。</li>
              <li>需要一个 Google Cloud 项目，并在里面启用 <code>notebook.googleapis.com</code>。</li>
            </ul>
            <Shot
              src={`${img}/${prereqShot}`}
              alt="Google Quickstart 文档的前置条件截图：个人 Google 账号、先打开 Gemini Notebook、启用 notebook.googleapis.com。截图来自官方文档，2026-12-01。"
              width={1400}
              height={1000}
              caption="截图来自 Google 官方文档 Quickstart 前置条件，2026-12-01。"
              href={quickstartUrl}
              link="Quickstart"
            />
            <h3>认证</h3>
            <ul>
              <li>只支持 OAuth 2.0，<strong>不支持 API Key</strong>。</li>
              <li>需要的 scope：<code>https://www.googleapis.com/auth/notebook</code>（读写）。另有只读 scope <code>https://www.googleapis.com/auth/notebook.readonly</code>。</li>
              <li>本机开发最省事的是用 gcloud 的 Application Default Credentials（ADC）。这样拿到的 access token <strong>一小时过期</strong>。</li>
              <li>用 ADC 时，每个请求都要带 <code>x-goog-user-project</code> 请求头，值是你的项目 ID。</li>
            </ul>
            <Shot
              src={`${img}/${endpointShot}`}
              alt="Google MCP 文档 Endpoint and authentication 段截图：服务器地址、OAuth、x-goog-user-project。截图来自官方文档，2026-12-01。"
              width={1400}
              height={1000}
              caption="截图来自 Google 官方文档 Endpoint and authentication，2026-12-01。"
              href={mcpUrl}
              link="MCP 文档"
            />
            <h3>费用和额度</h3>
            <ul>
              <li>官方原话：公开预览期间<strong>免费使用</strong>，但有速率和容量限制。预览结束后怎么收费，官方没说。</li>
              <li>每个项目：读请求 100 次/分钟，写请求 100 次/分钟。</li>
              <li>每个用户：<code>CreateSource</code> 20 次/分钟；<code>UploadSource</code> 20 次/分钟；其他方法每种 60 次/分钟。超限返回 <code>429 RESOURCE_EXHAUSTED</code>。</li>
            </ul>
            <p>笔记本和资料数量上限看你的订阅档：</p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>档位</th>
                    <th>每人最多笔记本</th>
                    <th>每个笔记本最多资料</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Free</td>
                    <td>100</td>
                    <td>50</td>
                  </tr>
                  <tr>
                    <td>Plus</td>
                    <td>200</td>
                    <td>100</td>
                  </tr>
                  <tr>
                    <td>Pro</td>
                    <td>500</td>
                    <td>300</td>
                  </tr>
                  <tr>
                    <td>Ultra</td>
                    <td>500</td>
                    <td>600</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Shot
              src={`${img}/${limitsShot}`}
              alt="Google Rate limits 文档截图：预览期免费、每分钟速率，以及 Free、Plus、Pro、Ultra 的笔记本和资料上限。截图来自官方文档，2026-12-01。"
              width={1400}
              height={1700}
              caption="截图来自 Google 官方文档 Rate limits，2026-12-01。"
              href={limitsUrl}
              link="Rate limits"
            />
            <h3>支持的资料类型和限制</h3>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>类型</th>
                    <th>怎么加</th>
                    <th>要求</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>网页</td>
                    <td>MCP <code>create_source</code> 的 <code>webContent.url</code></td>
                    <td>公开的 https 链接，不能有登录墙或付费墙</td>
                  </tr>
                  <tr>
                    <td>YouTube</td>
                    <td>同上</td>
                    <td>公开或不公开（unlisted）视频，必须有字幕</td>
                  </tr>
                  <tr>
                    <td>纯文本 / Markdown</td>
                    <td><code>create_source</code> 的 <code>textContent.content</code></td>
                    <td>最多 50 万词、1 MB</td>
                  </tr>
                  <tr>
                    <td>本地文件</td>
                    <td>REST <code>UploadSource</code>（不在 MCP 里）</td>
                    <td>最大 200 MiB、50 万词。支持 PDF、DOCX、PPTX、ODT、EPUB、RTF、HWP、CSV、TXT、Markdown、各类音频、3GPP 视频、各类图片</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li>Google Drive / Google Docs 链接<strong>不能</strong>当网页资料加，会报 <code>400 INVALID_ARGUMENT</code>（Drive 链接支持在 Roadmap 里）。</li>
              <li>资料是异步处理的，加完要轮询 <code>get_source</code>，直到 <code>ACTIVE</code>（成功）或 <code>FAILED</code>（失败）。</li>
            </ul>
            <Shot
              src={`${img}/${typesShot}`}
              alt="Google Sources 文档截图：网页、YouTube、文本和本地文件的类型与限制。截图来自官方文档，2026-12-01。"
              width={1400}
              height={1000}
              caption="截图来自 Google 官方文档 Sources，2026-12-01。"
              href={sourcesUrl}
              link="Sources"
            />
            <Note>
              地区：官方文档没有写地区限制，也没写候补名单（waitlist），文档只标注 “Early Access Public Preview”。能不能用以你的账号能否正常打开 Gemini Notebook 为准，本文未实测。不要写成「全球可用」，也不要写成「无需申请」。
            </Note>
          </section>

          <section className={styles.section} id="prep">
            <h2>3. 准备工作（只做一次）</h2>
            <p>
              这一步必须你自己在 Mac 的终端里做，因为要在浏览器里登录 Google 账号。<strong>不要把 token 或密码贴给任何 AI。</strong> 下面 5 步来自官方文档。本站测试机没有登录，所以这 5 步标为文档步骤，不是本站跑通的记录。
            </p>
            <ol className={styles.steps}>
              <li>
                <strong>第 1 步：确认账号能用。</strong> 用个人 Gmail 账号打开 <Out href={notebookWeb}>https://notebook.google.com</Out>，登录一次，能看到笔记本列表就行。
              </li>
              <li>
                <strong>第 2 步：装 gcloud。</strong> 按 Google 官方安装说明装 Google Cloud CLI：<Out href={gcloudUrl}>cloud.google.com/sdk/docs/install</Out>。装好后运行：
                <pre className={styles.code}>{`gcloud --version
gcloud auth login`}</pre>
              </li>
              <li>
                <strong>第 3 步：选一个 Cloud 项目并启用 API。</strong> 没有项目的话先在 Google Cloud 控制台新建一个。然后：
                <pre className={styles.code}>{`gcloud projects list --limit=10
export PROJECT_ID="你的项目ID"
gcloud services enable notebook.googleapis.com --project="$PROJECT_ID"`}</pre>
              </li>
              <li>
                <strong>第 4 步：用带 notebook 权限的 ADC 登录。</strong> 普通的 <code>gcloud auth print-access-token</code> 没有这个权限，必须用下面这条。浏览器会弹出 Google 登录和授权页，选第 1 步那个个人账号。
                <pre className={styles.code}>{`gcloud auth application-default login \\
  --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/notebook"`}</pre>
              </li>
              <li>
                <strong>第 5 步：自测一下。</strong> 能列出笔记本就说明通了。返回带 <code>notebooks</code> 数组，或返回空对象，都算成功。如果返回 403 带 <code>WORKSPACE_ACCOUNT_NOT_SUPPORTED</code>，说明你登录的是公司/学校账号；返回 404 <code>Account not found for user.</code>，回到第 1 步先登录 Gemini Notebook 网页。
                <pre className={styles.code}>{`export ACCESS_TOKEN=$(gcloud auth application-default print-access-token)
curl -s "https://notebook.googleapis.com/v1/notebooks" \\
  -H "Authorization: Bearer $ACCESS_TOKEN" \\
  -H "x-goog-user-project: $PROJECT_ID"`}</pre>
              </li>
            </ol>
            <Note>
              ⚠️ 未实测：Cloud 项目是否必须绑定结算账号（信用卡）才能启用这个 API，官方文档没写。预览期 API 本身免费；如果控制台要求绑卡，先停下来确认，不要随手开付费服务。
            </Note>
          </section>

          <section className={styles.section} id="codex">
            <h2>4. 方法一：在 Codex 里接入</h2>
            <p>
              Codex 的 MCP 配置放在 <code>~/.codex/config.toml</code>。官方文档写明：<strong>Codex CLI、IDE 插件和 ChatGPT 桌面版共用这份配置</strong>，配一次三处都能用。ChatGPT 网页版不会读这份本地配置。
            </p>
            <p>
              难点是：官方给的 token 一小时就过期。Codex 正好有一个 <code>http_headers_helper</code> 选项，可以填一个脚本，Codex 连接时运行它取请求头。官方文档还写了，遇到 401/403 时 Codex 会重新跑一次脚本再试。所以推荐写法是用脚本每次现取 token。这个「过期后自动再跑」我们没有用真实 token 验证，见下面的实测说明。
            </p>
            <Shot
              src={`${img}/${codexDocsShot}`}
              alt="OpenAI Codex MCP 文档截图：Streamable HTTP 的 bearer_token_env_var、http_headers、env_http_headers、http_headers_helper。截图来自 developers.openai.com/codex/mcp，2026-12-01。"
              width={1400}
              height={1000}
              caption="截图来自 OpenAI Codex 官方文档，2026-12-01。http_headers_helper 的出处在这里。"
              href={codexMcpUrl}
              link="Codex MCP 文档"
            />
            <h3>推荐写法：用脚本自动取 token</h3>
            <p><strong>第 1 步：新建脚本</strong> <code>~/.codex/notebook-headers.sh</code>：</p>
            <pre className={styles.code}>{notebookHeadersSh}</pre>
            <p>然后给它执行权限，并手动跑一下看看能不能输出一行 JSON：</p>
            <pre className={styles.code}>{`chmod +x ~/.codex/notebook-headers.sh
~/.codex/notebook-headers.sh`}</pre>
            <p><strong>第 2 步：在 <code>~/.codex/config.toml</code> 里加一段</strong>（路径换成你自己的用户名，要写绝对路径）：</p>
            <pre className={styles.code}>{codexConfigToml}</pre>
            <ul>
              <li><code>default_tools_approval_mode = &quot;writes&quot;</code>：只读工具（查笔记本、查资料）直接用，<strong>会写入的工具（建笔记本、加资料、改名）每次先问你</strong>。这个服务器给每个工具都标了是否只读（实测见第 1 节表格），正好配合。线程里 <Out href={suchuanyiPost}>@Suchuanyi</Out> 也提醒过：读和写不该在打开 MCP 时一起送出。</li>
              <li><code>tool_timeout_sec</code>：默认 60 秒，调大一点防止慢请求超时。</li>
            </ul>
            <p><strong>第 3 步：检查。</strong></p>
            <pre className={styles.code}>{`codex mcp list
codex mcp get gemini-notebook-api`}</pre>
            <p>再打开 Codex，输入 <code>/mcp</code>，能看到 <code>gemini-notebook-api</code> 就接上了。先让它干一件只读的事试试：</p>
            <pre className={styles.code}>{`用 gemini-notebook-api 列出我所有的笔记本，只列名字和 name 字段，不要创建任何东西。`}</pre>
            <Shot
              src={`${img}/${getShot}`}
              alt="本站 2026-12-01 实测：codex mcp get 显示 gemini-notebook-api 的 url、env_http_headers 和超时字段。未使用真实 Google token。"
              width={1200}
              height={590}
              caption="实测：补上配置后，codex mcp get 能识别这些字段。2026-12-01。没有用真实 Google 账号调用工具。"
            />
            <Shot
              src={`${img}/${helperShot}`}
              alt="本站 2026-12-01 用本机假 MCP 服务器和假 token 测试：Codex 运行 header 脚本后，initialize 和 tools/list 请求带上了 Authorization 和 x-goog-user-project。"
              width={1200}
              height={655}
              caption="本机模拟服务器测试，token 为假值。Codex 会运行脚本，并把 Authorization 和 x-goog-user-project 两个请求头带上。2026-12-01。"
            />
            <Note>
              我们实测了什么：在测试机上用 codex-cli 0.172.0 搭了一个本地假 MCP 服务器，确认 Codex 会运行这个脚本，并把 <code>Authorization</code> 和 <code>x-goog-user-project</code> 两个请求头都带上（token 用的是假值）。<strong>没有用真实 Google 账号测试 token 过期后的自动刷新。</strong> 推荐配置里的 <code>http_headers_helper</code> 和 <code>default_tools_approval_mode = &quot;writes&quot;</code>，<code>codex mcp get</code> 能正确显示各字段。
            </Note>
            <Note>
              ⚠️ 如果你是从程序坞点开 ChatGPT 桌面版，而不是在终端里启动 Codex，脚本里的 <code>gcloud</code> 可能找不到（环境变量不一样）。遇到这种情况，在终端运行 <code>which gcloud</code>，把脚本里的 <code>gcloud</code> 换成它打印出的完整路径。这一条是推断，未实测。
            </Note>
            <h3>简易写法：用 codex mcp add 加环境变量</h3>
            <p>如果只想临时试一下，可以用命令添加（这条我们实测过）：</p>
            <pre className={styles.code}>{`codex mcp add gemini-notebook-api \\
  --url https://notebook.googleapis.com/mcp \\
  --bearer-token-env-var NOTEBOOK_ACCESS_TOKEN`}</pre>
            <p>它会往 <code>config.toml</code> 写入：</p>
            <pre className={styles.code}>{codexBearerToml}</pre>
            <p>
              <code>codex mcp add</code> 没有加自定义请求头的参数，所以还要手动在这一段下面补一行，让 Codex 从环境变量里读项目 ID：
            </p>
            <pre className={styles.code}>{codexEnvHeader}</pre>
            <p>每次用之前，在同一个终端里设好两个环境变量，再启动 Codex：</p>
            <pre className={styles.code}>{`export NOTEBOOK_ACCESS_TOKEN=$(gcloud auth application-default print-access-token)
export GOOGLE_CLOUD_PROJECT="你的项目ID"
codex`}</pre>
            <p>缺点是 token 一小时后失效，要退出 Codex 重新 export 再启动。</p>
            <Shot
              src={`${img}/${addShot}`}
              alt="本站 2026-12-01 实测：codex mcp add gemini-notebook-api 成功，输出 Added global MCP server。codex-cli 0.172.0。"
              width={1200}
              height={373}
              caption="实测：codex mcp add 写入 url 和 bearer_token_env_var，codex mcp list 显示 enabled，Auth 为 Bearer token。codex-cli 0.172.0。2026-12-01。"
            />
            <Note>
              ⚠️ 网上有教程写 <code>codex mcp add ... --transport http --header &quot;...&quot;</code>，这是把别的客户端的写法套到 Codex 上了。我们查了 codex-cli 0.172.0 的 <code>codex mcp add --help</code>，<strong>没有 --transport 和 --header 这两个参数</strong>，照抄会报错。帮助里能看到的是 <code>--url</code>、<code>--bearer-token-env-var</code>、<code>--env</code> 和 OAuth 相关参数。配置参考里 <code>http_headers_helper</code> 的类型是 string (command)，见 <Out href={codexConfigUrl}>Codex config reference</Out>。
            </Note>
          </section>

          <section className={styles.section} id="antigravity">
            <h2>5. 方法二：在 Antigravity 里接入</h2>
            <p>
              还没配好 Antigravity 模型的，先看 <Link href={upgradePath}>Antigravity 模型升级清单</Link>。
            </p>
            <p>Antigravity 的 MCP 配置文件是 <code>mcp_config.json</code>，有两个位置：</p>
            <ul>
              <li>全局（所有项目都能用）：<code>~/.gemini/config/mcp_config.json</code></li>
              <li>只对某个项目：项目里的 <code>.agents/mcp_config.json</code></li>
            </ul>
            <p><strong>怎么打开这个文件</strong>（官方文档写法）：</p>
            <ul>
              <li><strong>Antigravity App</strong>：左侧栏点 <strong>Customizations</strong> → <strong>Installed</strong> → 往下找到 <strong>MCP Servers</strong> 区域 → 点区域标题上的 <strong>Copy Config File Path</strong> 拿到文件路径，用编辑器打开。</li>
              <li><strong>Antigravity IDE</strong>：Agent 侧边栏顶部点 <strong>…</strong> → <strong>MCP Servers</strong> → <strong>Manage MCP Servers</strong> → <strong>View raw config</strong>。</li>
              <li><strong>Antigravity CLI</strong>：直接编辑上面两个文件；改完在对话框输入 <code>/mcp</code> 打开 MCP 管理面板，能看连接状态、重新加载配置、看日志。</li>
            </ul>
            <Shot
              src={`${img}/${appStepsShot}`}
              alt="Google Antigravity 官方 MCP 文档截图：App、IDE、CLI 打开 mcp_config.json 的入口。截图来自 antigravity.google/docs/mcp，2026-12-01。"
              width={1400}
              height={1000}
              caption="截图来自 Google Antigravity 官方 MCP 文档，2026-12-01。怎么打开配置文件。"
              href={antigravityMcpUrl}
              link="Antigravity MCP 文档"
            />
            <h3>推荐写法：用 Google 凭据（不用手动贴 token）</h3>
            <p>
              Antigravity 官方支持 <code>authProviderType</code> 设为 <code>google_credentials</code>，直接用你本机的 ADC 凭据，也就是第 3 节第 4 步登录的那个。这样不用每小时换 token。
            </p>
            <p>先把配额项目写进 ADC（官方文档要求的一步）：</p>
            <pre className={styles.code}>{`gcloud auth application-default set-quota-project 你的项目ID`}</pre>
            <p>然后在 <code>mcp_config.json</code> 里加：</p>
            <pre className={styles.code}>{antigravityGoogleCredentials}</pre>
            <p>如果文件里已经有别的服务器，只把 <code>gemini-notebook-api</code> 这一段加进已有的 <code>mcpServers</code> 里，不要整个覆盖。</p>
            <Shot
              src={`${img}/${credsShot}`}
              alt="Google Antigravity 官方文档里 google_credentials 的配置示例截图。截图来自 antigravity.google/docs/mcp，2026-12-01。本文没有在 Antigravity 里加载它。"
              width={1400}
              height={1000}
              caption="截图来自 Google Antigravity 官方 MCP 文档，2026-12-01。google_credentials 示例。本文没有在 Antigravity 里加载这份配置。"
              href={antigravityMcpUrl}
              link="Antigravity MCP 文档"
            />
            <Note>
              ⚠️ 未实测：Antigravity 官方文档只说明了 <code>google_credentials</code> 会附上 ADC 凭据，没有专门拿 Gemini Notebook 举例。它取到的 token 是否带 <code>notebook</code> 权限，我们没法在没登录的机器上验证。<code>headers</code> 里的 <code>x-goog-user-project</code> 是按 Gemini Notebook 文档的要求加的，和 <code>authProviderType</code> 同时写是否会冲突，也未实测。这两份 JSON 只做了语法校验，没有在 Antigravity 里加载。如果连上后调用工具报 401/403，就换下面的备用写法。
            </Note>
            <h3>备用写法：直接写 token（一小时有效）</h3>
            <pre className={styles.code}>{antigravityBearer}</pre>
            <p>
              token 用 <code>gcloud auth application-default print-access-token</code> 取，自己粘进文件，<strong>不要发到对话框里让 Agent 帮你填</strong>。过期后重新取一次、替换、在 <code>/mcp</code> 面板或 App 里重启这个服务器。注意这个文件是明文，别提交到 Git。
            </p>
            <p>
              <strong>权限</strong>：Antigravity 官方文档写明，没配置过的 MCP 工具默认是 Ask 模式，每次调用都要你批准。新手保持默认就好。熟练后如果嫌烦，可以在权限策略里放行只读工具，比如 <code>mcp(gemini-notebook-api/list_notebooks)</code>；不建议直接放行整个服务器 <code>mcp(gemini-notebook-api/*)</code>。也可以在配置里用 <code>disabledTools</code> 把 <code>update_notebook</code> 藏起来。
            </p>
          </section>

          <section className={styles.section} id="prompt">
            <h2>6. 用官方「配置提示词」行不行</h2>
            <p>
              原帖说的「配置提示词」，在官方 MCP 页和 Quickstart 页都有（点 <strong>Show prompt</strong>）。MCP 页那段提示词让 Agent 依次：检查 gcloud、让你选项目、启用 API、用带 notebook scope 的 ADC 登录、取 token、用 curl 测 <code>tools/list</code>，最后把 <code>gemini-notebook-api</code> 配进当前编程环境。
            </p>
            <p>可以直接贴给 Codex 或 Antigravity 用，但要注意两处：</p>
            <ol>
              <li>
                <strong>提示词最后一步只写了另外两个编程环境的配置方法，没有 Codex，也没有 Antigravity。</strong> 贴之前在末尾加一句，告诉它你用的是哪个，例如：
                <pre className={styles.code}>{`我用的是 Codex，不是 Claude Code 或 Cursor。第 6 步请改成写入 ~/.codex/config.toml，用 http_headers_helper 指向一个取 token 的脚本，不要把 token 明文写进配置。写入前先把要改的内容给我看。`}</pre>
                或者：
                <pre className={styles.code}>{`我用的是 Antigravity。第 6 步请改成写入 ~/.gemini/config/mcp_config.json，优先用 "authProviderType": "google_credentials"，并在 headers 里加 x-goog-user-project。写入前先把要改的内容给我看。`}</pre>
              </li>
              <li>
                <strong>第 3 步的 <code>gcloud auth application-default login</code> 会打开浏览器让你登录</strong>，这一步你自己点，Agent 代替不了。
              </li>
            </ol>
            <p>
              官方提示词原文（MCP 页，2026-11-19 版）见附录。那段原文不是本文的操作步骤。Quickstart 页另有一段提示词，是测 REST API 的（建笔记本 “Agent Quickstart”、加 Gemini API 文档为资料、每 2 秒轮询到 ACTIVE），不必全文放。那一段同样需要你已经登录，本文没有跑。
            </p>
          </section>

          <section className={styles.section} id="scenes">
            <h2>7. 三个可照着做的场景</h2>
            <p>这三个场景按官方工具的能力写成提示词。本站没有登录，所以没有跑通「建好笔记本、资料变成 ACTIVE」。你自己做完第 3 节再贴。</p>
            <h3>场景一：让 Codex 把写教程要用的资料一次性建成笔记本</h3>
            <p>
              适合你写 yilearnai 教程之前的调研。Agent 负责把官方文档、原帖提到的链接、相关 YouTube 视频全塞进一个笔记本；你在 Gemini Notebook 网页里提问、对照引用；最后再回到 Codex 写文章。
            </p>
            <p>在 Codex 里：</p>
            <pre className={styles.code}>{`用 gemini-notebook-api 完成下面的事：
1. 新建一个笔记本，名字叫「yilearnai-选题-NotebookLM API」
2. 把下面这些链接逐个用 create_source 加进去（webContent.url）：
   https://developers.google.com/notebook/docs
   https://developers.google.com/notebook/docs/mcp
   https://developers.google.com/notebook/docs/quickstart
   https://developers.google.com/notebook/docs/sources
   https://developers.google.com/notebook/docs/rate-limits
   https://developers.google.com/notebook/docs/roadmap
3. 每加一条，用 get_source 查状态，每隔几秒查一次，直到 ACTIVE 或 FAILED
4. 最后给我一张表：资料名、状态、失败原因
每分钟不要超过 20 次 create_source。`}</pre>
            <p>做完后：</p>
            <ol>
              <li>打开 <Out href={notebookWeb}>https://notebook.google.com</Out>，进入这个笔记本，问它「这个 API 有哪些限制？」「MCP 和 REST 的区别？」，对照它给的引用核对。</li>
              <li>把你认可的要点复制回 Codex，让它按 yilearnai 的教程格式写草稿。</li>
            </ol>
            <p>
              为什么不直接让 Codex 读链接写文章？也可以。笔记本的价值在于：资料留档，以后同一主题再写续篇时直接复用；网页端问答带引用，方便你自己核对，减少 AI 瞎编。
            </p>
            <h3>场景二：用 Antigravity 给游戏 Wiki 建一个「资料笔记本」</h3>
            <p>适合你维护游戏攻略站时整理资料。在 Antigravity 里（项目是你的 Wiki 仓库）：</p>
            <pre className={styles.code}>{`读 content/ 目录下所有攻略的 Markdown 文件，每个文件用 gemini-notebook-api 的 create_source 作为 textContent（mimeType 用 text/markdown，displayName 用文件名）加进一个新笔记本「Wiki 攻略资料」。
单个文件超过 1MB 的先跳过并列出来。加完后用 list_sources 核对数量，再用 get_source 列出所有 FAILED 的条目。`}</pre>
            <p>（<code>content/</code> 换成你仓库里放攻略的真实目录。）</p>
            <p>然后在 Gemini Notebook 网页里问「哪些攻略提到了某个 Boss 的打法？有没有互相矛盾的地方？」，用来查漏补缺。</p>
            <Note>
              注意：<strong>目前 Antigravity 不能通过这个 MCP 直接回答「Wiki 里怎么说」</strong>，因为没有提问工具。想让 Antigravity 直接根据 Wiki 内容回答，它本来就能读你仓库里的文件，不需要绕笔记本。等官方把「从笔记本检索信息」做出来，这个场景才能完全自动化。另外，免费账号每个笔记本最多 50 条资料。文件多的话，让 Agent 按章节合并成几个大的 Markdown 再加，或者拆成几个笔记本。
            </Note>
            <p>
              Agent 干批量活比较费额度，可以参考 <Link href={quotaPath}>Antigravity + Gemini 4 Neon 省额度用法</Link> 里的 Orchestrator 搭配。
            </p>
            <h3>场景三：做视频选题时，把一批 YouTube 视频收进笔记本</h3>
            <pre className={styles.code}>{`用 gemini-notebook-api 新建笔记本「视频选题-AI 编程工具」，把下面这些 YouTube 链接用 create_source 加进去：
（贴链接）
每条都用 get_source 查到 ACTIVE 或 FAILED。FAILED 的告诉我 error.message，并提醒我是不是因为视频没有字幕。`}</pre>
            <p>官方要求视频公开或不公开（unlisted），而且<strong>必须有字幕</strong>；没字幕会处理失败。</p>
          </section>

          <section className={styles.section} id="upload">
            <h2>8. 上传本地 PDF、音频：MCP 做不到，走 REST</h2>
            <p>MCP 里没有上传工具。要传本地文件，可以让 Codex 帮你跑官方文档里的「简单上传」请求。以 PDF 为例（官方示例，本文没有上传过真实文件）：</p>
            <pre className={styles.code}>{`curl -s -X POST \\
  "https://notebook.googleapis.com/upload/v1/\${NOTEBOOK_NAME}/sources:upload?uploadType=media&source.displayName=Quarterly%20report" \\
  -H "Authorization: Bearer $ACCESS_TOKEN" \\
  -H "x-goog-user-project: $PROJECT_ID" \\
  -H "Content-Type: application/pdf" \\
  --data-binary "@report.pdf"`}</pre>
            <ul>
              <li><code>NOTEBOOK_NAME</code> 是 <code>notebooks/xxxx</code> 这种格式，可以先用 MCP 的 <code>list_notebooks</code> 查到。</li>
              <li><code>Content-Type</code> 要换成文件真实类型，比如 MP3 用 <code>audio/mpeg</code>，PNG 用 <code>image/png</code>。</li>
              <li>单个文件最大 200 MiB；每人每分钟最多 20 次上传。</li>
              <li>上传后资料是 <code>PROCESSING</code>，同样要轮询到 <code>ACTIVE</code>。轮询地址是 <code>{'GET /v1/{source.name}'}</code>。</li>
            </ul>
            <p>给 Codex 的提示词可以这样写：</p>
            <pre className={styles.code}>{`帮我把 ~/Downloads/资料/ 里的 PDF 逐个上传到笔记本 notebooks/xxxx。用 Gemini Notebook REST API 的 UploadSource（uploadType=media，displayName 用文件名，URL 编码），token 用 gcloud auth application-default print-access-token 现取，项目 ID 是 xxx。不要把 token 打印出来。每个文件上传后轮询 GET /v1/ 下该资料的 name，直到 ACTIVE 或 FAILED，最后给我结果表。`}</pre>
            <Note>
              ⚠️ Codex 默认的沙盒可能不允许命令联网，这时它会请求你批准。这一条按 Codex 通常行为推断，未在本文实测。REST 上传 PDF 或音频的实际效果也未实测。
            </Note>
          </section>

          <section className={styles.section} id="pitfalls">
            <h2>9. 常见坑</h2>
            <ol>
              <li><strong>以为能直接问笔记本</strong>：现在不能。MCP 只能建笔记本、加资料、查状态。提问去 Gemini Notebook 网页。</li>
              <li><strong>用了公司/学校账号</strong>：报 <code>403 ... WORKSPACE_ACCOUNT_NOT_SUPPORTED</code>。换个人 Gmail。</li>
              <li><strong>没在网页登录过 Gemini Notebook</strong>：建笔记本报 <code>404 Account not found for user.</code>。</li>
              <li><strong>用了普通的 gcloud token</strong>：<code>gcloud auth print-access-token</code> 没有 notebook 权限，要用带 notebook scope 的 <code>gcloud auth application-default login</code> 登录后，再用 <code>gcloud auth application-default print-access-token</code>。</li>
              <li><strong>忘了项目请求头</strong>：用 ADC 时没带 <code>x-goog-user-project</code> 会报 401/403。</li>
              <li><strong>用了一小时就 401</strong>：token 过期了。Codex 用 <code>http_headers_helper</code> 脚本；Antigravity 用 <code>google_credentials</code>，或手动换 token。</li>
              <li><strong>照抄别的客户端的 mcp add 命令</strong>：官方文档第 6 步的示例带 <code>--transport</code> 和 <code>--header</code>，那不是 Codex 的参数。Codex 没有这两个参数。那段原文放在附录里，不是本文的操作步骤。</li>
              <li><strong>Google Drive / Docs 链接加不进去</strong>：会报 400，Drive 链接还在 Roadmap 里。先导出成 PDF 再走上传。</li>
              <li><strong>YouTube 加完显示 FAILED</strong>：多半是没有字幕，或者视频是私享的。</li>
              <li><strong>网页链接 FAILED</strong>：页面要登录或有付费墙（报 <code>The source is behind a paywall.</code> / <code>The source is unreachable.</code>）。</li>
              <li><strong>一下塞太多</strong>：<code>CreateSource</code> 每人每分钟 20 次，免费账号每个笔记本 50 条。让 Agent 放慢速度，或者先合并资料。</li>
              <li><strong>什么都往里塞</strong>：线程里 <Out href={ltPost}>@lt5573486353754</Out> 的提醒很实用：先定资料来源白名单、让 Agent 去重，否则笔记本很快变乱，网页端问出来的答案也会跟着乱。</li>
              <li><strong>把 token 写进仓库</strong>：Antigravity 备用写法和 Codex 环境变量写法里都有明文 token，别把 <code>.agents/mcp_config.json</code> 这类文件提交到 Git。</li>
              <li>
                <strong>装了第三方「NotebookLM MCP」</strong>：GitHub 上有一些非官方项目（比如 <code>notebooklm-mcp-cli</code>，另一份示例是 <Out href={unofficialUrl}>gemini-notebook-mcp-cli</Out>），功能更多，能提问、生成音频，但走的不是这个官方 API，需要你用浏览器登录让它拿 Google 会话。安全性和稳定性本文没有验证，不推荐新手用主力账号去试。
              </li>
              <li><strong>删不掉测试笔记本</strong>：API 和 MCP 目前没有删除功能，测试建的笔记本要去网页里手动删。</li>
            </ol>
          </section>

          <section className={styles.section} id="faq">
            <h2>10. FAQ</h2>
            <h3>要钱吗？</h3>
            <p>官方写明预览期免费，但有速率和数量限制（见第 2 节）。预览结束后怎么收费，官方没说。</p>
            <h3>需要 API Key 吗？</h3>
            <p>不需要，也不支持。只能用 OAuth（本机就是 gcloud 登录）。详见 <Out href={authUrl}>Authentication</Out>。</p>
            <h3>有没有候补名单，要不要申请？</h3>
            <p>官方文档没有提到候补名单，只标了 Early Access Public Preview。按文档步骤启用 API 就能调用；你的账号是否能成功，我们没法替你实测。文档未提及地区限制。</p>
            <h3>NotebookLM 和 Gemini Notebook 是一个东西吗？</h3>
            <p>是。旧地址 <code>notebooklm.google.com</code> 现在直接跳到 <code>notebook.google.com</code>，页面标题叫 Gemini Notebook。2026-12-01 实测了这次跳转。</p>
            <h3>Codex 和 Antigravity 能同时接吗？</h3>
            <p>能。它们的配置文件是分开的（<code>~/.codex/config.toml</code> 和 <code>~/.gemini/config/mcp_config.json</code>），各配一次就行，共用同一个 Cloud 项目和 gcloud 登录。</p>
            <h3>Agent 能帮我生成音频概览吗？</h3>
            <p>现在不能，「Generating artifacts」在 Roadmap 里。见 <Out href={roadmapUrl}>Roadmap</Out>。</p>
            <h3>手机上的 ChatGPT 能用吗？</h3>
            <p>Codex 文档写明 ChatGPT 网页版不会读本地的 Codex 配置。本文的配置只对你 Mac 上的 Codex CLI、IDE 插件和 ChatGPT 桌面版有效。</p>
            <h3>Antigravity 里有没有一键安装？</h3>
            <p>本文撰写时没在 Antigravity 官方文档里看到 Gemini Notebook 被列为内置 MCP。你可以在 App 的 MCP Servers 里点 <strong>Add MCP Server (+)</strong> 搜一下，搜不到就按第 5 节手动配。（未实测）</p>
          </section>

          <section className={styles.section} id="close">
            <h2>11. 结语</h2>
            <p>
              一句话总结：这次开放的接口更像是「自动搬运工」，还不是「外挂大脑」。现在就能省掉手动上传资料的功夫，等官方把「从笔记本检索」做出来，Codex 和 Antigravity 才能真正边写边引用你的笔记本。
            </p>
            <p>
              还没配好 Antigravity 模型的，先看 <Link href={upgradePath}>Antigravity 模型升级清单</Link>。Agent 干批量活比较费额度，可以参考 <Link href={quotaPath}>Antigravity + Gemini 4 Neon 省额度用法</Link> 里的 Orchestrator 搭配。
            </p>
          </section>

          <section className={styles.section} id="sources">
            <h2>附录：官方提示词、实测记录与来源</h2>
            <h3>附录 A：官方配置提示词原文</h3>
            <p>
              下面整段来自 Google 官方文档（MCP 页，2026-11-19 版）。第 6 步只写了 Claude Code 和 Cursor。用 Codex 或 Antigravity 的请看第 6 节补充。<strong>这段原文不是本文的操作步骤，不要执行第 6 步里的 Claude Code 命令。</strong>
            </p>
            <pre className={styles.code}>{officialMcpPrompt}</pre>
            <h3>实测记录（2026-12-01，Asia/Shanghai）</h3>
            <p>
              测试环境：本站 Linux 测试机，Node v24.22.1，codex-cli 0.172.0。<strong>未登录任何 Google 或 OpenAI 账号，未建任何真实笔记本。</strong> 没有实测成功建笔记本。
            </p>
            <div className={styles.tableWrap}>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>测了什么</th>
                    <th>结果</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td><code>codex mcp add</code>，带 <code>--url</code> 和 <code>--bearer-token-env-var NOTEBOOK_ACCESS_TOKEN</code></td>
                    <td>成功。输出 <code>Added global MCP server &apos;gemini-notebook-api&apos;.</code>，<code>config.toml</code> 写入 <code>url</code> 和 <code>bearer_token_env_var</code>；<code>codex mcp list</code> 显示 enabled，Auth 为 Bearer token。见 <code>{addShot}</code>。</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>手动补 <code>env_http_headers</code>、超时设置后 <code>codex mcp get</code></td>
                    <td>Codex 正确识别 <code>x-goog-user-project=GOOGLE_CLOUD_PROJECT</code>。见 <code>{getShot}</code>。</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>直接 POST <code>tools/list</code>（不带 token）</td>
                    <td>HTTP 200，返回 7 个工具，名称与官方文档一致，并带 <code>readOnlyHint</code>；<code>initialize</code> 返回 <code>serverInfo.name = StatelessServer</code>。见 <code>{toolsShot}</code>。</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>不带 token 调 <code>create_notebook</code>；不带 token GET <code>/v1/notebooks</code></td>
                    <td>均 HTTP 401，<code>UNAUTHENTICATED</code> / <code>CREDENTIALS_MISSING</code>。见 <code>{deniedShot}</code>。</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>本机假 MCP 服务器 + Codex 两种请求头写法，用假 token</td>
                    <td>两种写法下 Codex 发出的 <code>initialize</code>、<code>tools/list</code> 都带上了 <code>Authorization: Bearer ...</code> 和 <code>x-goog-user-project</code>。<code>codex exec</code> 因没登录 OpenAI，模型请求 401，但 MCP 连接在此之前已完成。见 <code>{helperShot}</code>。本机模拟服务器测试，token 为假值。</td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td><code>codex mcp add --help</code></td>
                    <td>只有 <code>--url</code>、<code>--bearer-token-env-var</code>、<code>--env</code>、OAuth 相关参数；没有 --transport 和 --header。</td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>推荐配置（<code>http_headers_helper</code> + <code>default_tools_approval_mode = &quot;writes&quot;</code>）能否被 Codex 解析</td>
                    <td><code>codex mcp get</code> 正确显示各字段。</td>
                  </tr>
                  <tr>
                    <td>8</td>
                    <td>Antigravity 两份 <code>mcp_config.json</code> 示例</td>
                    <td>只做了 JSON 语法校验（通过），<strong>没有在 Antigravity 里加载</strong>。⚠️ 未实测连接。</td>
                  </tr>
                  <tr>
                    <td>9</td>
                    <td><code>notebooklm.google.com</code> 跳转</td>
                    <td>301 到 <code>https://notebook.google.com/</code>，页面标题 <code>Gemini Notebook</code>。</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3>没有实测、需要你本人才能做的步骤</h3>
            <ol>
              <li>用个人 Google 账号登录 Gemini Notebook 网页一次。</li>
              <li>选或建 Google Cloud 项目，启用 <code>notebook.googleapis.com</code>（是否需要绑结算账号未知）。</li>
              <li>带 notebook scope 的 <code>gcloud auth application-default login</code> 浏览器授权。</li>
              <li>在 Codex 里真实调用 <code>create_notebook</code> / <code>create_source</code>，以及 token 过期后 <code>http_headers_helper</code> 是否自动刷新。</li>
              <li>Antigravity 的 <code>google_credentials</code> 写法能否带上 notebook 权限，以及它和 <code>headers</code> 同时写是否正常。</li>
              <li>REST 上传 PDF 或音频的实际效果。</li>
            </ol>
            <p>如果要把文章做成「完整跑通」的实测版，需要你在自己的 Mac 上做完前 3 步，再跑一遍场景一，截下 Codex 调用工具、Gemini Notebook 网页里出现资料的画面。本文没有这些画面。</p>
            <h3>原帖与线程</h3>
            <p>public X 读取，2026-12-01 约 14:50 抓取。互动数是快照。</p>
            <ul>
              <li><Out href={xiaohuPost}>@xiaohu（小互）</Out>，2026-11-30 11:33（Asia/Shanghai）。抓取时约 863 赞、1025 收藏、101 转发、115 回复、7.34 万浏览。要点：可让 Agent 把网页、YouTube、PDF、音频、图片、纯文本批量喂进笔记本；文档里有「配置提示词」。其中「AI 助手直接调用笔记本文档回答问题」与官方工具列表不符，正文已纠正。</li>
              <li><Out href={songnanPost}>@songnan1024</Out>，2026-11-30 21:06：MCP 能建本子、塞网页/YouTube/文本，但文件上传不是 MCP 工具，要走 REST 的 UploadSource；gcloud token 一小时过期，突然 401 先查这个。</li>
              <li><Out href={fengshaoPost}>@FengshaoL</Out>，2026-12-01 05:56：官方文档 11 月 2 日就有了；现在只能往里塞资料，还不能直接问它要答案。正文采用「11 月初就上线了文档」，不把这一天写成 Google 的发布公告。</li>
              <li><Out href={sunPost}>@2049_sun</Out>，2026-12-01 12:22：官方 MCP 还不能回答关于笔记本的问题。</li>
              <li><Out href={ltPost}>@lt5573486353754</Out>，2026-12-01 09:34：先定来源白名单、自动去重，否则笔记本变垃圾场。</li>
              <li><Out href={suchuanyiPost}>@Suchuanyi</Out>，2026-11-30 21:45：读和写不该是打开 MCP 时一起送出的权限。</li>
              <li>线程中另有一条推广「会员」的回复，属广告，不引用。</li>
            </ul>
            <h3>官方文档</h3>
            <ul>
              <li><Out href={docsUrl}>概览</Out>（2026-11-19 更新；Early Access Public Preview；仅个人账号）</li>
              <li><Out href={quickstartUrl}>Quickstart</Out></li>
              <li><Out href={mcpUrl}>MCP</Out></li>
              <li><Out href={authUrl}>Authentication</Out></li>
              <li><Out href={notebooksUrl}>Notebooks</Out></li>
              <li><Out href={sourcesUrl}>Sources</Out>（2026-11-20 更新）</li>
              <li><Out href={limitsUrl}>Rate limits and quotas</Out>（2026-11-20 更新）</li>
              <li><Out href={roadmapUrl}>Roadmap</Out></li>
              <li><Out href={termsUrl}>Terms</Out>（受 Google APIs 服务条款与生成式 AI 禁止使用政策约束）</li>
              <li><Out href={restUrl}>REST 参考</Out></li>
              <li><Out href={gcloudUrl}>gcloud 安装</Out></li>
              <li><Out href={codexMcpUrl}>OpenAI Codex MCP</Out></li>
              <li><Out href={codexConfigUrl}>Codex 配置参考</Out></li>
              <li><Out href={antigravityMcpUrl}>Antigravity MCP</Out></li>
            </ul>
            <h3>第三方报道</h3>
            <p>只用于交叉核对时间线，不当主源。</p>
            <ul>
              <li><Out href={bluematUrl}>bluemat，2026-11-05</Out>：提到文档日期在 11 月初，未列提问工具。</li>
              <li><Out href={nlmToolsUrl}>NLM Tools，2026-11-28</Out>：称存档出现在 11 月初，未见 Google 发布公告。</li>
              <li><Out href={geekikiUrl}>geekiki，2026-11-11</Out>：写过一个具体改名日期。未在官方处核实，正文不写具体改名日期，只写已改名。</li>
              <li><Out href={unofficialUrl}>非官方项目示例</Out>：坑 14 提及，不推荐。</li>
            </ul>
            <h3>图片</h3>
            <ul>
              <li><code>{toolsShot}</code>（1200×373）：本站实测。第 1 节。「实测：直接请求官方 MCP 的 tools/list，返回 7 个工具」。</li>
              <li><code>{cover}</code>（1400×1000）：<Out href={mcpUrl}>Google MCP 文档</Out>。封面和第 1 节。「官方文档：MCP 的 7 个工具，文件上传不在其中」。截图来自 Google 官方文档，2026-12-01。</li>
              <li><code>{deniedShot}</code>（1200×394）：本站实测。第 1 节末。「不带凭据调用会返回 401」。</li>
              <li><code>{endpointShot}</code>（1400×1000）：同一 MCP 文档的 Endpoint and authentication 段。第 2 节认证。</li>
              <li><code>{prereqShot}</code>（1400×1000）：<Out href={quickstartUrl}>Quickstart</Out>。第 2 节账号要求。</li>
              <li><code>{limitsShot}</code>（1400×1700）：<Out href={limitsUrl}>Rate limits</Out>。第 2 节额度。</li>
              <li><code>{typesShot}</code>（1400×1000）：<Out href={sourcesUrl}>Sources</Out>。第 2 节资料类型。</li>
              <li><code>{roadmapShot}</code>（1400×800）：<Out href={roadmapUrl}>Roadmap</Out>。开头「还不能做的」。</li>
              <li><code>{addShot}</code>（1200×373）：本站实测。第 4 节简易写法。</li>
              <li><code>{getShot}</code>（1200×590）：本站实测。第 4 节检查步骤。</li>
              <li><code>{helperShot}</code>（1200×655）：本站实测，本机模拟服务器测试，token 为假值。第 4 节推荐写法。</li>
              <li><code>{codexDocsShot}</code>（1400×1000）：<Out href={codexMcpUrl}>OpenAI Codex MCP 文档</Out>。第 4 节，说明 <code>http_headers_helper</code> 出处。截图来自 OpenAI 官方文档，2026-12-01。</li>
              <li><code>{appStepsShot}</code>（1400×1000）：<Out href={antigravityMcpUrl}>Antigravity MCP 文档</Out>。第 5 节「怎么打开配置文件」。截图来自 Google 官方文档，2026-12-01。</li>
              <li><code>{credsShot}</code>（1400×1000）：同一页。第 5 节推荐写法。</li>
              <li><code>{xiaohuShot}</code>（1200×675）：<Out href={xiaohuPost}>@xiaohu 原帖配图</Out>，NotebookLM 标志。作者为小互。不作为封面。</li>
            </ul>
            <p>官方文档截图版权归 Google 或 OpenAI。本站实测截图是测试机终端输出。配图保留出处链接，不改写截图里的界面文案。</p>
            <h3>这次没有核实的</h3>
            <ul>
              <li>真实账号下的完整流程没跑过：建笔记本、加资料、资料变 ACTIVE、Codex 或 Antigravity 里批准工具调用的界面，都没有实测截图。不要把本文读成「我们实测成功建了笔记本」。</li>
              <li>Codex <code>http_headers_helper</code> 在 token 过期后的自动刷新：官方文档写了遇 401/403 会重跑一次脚本；我们只验证了脚本会被执行、请求头会带上，没验证真实过期场景。</li>
              <li>从程序坞启动 ChatGPT 桌面版时脚本找不到 gcloud：推断，未实测。</li>
              <li>Antigravity <code>google_credentials</code> 是否适用于 Gemini Notebook：文档只给通用示例。token 是否含 notebook scope、与 <code>headers</code> 同写是否正常，均 ⚠️ 未实测。</li>
              <li>Antigravity 的 MCP 列表里是否有 Gemini Notebook 一键安装：未查到，也未实测。</li>
              <li>Cloud 项目是否需要绑结算账号：官方文档没写。⚠️ 未实测。</li>
              <li>地区限制、候补名单：官方文档未提及。不要写成「全球可用」或「无需申请」。</li>
              <li>预览结束后的价格：未公布。</li>
              <li>改名的具体日期：第三方文章写过，未在官方处核实。正文只写已改名。</li>
              <li>API 首次上线的具体日子：第三方称文档 11 月初出现。Google 没有发公告。正文只写「11 月初就上线了文档」。</li>
              <li>Codex 沙盒联网需批准：按 Codex 通常行为推断，未在本文实测。</li>
              <li>文章里的 X 互动数字是 2026-12-01 约 14:50 的快照。</li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
