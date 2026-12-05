import fs from 'fs';
import path from 'path';

const root = process.cwd();

it('publishes the 2026-12-05 Qwen4-35B-A3B local and API guide', () => {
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
  expect(sitemap).toContain("new Date('2026-12-05')");
  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('Qwen4-35B-A3B 怎么用？Apache 2.0 开源、100 万上下文，Mac 本地运行与 API 价格实操');
  expect(page).toContain('Qwen4-35B-A3B 开源上手：3B 激活、100 万上下文，Mac 本地和 API 怎么用');
  expect(page).toContain('350 亿主参数、约 30 亿激活、原生 100 万上下文、Apache 2.0');
  expect(page).toContain('本站没有自己在 Mac 上跑过这个模型');
  expect(page).toContain('谁测的（按官方脚注）');
  expect(page).toContain('它和 Qwen4-Max 是什么关系？');
  expect(page).toContain('能商用吗？');
  expect(page).toContain('免费的网页版在哪用？');
  expect(page).toContain('该选 API 还是本地？');
  expect(page).toContain('我该怎么判断它值不值得换进我的流程？');
  expect(page).toContain('https://huggingface.co/Qwen/Qwen4-35B-A3B');
  expect(page).toContain('/notebooklm-api-mcp-codex-antigravity');
  expect(page).toContain('/antigravity-remote-agents-browser-automations-swarm');
  expect(page).toContain('/antigravity-model-upgrade-checklist');
  expect(page).toContain('NotebookLM API 和 MCP：接入 Codex 与 Antigravity');
  expect(page).not.toContain('Claude Code');
  expect(remote).toContain('/qwen4-35b-a3b-local-mac-api-guide');

  const homeCard = home.indexOf('href="/qwen4-35b-a3b-local-mac-api-guide"');
  const homeRemote = home.indexOf('href="/antigravity-remote-agents-browser-automations-swarm"');
  expect(homeCard).toBeGreaterThan(-1);
  expect(homeCard).toBeLessThan(homeRemote);
  expect(home).toContain('新快讯 · Qwen');
  expect(home).toContain('阅读 Qwen4-35B-A3B 上手快讯 →');
  expect(home).toContain('阅读远程 Agent 更新快讯 →');

  const resourcesCard = resources.indexOf('href="/qwen4-35b-a3b-local-mac-api-guide"');
  const resourcesRemote = resources.indexOf('href="/antigravity-remote-agents-browser-automations-swarm"');
  expect(resourcesCard).toBeGreaterThan(-1);
  expect(resourcesCard).toBeLessThan(resourcesRemote);
  expect(resources).toContain('阅读 Qwen4-35B-A3B 上手快讯 →');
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
  ]) {
    const image = path.join(root, 'public/images/qwen4-35b-a3b-local-mac-api-guide', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
});
