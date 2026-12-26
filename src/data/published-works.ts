import { aiMoneyCatalogUpdatedAt, aiMoneyTopicOptions } from '@/data/ai-money';
import { roadmapPublishedAt, roadmapUpdatedAt } from '@/data/roadmap';
import fable from '@/data/casebooks/fable-5-2.json';
import gemini from '@/data/casebooks/gemini-4-carbon.json';
import gpt6 from '@/data/casebooks/gpt-6.json';
import gptImage from '@/data/casebooks/gpt-image-2-6.json';
import seedream from '@/data/casebooks/seedream-5-5.json';
import grokGuide from '@/data/grok-bot-study-guide.json';
import { GEMINI_CATEGORIES } from '@/lib/gemini-format';

/**
 * Published works other than markdown posts.
 * The homepage stats read this list. Bump `updatedAt` when a page's content changes.
 * Gallery, Grok, roadmap, and AI monetization dates are stored on those data files.
 * Do not substitute the build clock.
 */
export type PublishedWorkKind =
  | 'guide'
  | 'tutorial'
  | 'model-guide'
  | 'gallery'
  | 'handbook'
  | 'roadmap'
  | 'catalog'
  | 'portfolio';

export type PublishedWork = {
  id: string;
  href: string;
  title: string;
  kind: PublishedWorkKind;
  publishedAt: string;
  updatedAt: string;
  lastVerified?: string;
  tags: string[];
};

function uniqueCategories(cases: ReadonlyArray<{ category?: string }>): string[] {
  return Array.from(new Set(cases.map((item) => item.category).filter((category): category is string => Boolean(category))));
}

export const publishedWorks: readonly PublishedWork[] = [
  {
    id: 'kling-scifi-short-tutorial',
    href: '/kling-scifi-short-tutorial',
    title: 'Kling 科幻短片上手教程',
    kind: 'tutorial',
    publishedAt: '2026-12-26',
    updatedAt: '2026-12-26',
    tags: ['Kling 4.5', 'GPT 6.3', 'Opus 5.6', 'AI 视频', '科幻短片', '首尾帧'],
  },
  {
    id: 'minimax-m4',
    href: '/minimax-m4',
    title: 'MiniMax M4 是什么',
    kind: 'model-guide',
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    tags: ['MiniMax M4', 'MiniMax', 'API', '大模型'],
  },
  {
    id: 'nano-banana-3-tutorial',
    href: '/nano-banana-3-tutorial',
    title: 'Nano Banana 3 实测',
    kind: 'tutorial',
    publishedAt: '2026-12-09',
    updatedAt: '2026-12-09',
    tags: ['Nano Banana 3', 'Gemini', '图像生成', '游戏素材'],
  },
  {
    id: 'qwen4-35b-a3b-local-mac-api-guide',
    href: '/qwen4-35b-a3b-local-mac-api-guide',
    title: 'Qwen4-35B-A3B 开源上手',
    kind: 'model-guide',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-06',
    tags: ['Qwen', '本地模型', 'API', 'GGUF'],
  },
  {
    id: 'antigravity-remote-agents-browser-automations-swarm',
    href: '/antigravity-remote-agents-browser-automations-swarm',
    title: 'Antigravity 远程 Agent 更新',
    kind: 'guide',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    tags: ['Antigravity', '远程 Agent', '浏览器自动化'],
  },
  {
    id: 'notebooklm-api-mcp-codex-antigravity',
    href: '/notebooklm-api-mcp-codex-antigravity',
    title: 'NotebookLM API 和 MCP 教程',
    kind: 'tutorial',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    tags: ['NotebookLM', 'MCP', 'Codex', 'Antigravity'],
  },
  {
    id: 'antigravity-neon-orchestrator-quota',
    href: '/antigravity-neon-orchestrator-quota',
    title: 'Antigravity Orchestrator 省额度教程',
    kind: 'tutorial',
    publishedAt: '2026-11-29',
    updatedAt: '2026-11-29',
    tags: ['Antigravity', 'Orchestrator', 'Gemini'],
  },
  {
    id: 'claude-install-as-app',
    href: '/claude-install-as-app',
    title: 'Claude Install as app 上手指南',
    kind: 'guide',
    publishedAt: '2026-11-25',
    updatedAt: '2026-11-25',
    tags: ['Claude', '桌面应用'],
  },
  {
    id: 'antigravity-model-upgrade-checklist',
    href: '/antigravity-model-upgrade-checklist',
    title: 'Antigravity 模型升级教程',
    kind: 'tutorial',
    publishedAt: '2026-11-24',
    updatedAt: '2026-11-24',
    tags: ['Antigravity', 'Gemini', '额度'],
  },
  {
    id: 'ui-ux-pro-max-skill-tutorial',
    href: '/ui-ux-pro-max-skill-tutorial',
    title: 'UI UX Pro Max 实测教程',
    kind: 'tutorial',
    publishedAt: '2026-11-16',
    updatedAt: '2026-11-16',
    tags: ['UI设计', '设计系统'],
  },
  {
    id: 'scroll-world-landing-page-tutorial',
    href: '/scroll-world-landing-page-tutorial',
    title: 'Scroll-World 落地页教程',
    kind: 'tutorial',
    publishedAt: '2026-11-13',
    updatedAt: '2026-11-13',
    tags: ['落地页', 'Scroll-World'],
  },
  {
    id: 'en-best-vibe-coding-tools',
    href: '/en/best-vibe-coding-tools',
    title: 'Best vibe coding tools',
    kind: 'guide',
    publishedAt: '2026-12-05',
    updatedAt: '2026-12-05',
    tags: ['Vibe Coding', '编程工具'],
  },
  {
    id: 'fable-5-2-cases',
    href: '/fable-5-2-cases',
    title: 'Claude Fable 5.2 案例合集',
    kind: 'gallery',
    publishedAt: fable.updated_at,
    updatedAt: fable.updated_at,
    tags: [...fable.categories],
  },
  {
    id: 'gpt-image-2-6-cases',
    href: '/gpt-image-2-6-cases',
    title: 'GPT Image 2.6 案例合集',
    kind: 'gallery',
    publishedAt: gptImage.updated_at,
    updatedAt: gptImage.updated_at,
    tags: [...gptImage.categories],
  },
  {
    id: 'seedream-5-5-cases',
    href: '/seedream-5-5-cases',
    title: 'Seedream 5.5 案例合集',
    kind: 'gallery',
    publishedAt: seedream.updated_at,
    updatedAt: seedream.updated_at,
    tags: [...seedream.categories],
  },
  {
    id: 'gemini-4-carbon-cases',
    href: '/gemini-4-carbon-cases',
    title: 'Gemini 4 Carbon 案例合集',
    kind: 'gallery',
    publishedAt: gemini.updated_at,
    updatedAt: gemini.updated_at,
    tags: [...GEMINI_CATEGORIES],
  },
  {
    id: 'gpt-6-cases',
    href: '/gpt-6-cases',
    title: 'GPT-6 案例集',
    kind: 'gallery',
    publishedAt: gpt6.updated_at,
    updatedAt: gpt6.updated_at,
    tags: uniqueCategories(gpt6.cases),
  },
  {
    id: 'grok-bot-guide',
    href: '/grok-bot-guide',
    title: 'Grok Bot 教程',
    kind: 'handbook',
    publishedAt: grokGuide.updated_at,
    updatedAt: grokGuide.updated_at,
    tags: ['Grok Bot', 'Agent'],
  },
  {
    id: 'loop-engineer',
    href: '/loop-engineer',
    title: 'Loop Engineering 学习与实践指南',
    kind: 'handbook',
    publishedAt: '2026-07-04',
    updatedAt: '2026-07-04',
    lastVerified: '2026-06-28',
    tags: ['Loop Engineering', 'AI Agent'],
  },
  {
    id: 'roadmap',
    href: '/roadmap',
    title: 'AI 学习路线图',
    kind: 'roadmap',
    publishedAt: roadmapPublishedAt,
    updatedAt: roadmapUpdatedAt,
    tags: ['AI学习', '学习路线'],
  },
  {
    id: 'ai-money',
    href: '/ai-money',
    title: 'AI 变现榜单',
    kind: 'catalog',
    publishedAt: '2026-09-20',
    updatedAt: aiMoneyCatalogUpdatedAt,
    tags: aiMoneyTopicOptions.map((topic) => topic.label),
  },
  {
    id: 'vibe-coding',
    href: '/vibe-coding',
    title: '我的作品集',
    kind: 'portfolio',
    publishedAt: '2026-07-30',
    updatedAt: '2026-12-05',
    tags: ['Vibe Coding', '作品集', '微信小程序'],
  },
];
