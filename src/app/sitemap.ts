import { MetadataRoute } from 'next';
import { getAllPosts } from '../lib/posts';
import { siteConfig } from '../lib/config';
import { fableCases } from '../lib/fable-cases';
import { gptImageCases } from '../lib/gpt-image-cases';
import { geminiCases } from '../lib/gemini-cases';
import { seedreamCases } from '../lib/seedream-cases';
import { grokSections } from './grok-bot-guide/sections';
import { aiMoneyTopicOptions } from '../data/ai-money';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  
  const postUrls = posts.map((post) => ({
    url: `${siteConfig.url}/posts/${post.slug}`,
    lastModified: new Date(post.meta.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const staticUrls = [
    {
      url: `${siteConfig.url}/kling-scifi-short-tutorial`,
      lastModified: new Date('2026-12-26'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/minimax-m4`,
      lastModified: new Date('2026-12-09'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/nano-banana-3-tutorial`,
      lastModified: new Date('2026-12-09'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/qwen4-35b-a3b-local-mac-api-guide`,
      lastModified: new Date('2026-12-06'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/antigravity-remote-agents-browser-automations-swarm`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/gpt-6-cases`,
      lastModified: new Date('2026-09-11'),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/fable-5-2-cases`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/gpt-image-2-6-cases`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/seedream-5-5-cases`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/gemini-4-carbon-cases`,
      lastModified: new Date('2026-11-11'),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/notebooklm-api-mcp-codex-antigravity`,
      lastModified: new Date('2026-12-01'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/antigravity-neon-orchestrator-quota`,
      lastModified: new Date('2026-11-29'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/claude-install-as-app`,
      lastModified: new Date('2026-11-25'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/antigravity-model-upgrade-checklist`,
      lastModified: new Date('2026-11-24'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/ui-ux-pro-max-skill-tutorial`,
      lastModified: new Date('2026-11-16'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/scroll-world-landing-page-tutorial`,
      lastModified: new Date('2026-11-13'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${siteConfig.url}/posts`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/ai-money`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/loop-engineer`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/grok-bot-guide`,
      lastModified: new Date('2026-10-19'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/vibe-coding`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/about`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'yearly' as const,
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/resources`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/roadmap`,
      lastModified: new Date('2026-11-17'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/en/best-vibe-coding-tools`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    ...grokSections.map((section) => ({
      url: `${siteConfig.url}/grok-bot-guide/${section.slug}`,
      lastModified: new Date('2026-10-19'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...aiMoneyTopicOptions.map((topic) => ({
      url: `${siteConfig.url}/ai-money/topic/${topic.value}`,
      lastModified: new Date('2026-12-05'),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];

  const fableCaseUrls = fableCases.map((item) => ({
    url: `${siteConfig.url}/fable-5-2-cases/${item.id}`,
    lastModified: new Date(item.published_at_utc),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const gptImageCaseUrls = gptImageCases.map((item) => ({
    url: `${siteConfig.url}/gpt-image-2-6-cases/${item.id}`,
    lastModified: new Date(item.published_at_utc),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const seedreamCaseUrls = seedreamCases.map((item) => ({
    url: `${siteConfig.url}/seedream-5-5-cases/${item.id}`,
    lastModified: new Date(item.published_at_utc),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const geminiCaseUrls = geminiCases.map((item) => ({
    url: `${siteConfig.url}/gemini-4-carbon-cases/${item.id}`,
    lastModified: new Date(item.published_at_utc),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticUrls, ...fableCaseUrls, ...gptImageCaseUrls, ...seedreamCaseUrls, ...geminiCaseUrls, ...postUrls];
} 
