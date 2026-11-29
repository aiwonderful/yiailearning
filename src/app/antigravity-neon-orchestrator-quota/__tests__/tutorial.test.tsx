import fs from 'fs';
import path from 'path';

const root = process.cwd();

it('publishes the Antigravity Neon orchestrator quota tutorial from the 2026-11-29 sources', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(
    path.join(root, 'src/app/antigravity-neon-orchestrator-quota/page.tsx'),
    'utf8',
  );
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');
  const roadmap = fs.readFileSync(path.join(root, 'src/data/roadmap.ts'), 'utf8');

  expect(sitemap).toContain('/antigravity-neon-orchestrator-quota');
  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('材料核对于 2026-11-29 约 19:13（Asia/Shanghai）');
  expect(page).toContain('不是本站在 Antigravity 里的复测');
  expect(page).toContain('不要写成“Neon + Hydrogen 官方实测省 24%”');
  expect(page).toContain('Carbon + Hydrogen');
  expect(page).toContain('Terminal-Bench 4.1');
  expect(page).toContain('不要说成“产品默认就是 High”');
  expect(page).toContain('Gemini 4 Neon High + Gemini 4 Hydrogen High');
  expect(page).toContain('个人工作流，不是官方文档');
  expect(page).toContain('是他的偏好，不是官方建议');
  expect(page).toContain('/antigravity-model-upgrade-checklist');
  expect(page).toContain('Antigravity 模型升级与清单功能');
  expect(page).not.toContain('尚未合并的 PR #15');
  expect(page).toContain('2026-11-30');
  expect(page).toContain('v2.35.0');
  expect(page).toContain('v2.36.0');
  expect(page).toContain('512K');
  expect(page).toContain('未核实');
  expect(home).toContain('href="/antigravity-neon-orchestrator-quota"');
  expect(resources).toContain('href="/antigravity-neon-orchestrator-quota"');
  expect(roadmap).toContain('/antigravity-neon-orchestrator-quota');

  for (const url of [
    'https://x.com/EXM7777/status/2126706945445048661',
    'https://x.com/antigravity/status/2126722791189660143',
    'https://x.com/antigravity/status/2126722795258200237',
    'https://x.com/_mohansolo/status/2124917777630961911',
    'https://x.com/vishalsingh2972/status/2126308088148025672',
    'https://x.com/laopai1990/status/2125797846263984492',
    'https://x.com/laopai1990/status/2126921113540407437',
    'https://x.com/Mars8BitX/status/2126731401374695774',
    'https://x.com/quxiaosheng/status/2126936063986077813',
    'https://x.com/MrCard007/status/2126882169708831144',
    'https://x.com/MiclauMarius/status/2126744669354889509',
    'https://x.com/mlcarldev/status/2123753755279581552',
    'https://antigravity.google/docs/models/',
    'https://antigravity.google/docs/settings/',
    'https://antigravity.google/docs/features/',
    'https://antigravity.google/docs/projects/',
    'https://antigravity.google/docs/rules/',
    'https://antigravity.google/docs/skills/',
    'https://antigravity.google/docs/commands/grill-me/',
    'https://antigravity.google/docs/cli/commands/effort/',
    'https://antigravity.google/docs/changelog/',
    'https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/',
    'https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/',
  ]) {
    expect(page).toContain(url);
  }

  for (const file of [
    'mohansolo-orchestrator-settings-neon-high-hydrogen-high.jpg',
    'exm7777-50h-checklist.jpg',
    'antigravity-official-orchestrator-video-thumb.jpg',
    'antigravity-official-orchestrator-settings-frame.jpg',
  ]) {
    const image = path.join(root, 'public/images/antigravity-neon-orchestrator-quota', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
});
