import fs from 'fs';
import path from 'path';

const root = process.cwd();

it('publishes the Qwen4-35B-A3B guide, including the 2026-12-06 GGUF section', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(
    path.join(root, 'src/app/qwen4-35b-a3b-local-mac-api-guide/page.tsx'),
    'utf8',
  );
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');
  const remote = fs.readFileSync(
    path.join(root, 'src/app/antigravity-remote-agents-browser-automations-swarm/page.tsx'),
    'utf8',
  );

  expect(sitemap).toContain('/qwen4-35b-a3b-local-mac-api-guide');
  const qwenSitemap = sitemap.slice(
    sitemap.indexOf('/qwen4-35b-a3b-local-mac-api-guide'),
    sitemap.indexOf('/antigravity-remote-agents-browser-automations-swarm'),
  );
  expect(qwenSitemap).toContain("new Date('2026-12-06')");
  expect(qwenSitemap).not.toContain("new Date('2026-12-05')");
  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('Qwen4-35B-A3B 怎么用？Apache 2.0 开源、GGUF 本地部署、Mac 与 API 实操');
  expect(page).toContain('Qwen4-35B-A3B 开源上手：3B 激活、100 万上下文，Mac 本地和 API 怎么用');
  expect(page).toContain('并增补 GGUF 仓库、量化体积、llama.cpp / Ollama / LM Studio 命令和上下文限制');
  expect(page).toContain('体积按仓库文件字节核对；本站没有下载复测。');
  expect(page).toContain('本站没有自己在 Mac 上跑过这个模型');
  expect(page).toContain('本站没有下载或运行这些 GGUF');
  expect(page).toContain('id="gguf"');
  expect(page).toContain('5. GGUF 本地部署：选哪个仓库、哪种量化');
  expect(page).toContain('5 GGUF 本地');
  expect(page).toContain('6. 真实案例：别人怎么用、跑多快');
  expect(page).toContain('7. 它不擅长什么，用之前要知道');
  expect(page).toContain('8. 常见问题');
  expect(page).toContain('llama serve -hf ggml-org/Qwen4-35B-A3B-GGUF:Q6_K');
  expect(page).toContain('2026-12-06 核对其仓库文件列表时没有');
  expect(page).toContain('谁测的（按官方脚注）');
  expect(page).toContain('它和 Qwen4-Max 是什么关系？');
  expect(page).toContain('能商用吗？');
  expect(page).toContain('免费的网页版在哪用？');
  expect(page).toContain('该选 API 还是本地？');
  expect(page).toContain('我该怎么判断它值不值得换进我的流程？');
  expect(page).toContain('GGUF 该下哪个仓库？');
  expect(page).toContain('GGUF 文件多大，Mac 要多少内存？');
  expect(page).toContain('上下文能开到 100 万吗？');
  expect(page).toContain('Qwen 官方组织没有发布 GGUF。常用来源是 llama.cpp 官方组织的 ggml-org/Qwen4-35B-A3B-GGUF、Unsloth 的 Dynamic 量化、bartowski 的 imatrix 量化，以及 LM Studio 社区仓库。四份都是 Apache 2.0。请不要去下非官方的 uncensored 或 abliterated 量化。');
  expect(page).toContain('常见 4-bit 下载大约 32–37 GB');
  expect(page).toContain('模型原生支持 1,048,576 token，这是能力上限。公开材料没有给出「开到 100 万需要多少内存」的数字。');
  expect(page).toContain('https://huggingface.co/Qwen/Qwen4-35B-A3B');
  expect(page).toContain('/notebooklm-api-mcp-codex-antigravity');
  expect(page).toContain('/antigravity-remote-agents-browser-automations-swarm');
  expect(page).toContain('/antigravity-model-upgrade-checklist');
  expect(page).toContain('NotebookLM API 和 MCP：接入 Codex 与 Antigravity');
  expect(page).not.toContain('Claude Code');
  expect(page).not.toMatch(/https?:\/\/[^\s"'`<>]*(uncensored|abliterated|heretic)/i);
  expect(page).not.toMatch(/huggingface\.co\/[A-Za-z0-9_.\-/]*(uncensored|abliterated|heretic)/i);
  expect(page).not.toMatch(/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]*(uncensored|abliterated|heretic)[A-Za-z0-9_.-]*/);
  expect(remote).toContain('/qwen4-35b-a3b-local-mac-api-guide');

  const homeCard = home.indexOf('href="/qwen4-35b-a3b-local-mac-api-guide"');
  const homeRemote = home.indexOf('href="/antigravity-remote-agents-browser-automations-swarm"');
  expect(homeCard).toBeGreaterThan(-1);
  expect(homeCard).toBeLessThan(homeRemote);
  expect(home).toContain('新快讯 · Qwen');
  expect(home).toContain('阅读 Qwen4-35B-A3B 上手快讯 →');
  expect(home).toContain('并整理了 GGUF 仓库、量化体积和 llama.cpp / Ollama / LM Studio 的跑法');
  expect(home).toContain('阅读远程 Agent 更新快讯 →');

  const resourcesCard = resources.indexOf('href="/qwen4-35b-a3b-local-mac-api-guide"');
  const resourcesRemote = resources.indexOf('href="/antigravity-remote-agents-browser-automations-swarm"');
  expect(resourcesCard).toBeGreaterThan(-1);
  expect(resourcesCard).toBeLessThan(resourcesRemote);
  expect(resources).toContain('阅读 Qwen4-35B-A3B 上手快讯 →');
  expect(resources).toContain('并整理了 GGUF 仓库、量化体积和 llama.cpp / Ollama / LM Studio 的跑法');
  expect(resources).toContain('阅读 Install as app 上手指南 →');

  for (const url of [
    'https://huggingface.co/Qwen/Qwen4-35B-A3B',
    'https://huggingface.co/blog/qwen4',
    'https://www.qwencloud.com/models/qwen4-35b-a3b',
    'https://www.alibabacloud.com/help/zh/model-studio/qwen4-35b-a3b',
    'https://x.com/Alibaba_Qwen/status/2128672205282435077',
    'https://x.com/QwenDevs/status/2128676358192857276',
    'https://ollama.com/library/qwen4',
    'https://unsloth.ai/docs/models/qwen4',
    'https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF',
    'https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF',
    'https://huggingface.co/bartowski/Qwen4-35B-A3B-GGUF',
    'https://huggingface.co/lmstudio-community/Qwen4-35B-A3B-GGUF',
    'https://huggingface.co/docs/hub/lmstudio',
    'https://lmstudio.ai/docs/app/basics/download-model',
    'https://github.com/ggml-org/llama.cpp/pull/33626',
    'https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF/blob/main/engram/README.md',
    'https://artificialanalysis.ai/models/qwen4-35b-a3b',
    'https://plotly.com/blog/qwen4-35b-a3b-plotly-data-analytics-bench/',
    'https://simonwillison.net/2026/Dec/4/qwen4-35b-a3b/',
    'https://metarix.io/qwen4-35b-a3b-benchmarks',
  ]) {
    expect(page).toContain(url);
  }

  for (const file of [
    'benchmark-score.png',
    'benchmark-score-og.jpg',
    'hf-qwen4-arch.png',
    'hf-blog-thumbnail.png',
    'hf-model-card-top.png',
    'ggml-org-gguf.png',
  ]) {
    const image = path.join(root, 'public/images/qwen4-35b-a3b-local-mac-api-guide', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
});
