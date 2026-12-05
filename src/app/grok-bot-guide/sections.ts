export const grokSections = [
  {
    slug: 'create',
    title: '创建',
    heading: 'Grok Bot 教程：怎么创建',
    description: 'Grok Bot 教程的创建部分：接通环境，并建好一位能读资料、交结果的 Bot。',
    ids: ['first-task', 'bot-basics'],
  },
  {
    slug: 'configure',
    title: '配置',
    heading: 'Grok Bot 教程：怎么配置',
    description: 'Grok Bot 教程的配置部分：单 Bot 与多 Bot、附件和快捷操作，以及技能、记忆和定时任务。',
    ids: ['collaboration-basics', 'operation-basics', 'skills'],
  },
  {
    slug: 'prompts',
    title: '写指令',
    heading: 'Grok Bot 教程：怎么写指令',
    description: 'Grok Bot 教程的写指令部分：把任务写成带目标、输入、交付和停止条件的请求。',
    ids: ['prompt-basics'],
  },
  {
    slug: 'cases',
    title: '案例',
    heading: 'Grok Bot 教程里的案例',
    description: '手册里已有的自媒体、营销、编程、设计和游戏案例，按原文章节保留。',
    ids: ['creator', 'cases', 'ai-coding', 'design', 'game'],
  },
  {
    slug: 'practice',
    title: '练习',
    heading: 'Grok Bot 教程里的练习',
    description: '三个项目、7 天和 30 天路线，以及手册里的资料索引。',
    ids: ['projects', 'seven-days', 'thirty-days', 'resources', 'mastery'],
  },
  {
    slug: 'faq',
    title: '常见问题',
    heading: 'Grok Bot 教程：常见问题',
    description: '卡住时先看你当前看到的现象，再做情景测验。内容来自原手册，没有新增功能说明。',
    ids: ['quality'],
  },
] as const;

export type GrokSectionSlug = (typeof grokSections)[number]['slug'];

export function grokSectionBySlug(slug: string) {
  return grokSections.find((section) => section.slug === slug);
}

export function grokSectionForChapter(id: string) {
  return grokSections.find((section) => (section.ids as readonly string[]).includes(id));
}
