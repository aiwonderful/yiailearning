import fs from 'fs';
import path from 'path';

const root = process.cwd();

const fofrPrompt =
  "Build a fast, simple, finessed web app showcasing Nano Banana 3 (gemini-nano-banana-3) native 4-channel RGBA transparency (response_format.background: 'transparent', mime_type: 'image/png') and multi-frame character consistency. Let people upload any photo as the basis of the sprite. Tuck a few fresh, non-cliche examples behind an Examples drawer, not the main nav. Allow users to pick a view (platformer, isometric, top-down) and an action (\"jump\"), generate a crisp transparent multi-frame sprite sheet in parallel, test it on a clean interactive canvas (no game graphics or scenery), and export the transparent PNG sheet plus JSON atlas.";

it('publishes the Nano Banana 3 tutorial from official docs, without claiming a native 8K test', () => {
  const sitemap = fs.readFileSync(path.join(root, 'src/app/sitemap.ts'), 'utf8');
  const page = fs.readFileSync(
    path.join(root, 'src/app/nano-banana-3-tutorial/page.tsx'),
    'utf8',
  );
  const home = fs.readFileSync(path.join(root, 'src/app/page.tsx'), 'utf8');
  const resources = fs.readFileSync(path.join(root, 'src/app/resources/page.tsx'), 'utf8');

  expect(sitemap).toContain('/nano-banana-3-tutorial');
  const nanoSitemap = sitemap.slice(
    sitemap.indexOf('/nano-banana-3-tutorial'),
    sitemap.indexOf('/qwen4-35b-a3b-local-mac-api-guide'),
  );
  expect(nanoSitemap).toContain("new Date('2026-12-09')");
  expect(nanoSitemap).toContain('priority: 0.8');
  expect(sitemap.indexOf('/nano-banana-3-tutorial')).toBeLessThan(
    sitemap.indexOf('/qwen4-35b-a3b-local-mac-api-guide'),
  );

  expect(page).toContain('canonical: pageUrl');
  expect(page).toContain('summary_large_image');
  expect(page).toContain('Nano Banana 3 实测：一句话拆图层、出透明底，做游戏素材全流程');
  expect(page).not.toContain('Nano Banana 3 教程：一句话拆图层');
  expect(page).toContain('材料核对于 2026-12-09');
  expect(page).toContain('本站 2026-12-09 在 Gemini App 里、不写代码，实测了透明底、拆图层、只改/只抠单个物体');
  expect(page).toContain('在 Gemini App 里实测拆图层可用');
  expect(page).toContain('推出范围可能因账号或地区而不同');
  expect(page).toContain('8K 放大本站未测');
  expect(page).not.toContain('本站尚未自己出图');
  expect(page).toContain('A brass steampunk compass game icon with crisp silhouette edges, isolated on a transparent background, no white outline, no outer glow, no drop shadow.');
  expect(page).toContain('A cute chibi fox adventurer with a green scarf and a small backpack, full body, side view, 2D game character style, isolated on a transparent background.');
  expect(page).toContain('Change only the coffee mug to a red ceramic mug. Keep everything else exactly the same.');
  expect(page).toContain('Segment and extract only the coffee mug onto a transparent background. Keep its original position, scale and edge detail. Remove everything else.');
  expect(page).toContain('杯子的形状略有变化');
  expect(page).toContain('实测结论');
  expect(page).toContain('最高可放大到 8K');
  expect(page).not.toContain('原生 8K');
  expect(page).not.toContain('native 8K');
  expect(page).toContain('id="where"');
  expect(page).toContain('id="transparent"');
  expect(page).toContain('id="layers"');
  expect(page).toContain('id="object"');
  expect(page).toContain('id="sprite"');
  expect(page).toContain('id="pipeline"');
  expect(page).toContain('id="price"');
  expect(page).toContain('id="faq"');
  expect(page).toContain('1. 去哪里用');
  expect(page).toContain('2. 实操一：出透明底（贴纸、图标、角色立绘）');
  expect(page).toContain('3. 实操二：一句话拆图层');
  expect(page).toContain('4. 实操三：只改 / 只抠一个物体');
  expect(page).toContain('5. fofr 的游戏 sprite 提示词（原文 + 出处）');
  expect(page).toContain('6. 游戏素材全流程（把上面几招串起来）');
  expect(page).toContain('7. 价格和限制');
  expect(page).toContain('8. 常见问题');
  expect(page).toContain(fofrPrompt);
  expect(page).toContain('https://x.com/fofrAI/status/2130387363301879969');
  expect(page).toContain('gemini-nano-banana-3');
  expect(page).toContain('response_format.background');
  expect(page).toContain('$0.0336');
  expect(page).toContain('$0.0504');
  expect(page).toContain('$0.113');
  expect(page).toContain('$0.3402');
  expect(page).toContain('Nano Banana 3 免费吗？');
  expect(page).toContain('价格和 Nano Banana 2.1 一样吗？');
  expect(page).toContain('8K 是原生分辨率吗？');
  expect(page).toContain('Gemini App 里能拆图层吗？');
  expect(page).toContain('拆一次图层要花几张图的钱？');
  expect(page).toContain('透明底为什么边缘有白边或格子？');
  expect(page).toContain('fofr 的提示词是直接出图的吗？');
  expect(page).toContain('生成的图有水印吗？');
  expect(page).toContain('/seedream-5-5-cases');
  expect(page).toContain('/gpt-image-2-6-cases');
  expect(page).toContain('/qwen4-35b-a3b-local-mac-api-guide');
  expect(page).not.toContain('Claude Code');
  expect(page).not.toMatch(/\bCursor\b/);
  expect(page).not.toMatch(/\bCopilot\b/);
  expect(page).not.toMatch(/\bWindsurf\b/);

  const homeCard = home.indexOf('href="/nano-banana-3-tutorial"');
  const homeQwen = home.indexOf('href="/qwen4-35b-a3b-local-mac-api-guide"');
  expect(homeCard).toBeGreaterThan(-1);
  expect(homeCard).toBeLessThan(homeQwen);
  expect(home).toContain('实测教程 · Nano Banana 3');
  expect(home).toContain('阅读 Nano Banana 3 实测 →');
  expect(home).toContain('8K 放大本站未测');
  expect(home).not.toContain('本站尚未自己出图');

  const resourcesCard = resources.indexOf('href="/nano-banana-3-tutorial"');
  const resourcesQwen = resources.indexOf('href="/qwen4-35b-a3b-local-mac-api-guide"');
  expect(resourcesCard).toBeGreaterThan(-1);
  expect(resourcesCard).toBeLessThan(resourcesQwen);
  expect(resources).toContain('阅读 Nano Banana 3 实测 →');
  expect(resources).not.toContain('本站尚未自己出图');

  for (const url of [
    'https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/',
    'https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/',
    'https://deepmind.google/models/nano-banana/nano-banana-3/',
    'https://x.com/GoogleDeepMind/status/2130347348953845824',
    'https://x.com/OfficialLoganK/status/2130348107565293715',
    'https://x.com/OfficialLoganK/status/2130348507618013435',
    'https://ai.google.dev/gemini-api/docs/image-generation',
    'https://ai.google.dev/gemini-api/docs/changelog',
    'https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3',
    'https://ai.google.dev/gemini-api/docs/pricing',
    'https://cloud.google.com/vertex-ai/generative-ai/pricing',
    'https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3',
    'https://x.com/fofrAI/status/2130387363301879969',
    'https://www.pcmag.com/news/nano-banana-3-is-here-with-precise-editing-controls-for-objects-layers',
  ]) {
    expect(page).toContain(url);
  }

  for (const file of [
    'compass-transparent.png',
    'kyoto-layers.png',
    'espresso-cutout.png',
    'site-compass.webp',
    'site-fox.webp',
    'site-kyoto-original.webp',
    'site-kyoto-layer0.webp',
    'site-kyoto-layer1.webp',
    'site-kyoto-layer2.webp',
    'site-kyoto-layer3.webp',
    'site-desk-original.webp',
    'site-desk-red-mug.webp',
    'site-mug-extracted.webp',
  ]) {
    const image = path.join(root, 'public/images/nano-banana-3-tutorial', file);
    expect(fs.existsSync(image)).toBe(true);
    expect(page).toContain(file);
  }
});
