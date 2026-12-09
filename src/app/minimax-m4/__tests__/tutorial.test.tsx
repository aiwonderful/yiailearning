import fs from 'fs';
import path from 'path';

const root = process.cwd();

const officialUrls = [
  'https://www.minimax.io/blog/m4',
  'https://www.minimax.cn/blog/m4',
  'https://platform.minimax.io/docs/release-notes/models',
  'https://platform.minimax.io/docs/guides/text-generation',
  'https://platform.minimax.io/docs/guides/models-intro',
  'https://platform.minimax.io/docs/api-reference/text-openai-api',
  'https://platform.minimax.io/docs/api-reference/text-anthropic-api',
  'https://platform.minimax.io/docs/pricing/overview',
  'https://platform.minimax.cn/docs/pricing/overview',
  'https://platform.minimax.cn/docs/guides/text-generation',
  'https://platform.minimax.io/docs/guides/quickstart-preparation',
  'https://platform.minimax.io/docs/guides/rate-limits',
  'https://platform.minimax.io/docs/m-plan/intro',
  'https://platform.minimax.io/docs/m-plan/faq',
  'https://platform.minimax.io/docs/m-plan/codex',
  'https://platform.minimax.cn/docs/m-plan/codex',
  'https://github.com/MiniMax-AI/MiniMax-M4',
  'https://github.com/MiniMax-AI/MiniMax-M4/blob/main/docs/MiniMax_M4_Technical_Report.pdf',
  'https://code.minimax.io/tools/minimax-m4',
  'https://x.com/MiniMax_AI/status/2128508504067436763',
  'https://x.com/MiniMax_AI/status/2130170589197611136',
];

const headings: Array<[string, string]> = [
  ['glance', '开头：一句话看懂'],
  ['specs', '1. 它是什么（官方规格）'],
  ['where', '2. 去哪里用'],
  ['api', '3. MiniMax M4 API 快速上手'],
  ['codex', '4. 在 Codex 里用 MiniMax M4'],
  ['price', '5. 价格'],
  ['bench', '6. 官方榜单怎么读（官方数据）'],
  ['showcase', '7. 官方展示的能力案例'],
  ['faq', '8. 常见问题'],
  ['related', '相关阅读'],
  ['sources', '参考链接'],
];

const faqQuestions = [
  'MiniMax M4 是什么时候发布的？',
  'MiniMax M4 有多少参数？',
  'MiniMax M4 开源了吗？能本地部署吗？',
  'MiniMax M4 API 怎么调用？模型名是什么？',
  'MiniMax M4 API 多少钱？',
  'MiniMax M4 能看图片和视频吗？能生成图片或视频吗？',
  '能关掉思考吗？',
  '在哪里用最稳妥？',
];

it('publishes the MiniMax M4 model guide from official sources, without a local call', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(path.join(root, 'src/app/minimax-m4/page.tsx'), 'utf8');
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');
  const works = fs.readFileSync(path.join(root, 'src/data/published-works.ts'), 'utf8');

  expect(sitemap).toContain('/minimax-m4');
  expect(sitemap.indexOf('/minimax-m4')).toBeLessThan(sitemap.indexOf('/nano-banana-3-tutorial'));
  const m4Sitemap = sitemap.slice(
    sitemap.indexOf('/minimax-m4'),
    sitemap.indexOf('/nano-banana-3-tutorial'),
  );
  expect(m4Sitemap).toContain("new Date('2026-12-09')");
  expect(m4Sitemap).toContain('priority: 0.8');
  expect(m4Sitemap).toContain("changeFrequency: 'monthly'");

  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('MiniMax M4 是什么？2.74T 参数、100 万上下文，API 快速上手教程');
  expect(page).toContain('MiniMax M4 是什么？API 接入教程：2.74T 参数、100 万上下文、价格与官方数据');
  expect(page).toContain('minimax-m4');
  expect(page).toContain('minimax m4 api');
  expect(page).toContain('材料核对于 2026-12-09（北京时间，UTC+8）');
  expect(page).toContain('本站没有自己调用过 MiniMax M4');
  expect(page).toContain('模型/工具快讯 · 2026-12-09');
  expect(page).toContain('权重和许可证都还没发布');
  expect(page).toContain('官方称为开源权重模型，但截至 2026-12-09 权重和许可证都还没发布');

  for (const [id, heading] of headings) {
    expect(page).toContain(`id="${id}"`);
    expect(page).toContain(heading);
  }

  for (const question of faqQuestions) {
    expect(page).toContain(question);
  }

  expect(page).toContain('model="MiniMax-M4"');
  expect(page).toContain('"model": "MiniMax-M4"');
  expect(page).toContain('https://api.minimax.io/v1');
  expect(page).toContain('https://api.minimax.cn/v1');
  expect(page).toContain('https://api.minimax.io/anthropic');
  expect(page).toContain('https://api.minimax.cn/anthropic');
  expect(page).toContain('$0.80');
  expect(page).toContain('$3.10');
  expect(page).toContain('$0.05');
  expect(page).toContain('5 元');
  expect(page).toContain('20 元');
  expect(page).toContain('0.3 元');

  for (const url of officialUrls) {
    expect(page).toContain(url);
  }

  for (const file of ['m4-official-benchmark.png', 'm4-official-benchmark-og.jpg']) {
    const image = path.join(root, 'public/images/minimax-m4', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
  expect(page).toContain('图：MiniMax-M4 官方技术报告 Figure 1，来源 GitHub MiniMax-AI/MiniMax-M4。官方数据，本站未复测。');

  expect(page).not.toContain('实测');
  expect(page).not.toContain('已开源');
  expect(page).not.toContain('可以本地部署');
  expect(page).not.toContain('视频生成模型');
  expect(page).not.toContain('Claude Code');
  expect(page).not.toContain('OpenRouter');
  expect(page).not.toContain('Vercel');
  for (const name of ['Cursor', 'Copilot', 'Windsurf', 'Cline', 'Aider', 'Devin', 'OpenCode', 'Tabnine']) {
    expect(page).not.toContain(name);
  }
  expect(page).not.toMatch(/\bContinue\b/);
  expect(page).not.toMatch(/\bRoo\b/);

  const homeCard = home.slice(home.indexOf('href="/minimax-m4"'), home.indexOf('href="/nano-banana-3-tutorial"'));
  expect(home.indexOf('href="/minimax-m4"')).toBeGreaterThan(-1);
  expect(home.indexOf('href="/minimax-m4"')).toBeLessThan(home.indexOf('href="/nano-banana-3-tutorial"'));
  expect(homeCard).toContain('新快讯 · MiniMax M4');
  expect(homeCard).toContain('2.74T / 100 万上下文 / API 上手');
  expect(homeCard).toContain('阅读 MiniMax M4 介绍 →');
  expect(homeCard).not.toContain('实测');

  const resourcesCard = resources.slice(
    resources.indexOf('href="/minimax-m4"'),
    resources.indexOf('href="/nano-banana-3-tutorial"'),
  );
  expect(resources.indexOf('href="/minimax-m4"')).toBeGreaterThan(-1);
  expect(resources.indexOf('href="/minimax-m4"')).toBeLessThan(resources.indexOf('href="/nano-banana-3-tutorial"'));
  expect(resourcesCard).toContain('新快讯 · MiniMax M4');
  expect(resourcesCard).toContain('阅读 MiniMax M4 介绍 →');
  expect(resourcesCard).not.toContain('实测');

  const work = works.slice(works.indexOf("id: 'minimax-m4'"), works.indexOf("id: 'nano-banana-3-tutorial'"));
  expect(work).toContain("href: '/minimax-m4'");
  expect(work).toContain("title: 'MiniMax M4 是什么'");
  expect(work).toContain("kind: 'model-guide'");
  expect(work).toContain("publishedAt: '2026-12-09'");
  expect(work).toContain("updatedAt: '2026-12-09'");
  expect(work).not.toContain('实测');
});
