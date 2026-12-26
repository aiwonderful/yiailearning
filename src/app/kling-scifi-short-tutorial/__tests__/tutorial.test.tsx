import fs from 'fs';
import path from 'path';

const root = process.cwd();

const officialUrls = [
  'https://x.com/jiroucaigou/status/2136391244385337603',
  'https://x.com/jiroucaigou',
  'https://kling.ai/document-api/pricing/base/video.md',
  'https://kling.ai/document-api/api/video/4-5-preview/draft-to-video.md',
  'https://kling.ai/document-api/api/video/4-5-preview/image-to-video.md',
  'https://app.klingai.com/global/membership/membership-plan',
  'https://openai.com/chatgpt/pricing/',
  'https://platform.claude.com/docs/en/models/opus-5-6/overview.md',
  'https://claude.com/pricing',
];

it('publishes the Kling sci-fi short tutorial from the public post, without a site run-through', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(
    path.join(root, 'src/app/kling-scifi-short-tutorial/page.tsx'),
    'utf8',
  );
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');
  const works = fs.readFileSync(path.join(root, 'src/data/published-works.ts'), 'utf8');
  const scrollWorld = fs.readFileSync(
    path.join(root, 'src/app/scroll-world-landing-page-tutorial/page.tsx'),
    'utf8',
  );

  expect(sitemap).toContain('/kling-scifi-short-tutorial');
  expect(sitemap.indexOf('/kling-scifi-short-tutorial')).toBeLessThan(sitemap.indexOf('/minimax-m4'));
  const klingSitemap = sitemap.slice(
    sitemap.indexOf('/kling-scifi-short-tutorial'),
    sitemap.indexOf('/minimax-m4'),
  );
  expect(klingSitemap).toContain("new Date('2026-12-26')");
  expect(klingSitemap).toContain('priority: 0.8');
  expect(klingSitemap).toContain("changeFrequency: 'monthly'");

  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('零剪辑基础 2 天拍出 AI 科幻短片：Kling 4.5、GPT 6.3 和 Opus 5.6 六步工作流');
  expect(page).toContain('不会剪辑，也能在两天里做出一部机甲对怪兽的科幻短片');
  expect(page).toContain('材料核对于 2026-12-26（北京时间，UTC+8）');
  expect(page).toContain('上手教程 · 2026-12-26');
  expect(page).toContain('本站没有自己跑过这套流程');
  expect(page).toContain('案例与画面版权归 @jiroucaigou，本文仅使用静帧');
  expect(page).toContain('我的推算');
  expect(page).toContain('我的建议');
  expect(page).toContain('约 69 美元');
  expect(page).toContain('221.141 × 0.066');
  expect(page).toContain('每秒 0.066 美元');
  expect(page).toContain('每秒 0.246 美元');
  expect(page).toContain('GPT-6.3 Astra');
  expect(page).toContain('努力赚钱的菜狗');
  expect(page).toContain('id="glance"');
  expect(page).toContain('id="principle"');
  expect(page).toContain('id="step1"');
  expect(page).toContain('id="step2"');
  expect(page).toContain('id="step3"');
  expect(page).toContain('id="step4"');
  expect(page).toContain('id="step5"');
  expect(page).toContain('id="step6"');
  expect(page).toContain('id="pitfalls"');
  expect(page).toContain('id="cost"');
  expect(page).toContain('id="apply"');
  expect(page).toContain('id="related"');
  expect(page).toContain('id="sources"');
  expect(page).toContain('第 1 步：先确定视频的方向');
  expect(page).toContain('第 2 步：让 AI 生成大概的剧本和时长安排');
  expect(page).toContain('第 3 步：用 GPT 6.3 生成大量参考图');
  expect(page).toContain('第 4 步：用 GPT 写分镜');
  expect(page).toContain('第 5 步：用可灵生成草稿，并用首尾帧固定画面');
  expect(page).toContain('第 6 步：用 Opus 5.6 剪辑并配乐');
  expect(page).toContain('/scroll-world-landing-page-tutorial');
  expect(page).toContain('/gpt-image-2-6-cases');
  expect(page).toContain('/gpt-6-cases');
  expect(page).not.toContain('实测');
  expect(page).not.toContain('Claude Code');

  for (const url of officialUrls) {
    expect(page).toContain(url);
  }

  for (const file of [
    'mecha-port-standoff.jpg',
    'mecha-strike.jpg',
    'sword-clash.jpg',
  ]) {
    const image = path.join(root, 'public/images/kling-scifi-short-tutorial', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }

  const homeCard = home.slice(
    home.indexOf('href="/kling-scifi-short-tutorial"'),
    home.indexOf('href="/minimax-m4"'),
  );
  expect(home.indexOf('href="/kling-scifi-short-tutorial"')).toBeGreaterThan(-1);
  expect(home.indexOf('href="/kling-scifi-short-tutorial"')).toBeLessThan(home.indexOf('href="/minimax-m4"'));
  expect(homeCard).toContain('上手教程 · Kling 4.5');
  expect(homeCard).toContain('阅读 Kling 科幻短片上手教程 →');
  expect(homeCard).not.toContain('实测');

  const resourcesCard = resources.slice(
    resources.indexOf('href="/kling-scifi-short-tutorial"'),
    resources.indexOf('href="/minimax-m4"'),
  );
  expect(resources.indexOf('href="/kling-scifi-short-tutorial"')).toBeGreaterThan(-1);
  expect(resources.indexOf('href="/kling-scifi-short-tutorial"')).toBeLessThan(resources.indexOf('href="/minimax-m4"'));
  expect(resourcesCard).toContain('上手教程 · Kling 4.5');
  expect(resourcesCard).toContain('阅读 Kling 科幻短片上手教程 →');
  expect(resourcesCard).not.toContain('实测');

  const work = works.slice(
    works.indexOf("id: 'kling-scifi-short-tutorial'"),
    works.indexOf("id: 'minimax-m4'"),
  );
  expect(work).toContain("href: '/kling-scifi-short-tutorial'");
  expect(work).toContain("kind: 'tutorial'");
  expect(work).toContain("publishedAt: '2026-12-26'");
  expect(work).toContain("updatedAt: '2026-12-26'");
  expect(work).not.toContain('实测');

  expect(scrollWorld).toContain('/kling-scifi-short-tutorial');
});
