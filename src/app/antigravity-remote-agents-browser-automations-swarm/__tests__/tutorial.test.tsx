import fs from 'fs';
import path from 'path';

const root = process.cwd();

it('publishes the 2026-12-05 Antigravity remote agents update', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(
    path.join(root, 'src/app/antigravity-remote-agents-browser-automations-swarm/page.tsx'),
    'utf8',
  );
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');

  expect(sitemap).toContain('/antigravity-remote-agents-browser-automations-swarm');
  expect(sitemap).toContain("new Date('2026-12-05')");
  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('Antigravity Remote Agents 大更新：云端浏览器、定时 Automations、/swarm（同日 Core Web Vitals 演示）');
  expect(page).toContain('Antigravity 远程 Agent 大更新：云端浏览器、定时 Automations 和 /swarm');
  expect(page).toContain('没有登录 Antigravity 账号做第一手复测');
  expect(page).toContain('官方<strong>没有</strong>写成 Remote Agents 内置浏览器的能力');
  expect(page).toContain('官方对照表没有把这些能力算进内置浏览器');
  expect(page).toContain('这张表不是远程 Agent 演示图');
  expect(page).toContain('演示画面里出现的是 Core Web Vitals 对照表，不是一张 Lighthouse 报告截图');
  expect(page).toContain('不要把「同一条对话接着跑」写成远程 Automations 的已证实能力');
  expect(page).toContain('免费或 Plus 用户能用远程 Agent 吗？');
  expect(page).toContain('远程 Agent 能自动把我的网站优化到 Core Web Vitals 全部 Pass 吗？');
  expect(page).toContain('Automations 和 /schedule 该用哪一个？');
  expect(page).toContain('/antigravity-model-upgrade-checklist');
  expect(page).toContain('/antigravity-neon-orchestrator-quota');
  expect(page).toContain('Antigravity 模型升级清单');
  expect(page).toContain('Antigravity + Gemini 4 Neon 省额度用法');
  expect(page).not.toContain('Claude Code');
  expect(page).not.toContain('youtube.com/embed');
  expect(page).not.toContain('<iframe');
  expect(page).not.toContain('远程 Agent 可跑 Lighthouse');

  const homeCard = home.indexOf('href="/antigravity-remote-agents-browser-automations-swarm"');
  const homeNotebook = home.indexOf('href="/notebooklm-api-mcp-codex-antigravity"');
  expect(homeCard).toBeGreaterThan(-1);
  expect(homeCard).toBeLessThan(homeNotebook);
  expect(home).toContain('新快讯 · Antigravity');
  expect(home).toContain('阅读远程 Agent 更新快讯 →');
  expect(home).toContain('让 Codex、Antigravity 自动把资料塞进笔记本。');

  const resourcesCard = resources.indexOf('href="/antigravity-remote-agents-browser-automations-swarm"');
  const resourcesNotebook = resources.indexOf('href="/notebooklm-api-mcp-codex-antigravity"');
  expect(resourcesCard).toBeGreaterThan(-1);
  expect(resourcesCard).toBeLessThan(resourcesNotebook);
  expect(resources).toContain('阅读 Install as app 上手指南 →');

  for (const url of [
    'https://x.com/antigravity/status/2129018695574077667',
    'https://x.com/antigravity/status/2129018910209134904',
    'https://x.com/antigravity/status/2129018989087228258',
    'https://x.com/antigravity/status/2129019022134140932',
    'https://x.com/antigravity/status/2128950191965266342',
    'https://www.youtube.com/watch?v=_YIAcXZg9Yk',
    'https://antigravity.google/docs/remote-agents/',
    'https://antigravity.google/docs/build-with-google/',
    'https://antigravity.google/docs/swarm/',
    'https://antigravity.google/blog/gemini-4-carbon-in-google-antigravity/',
  ]) {
    expect(page).toContain(url);
  }

  for (const file of [
    'docs-remote-agents-og.png',
    'browser-poster.jpg',
    'browser-flyby.jpg',
    'automations-poster.jpg',
    'automations-create.jpg',
    'automations-list.jpg',
    'swarm-poster.jpg',
    'swarm-7-workers.jpg',
    'cwv-poster.jpg',
    'cwv-marketplace.jpg',
    'cwv-prompt.jpg',
    'cwv-results-table.jpg',
    'cwv-optimizations.jpg',
    'cwv-guidance-applied.jpg',
  ]) {
    const image = path.join(root, 'public/images/antigravity-remote-agents-browser-automations-swarm', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
});
