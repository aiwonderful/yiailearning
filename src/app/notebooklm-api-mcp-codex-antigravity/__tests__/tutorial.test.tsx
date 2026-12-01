import fs from 'fs';
import path from 'path';

const root = process.cwd();

it('publishes the NotebookLM API and MCP tutorial from the 2026-12-01 sources', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(
    path.join(root, 'src/app/notebooklm-api-mcp-codex-antigravity/page.tsx'),
    'utf8',
  );
  const snippets = fs.readFileSync(
    path.join(root, 'src/app/notebooklm-api-mcp-codex-antigravity/snippets.ts'),
    'utf8',
  );
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');
  const roadmap = fs.readFileSync(path.join(root, 'src/data/roadmap.ts'), 'utf8');
  const upgrade = fs.readFileSync(
    path.join(root, 'src/app/antigravity-model-upgrade-checklist/page.tsx'),
    'utf8',
  );
  const quota = fs.readFileSync(
    path.join(root, 'src/app/antigravity-neon-orchestrator-quota/page.tsx'),
    'utf8',
  );

  expect(sitemap).toContain('/notebooklm-api-mcp-codex-antigravity');
  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('NotebookLM API 和 MCP 教程：接入 Codex 与 Antigravity（2026 实测）');
  expect(page).toContain('NotebookLM 开放 API 和 MCP 实测：让 Codex、Antigravity 自动把资料塞进你的笔记本');
  expect(page).toContain('材料核对于 2026-12-01 约 14:50–15:20（Asia/Shanghai）');
  expect(page).toContain('没有登录任何 Google 账号');
  expect(page).toContain('没有建任何真实笔记本');
  expect(page).toContain('没有实测成功建笔记本');
  expect(page).toContain('不要把本文读成「我们实测成功建了笔记本」');
  expect(page).toContain('官方 MCP 现在只有 7 个工具');
  expect(page).toContain('没有「向笔记本提问」的工具');
  expect(page).toContain('Retrieving information from a notebook');
  expect(page).toContain('不返回资料正文');
  expect(page).toContain('File uploads aren');
  expect(page).toContain('⚠️ 未实测');
  expect(page).toContain('本机模拟服务器测试，token 为假值');
  expect(page).toContain('不是本文的操作步骤');
  expect(page).toContain('没有 --transport 和 --header');
  expect(page).toContain('codex-cli 0.172.0');
  expect(page).toContain('WORKSPACE_ACCOUNT_NOT_SUPPORTED');
  expect(page).toContain('文档未提及');
  expect(page).toContain('不要写成「全球可用」');
  expect(page).toContain('不要写成「无需申请」');
  expect(page).toContain('推断，未实测');
  expect(page).toContain('11 月初就上线了');
  expect(page).toContain('已改名');
  expect(page).not.toContain('2026-07-16');
  expect(page).not.toContain('claude mcp add');
  expect(snippets).toContain('claude mcp add');
  expect(page).toContain('/antigravity-model-upgrade-checklist');
  expect(page).toContain('/antigravity-neon-orchestrator-quota');
  expect(page).toContain('Antigravity 模型升级清单');
  expect(page).toContain('Antigravity + Gemini 4 Neon 省额度用法');
  expect(home).toContain('href="/notebooklm-api-mcp-codex-antigravity"');
  expect(resources).toContain('href="/notebooklm-api-mcp-codex-antigravity"');
  expect(roadmap).toContain('/notebooklm-api-mcp-codex-antigravity');
  expect(upgrade).toContain('/notebooklm-api-mcp-codex-antigravity');
  expect(quota).toContain('/notebooklm-api-mcp-codex-antigravity');

  expect(snippets).toContain('http_headers_helper');
  expect(snippets).toContain('google_credentials');
  expect(snippets).toContain('authProviderType');
  expect(snippets).toContain('x-goog-user-project');
  expect(snippets).toContain('default_tools_approval_mode');
  for (const url of [
    'https://x.com/xiaohu/status/2127244721009590355',
    'https://x.com/songnan1024/status/2127388877736305114',
    'https://x.com/FengshaoL/status/2127522305014370563',
    'https://x.com/2049_sun/status/2127619207475126640',
    'https://x.com/lt5573486353754/status/2127577051167109181',
    'https://x.com/Suchuanyi/status/2127398574010892683',
    'https://developers.google.com/notebook/docs',
    'https://developers.google.com/notebook/docs/quickstart',
    'https://developers.google.com/notebook/docs/mcp',
    'https://developers.google.com/notebook/docs/authentication',
    'https://developers.google.com/notebook/docs/notebooks',
    'https://developers.google.com/notebook/docs/sources',
    'https://developers.google.com/notebook/docs/rate-limits',
    'https://developers.google.com/notebook/docs/roadmap',
    'https://developers.google.com/notebook/docs/terms',
    'https://developers.google.com/notebook/reference/rest',
    'https://cloud.google.com/sdk/docs/install',
    'https://developers.openai.com/codex/mcp',
    'https://developers.openai.com/codex/config-reference',
    'https://antigravity.google/docs/mcp/',
    'https://www.bluemat.ca/article/2026-11-05-brief-1870',
    'https://www.nlmtools.com/blog/notebooklm-api',
    'https://www.geekiki.com/blog/google-api-gemini-notebook-previa-publica-servidor-mcp',
    'https://github.com/jacob-bd/gemini-notebook-mcp-cli',
  ]) {
    expect(page).toContain(url);
  }

  for (const file of [
    'test-03-mcp-tools-list.png',
    'official-mcp-tools-table.png',
    'test-04-tools-call-401.png',
    'official-mcp-endpoint-auth.png',
    'official-quickstart-prereq.png',
    'official-rate-limits.png',
    'official-sources-types.png',
    'official-roadmap.png',
    'test-01-codex-mcp-add.png',
    'test-02-codex-config-get.png',
    'test-05-codex-header-helper.png',
    'codex-mcp-streamable-http.png',
    'antigravity-mcp-app-steps.png',
    'antigravity-mcp-google-credentials.png',
    'xiaohu-notebooklm-logo.jpg',
  ]) {
    const image = path.join(root, 'public/images/notebooklm-api-mcp-codex-antigravity', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
});
