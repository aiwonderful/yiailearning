---
title: 一人用 Vibe Coding 做出 12 个真实项目：4 步复刻“云端写代码 + 本地跑任务”工作流
date: 2026-12-10
slug: vibe-coding-12-projects-tutorial
category: 实战拆解
tags: [Vibe Coding, Claude Code, Codex, Ollama, AI工作流]
summary: 拆解 ZDNET 编辑 David Gewirtz 在 2026 年用 Claude Code 和 Codex 跑出 12 个项目的实战打法。本文提炼成 4 步，附可直接复刻的混合架构与避坑清单。
excerpt: 一个人、一年时间、一行代码不手写，做出 12 个实用项目，核心秘密是“云端强模型写代码 + 本地模型跑高频任务”。本文拆解 4 步复刻流程与真实费用坑。
description: 拆解 ZDNET 编辑 David Gewirtz 在 2026 年用 Claude Code 和 Codex 跑出 12 个项目的实战打法。本文提炼成 4 步，附可直接复刻的混合架构与避坑清单。
draft: false
published: true
source: https://www.zdnet.com/innovation/vibe-coding-projects-with-claude-codex-2026/
credit: 案例与画面版权归 David Gewirtz / ZDNET，本文仅使用静帧
---

# 一人用 Vibe Coding 做出 12 个真实项目：4 步复刻“云端写代码 + 本地跑任务”工作流

![David Gewirtz 用 Claude Code 和 Codex 搭建的多个项目界面概览](/images/vibe-coding-12-projects/hero.jpg)

一个人、一年时间、一行代码都不手写，能把 AI 编程用到什么程度？把老图库翻新成 Mac App Store 上架软件，给 1 万多用户的线上插件连发 6 次更新，再顺手搭一台 24 小时盯盘 X 突发新闻和自动设计 Etsy T 恤的本地机器。

这是 ZDNET 资深编辑 David Gewirtz 在 2026-12-10 公开的年度复盘。这组案例最值得普通人抄作业的，不是“AI 又写了个玩具”，而是他摸清了一套**“云端顶配模型当包工头写代码 + 本地开源模型当免费打工人跑任务”**的省钱打法，而且毫不避讳商业化踩坑（Etsy 上架 96 件只卖了 2 件）。

读完这篇，你能做到：

1. 分清什么项目该交给 Claude Code，什么项目该交给 ChatGPT Codex。
2. 照着 4 步搭出一套“云端编码 + 本地/低价推理”的个人自动化工具。
3. 避开本地部署超大模型爆内存、盲目全自动踩平台红线这两个大坑。

## 一分钟速览

| 项目 | 内容 |
|---|---|
| 效果 | 一人完成 12 个实用项目（8 个重点项目 + 4 个小工具），含上架 App Store 与万级用户插件 |
| 核心原理 | 云端强模型负责写代码、搭环境、写提示词；高频重复推理交给本地开源模型执行 |
| 用到的工具 | Claude Code（写代码与编排）· ChatGPT Codex（插件开发）· Ollama（跑本地模型）· Slack（人工审图） |
| 门槛 | 懂基本命令行操作、能把需求拆成步骤；不需要精通写代码，但要有产品验收意识 |
| 花费 | 最低 20 美元/月起步，重度双工具约 120 美元/月（我的推算，详见「费用」） |
| 免费模板 / 源码 | 原文未公开源码仓库，本文在步骤中提供可直接套用的复刻指令模板（我的补充） |

## 先搞懂原理：请顶级总包商盖厂，雇免费工人看机器

很多人的 Vibe Coding 账单之所以爆炸，是因为把最贵的模型既拿来写代码，又拿来 24 小时跑日常任务。David Gewirtz 的核心解法就像**盖自动化工厂**：花钱请顶级建筑总包商把流水线搭好、调通，等工厂开工后，换成几乎不要钱的本地工人每天按流程值班。

在这个案例里，**Claude Code（跑 Opus 5.5）**就是总包商，负责在终端里建项目、写 Python 脚本、配 Ollama 环境，甚至替你写好给下游模型用的提示词。等到程序每小时自动抓取 X 动态、或者批量生成 Etsy T 恤草稿时，真正干苦力的是跑在本地 Mac 上的 **GLM-5.2**，不再消耗昂贵的云端按量额度。

```
明确需求与边界 → Claude Code / Codex 写代码搭环境 → 接入本地模型跑高频推理 → 接 Slack / 商店做人工验收与交付
```

## 第 1 步：按项目类型选对“工位”，先定最小交付物

**目标**：开工前选好主力工具，把 12 个项目的做法对号入座到你自己的需求里。

David Gewirtz 并没有只用一个工具打天下，而是按场景做了清晰分工：

| 场景类型 | 选用工具与模型 | 他的真实代表项目 | 落地结果 |
|---|---|---|---|
| 已有代码库迭代 / 线上插件 | ChatGPT Codex（VS Code + GPT-5.x） | WordPress 安全插件升级、平替 2 个弃更插件 | 推给 10,000+ 真实用户，2026 年发 6 次更新 |
| 从零造桌面/移动原生应用 | Claude Code（iTerm2 + Opus 5.5） | Icon Gallery '97、3D 打印耗材管理（四端适配） | Icon Gallery '97 用 1 周提审并上架 Mac App Store |
| 24 小时定时监控 / 批量内容 | Claude Code 编排 + 本地 Ollama (GLM-5.2) | X 突发新闻邮件告警、Etsy T 恤设计系统 | X 监控每小时自动运行；Etsy 上架 96 件 |
| 一次性棘手算法 / 极客自用 | Claude Code（Opus 5.5 + 少量 Fable 5） | Remove Wobble 视频去机械抖动、超级清单软件 | 救了赶期的 YouTube 评测片，自用不商用 |
| 几十分钟搞定的小工具 | ChatGPT / Claude Artifacts | PDF 乐谱清理、2 个自定义图表工具 | 零部署直接用 |

**为什么要先分工**：如果你是在现有项目里改功能、修安全漏洞，VS Code 里的 Codex 顺手且上下文贴近编辑器；如果是从零起项目、还要顺带装依赖、配本地模型，终端里的 Claude Code 编排能力更强。

**可以照抄的实操建议（我的补充）**：

1. 第一周先选一个**自己每天都要用**的痛点工具（比如耗材管理、新闻筛选），不要一上来就奔着赚钱做红海项目。
2. 哪怕只想做 App Store 应用，也先拿一个手里现成的素材库或极简功能练手，跑通“开发 → 打包 → 提审”闭环。

## 第 2 步：用“产品经理思维”驱动编码 Agent，而不是盲目许愿

**目标**：不手写代码，但通过多轮拆解与验收，让 AI 交付能真跑起来的产品。

Icon Gallery '97 从想法到提交 Mac App Store 只用了一周，作者没有手写一行代码，但强调背后有**大量交互和管理**。对于更难的 Remove Wobble（传统防抖无法处理“物体静止、机械臂移动”的细微抖动），他让 Claude 连续跑了一周多做图像补偿算法，最终把抖动和畸变都修干净了。

如果你也要用 Claude Code 从零开一个项目，可以先把需求写成一页短文档（以下是我的补充，可直接复制改写）：

```markdown
# 项目简报：X 关键词每小时监控脚本
- 目标：每小时抓取指定列表的新帖，筛选出与 AI 模型发布相关的突发消息，发邮件提醒我。
- 技术约束：Python 3，调用本地 Ollama 接口，不要调用付费云端 API。
- 目录要求：代码放在 src/，提示词单独放 prompts/filter.txt，方便我随时改。
- 验收标准：先用 5 条模拟帖子跑通筛选和发信，再配置每小时定时任务。
```

**为什么要把提示词和验收标准写清楚**：因为编码 Agent 很擅长把代码写长，但如果不给边界，它很容易顺手接错收费 API，或者把筛选规则写死在代码里。把 Prompt 拆成独立文件，后面调教效果会轻松很多。

**坑和建议（我的补充）**：

1. **每次只提一个功能**：做完、测通、用 Git 存一个回滚点，再加下一个功能，避免改坏前面已经跑通的逻辑。
2. **卡壳时果断换模型或止损**：作者做“缝纫纸样管理”时，发现 iOS/macOS 26 的端侧 AI 解析 PDF 属性不行，没有硬磕，而是直接暂停等系统升级。

## 第 3 步：让 Claude Code 搭好本地推理，把长期成本打到接近零

**目标**：跑通“云端写脚本 + 本地模型干日常活”的混合架构。

在 X 突发新闻监控项目里，作者让 Claude Code 一手包办了三件事：配置本地 Mac 上的 Ollama 与 GLM-5.2、写出定时运行的 Python 主程序、帮着调好让 GLM-5.2 判断“这条帖子值不值得发告警”的评估提示词。系统搭好后，每小时自动跑一次，发现热点就发邮件。

**但是普通电脑千万别直接照搬 GLM-5.2（我的补充）**：GLM-5.2 是 744B–753B 参数的超大模型，2-bit 量化版本也要占约 240 GB 空间，本地跑至少需要 **256 GB 统一内存的 Mac Studio**（4-bit 需要 512 GB）。普通 16 GB 到 64 GB 的电脑根本塞不下，复刻时直接换成小参数本地模型即可：

| 你的电脑内存 | 推荐复刻方案（我的建议） | 拉取/启动方式 |
|---|---|---|
| 16 GB – 32 GB | Ollama 跑 7B–14B 开源模型（如 Qwen 2.5/3 系列） | `ollama run qwen2.5:14b` |
| 64 GB – 128 GB | Ollama 跑 32B 级开源模型 | `ollama run qwen2.5:32b` |
| 不想折腾本地硬件 | Python 脚本直连低价云端 API（如 DeepSeek V4.1 Flash） | 改一行 `base_url` 和 `api_key` |

如果你要让 Claude Code 帮你自动把本地接口和定时任务搭起来，可以直接在终端里发这段指令（我的补充，原文保持英文便于模型准确执行）：

```text
Set up a Python 3 script that calls my local Ollama endpoint (http://localhost:11434/api/generate) using model "qwen2.5:14b".
1. Read candidate posts from a JSON input file first for testing.
2. Load the relevance-scoring prompt from prompts/filter.txt and ask the model to return strict JSON: {"relevant": true/false, "reason": "..."}.
3. If relevant is true, send a summary email via SMTP using credentials from .env.
4. Add a dry-run flag so I can verify output before enabling cron.
```

这段指令做了四件事：指定本地 Ollama 地址和轻量模型、强制先用本地测试数据跑通、要求模型输出固定 JSON 防止脚本报错、加一个 `--dry-run` 试运行开关防止误发一堆垃圾邮件。

## 第 4 步：把“人在回路”接进日常工具，紧跟平台合规规则

**目标**：让半自动业务流既省力，又不踩平台封号红线。

最容易让人误解的是 Etsy T 恤项目。它并不是“AI 瞎画 100 张图自动传上去”，而是作者用 Claude Code 写 Python 引擎、本地 GLM-5.2 算法出图，再把交互入口接进 **Slack**。每件 T 恤上架前，他都会在 Slack 里先发 5–6 条定位指令（图案、标题、排版、风格），再经过 5–6 轮人工审图修改，确认满意才上架。

**为什么要保留人工审核**：Etsy 明确允许卖家用 AI 辅助创作，但要求必须有人类实质参与，且必须标明按需打印合作方（作者标明了 Printify）。2026-10 Etsy 推出新规，要求商品页必须包含一张未修改的 Printify 官方实物样机图；他当天就让 Claude 改完代码，直接把合规样机图接进了发布流。

**可以照抄的思路**：

1. **交互入口放在你本来就天天开的软件里**：Slack、飞书、Telegram 或邮件都行，别为了审稿再去写一套复杂的网页后台。
2. **把平台规则写进代码检查项**：比如缺少合作方声明、缺少合规样机图就禁止发布，比靠人脑记规则稳得多。

## 常见坑和兼容性

**作者已经处理好的：**

- **平台合规风险**：Etsy 项目通过 Slack 多轮人工介入满足“人类参与”要求，并在商品页明确标注 Printify 按需打印与未修改实物样机图。
- **第三方插件停更风险**：网站依赖的 2 个 WordPress 插件被原作者弃坑后，直接用 Codex 重写安全替代品，消除断供隐患。
- **端侧 AI 能力限制**：做 PDF 纸样管理时遇到 iOS/macOS 26 端侧解析短板，果断暂停等新系统，不在底座缺陷上死磕。

**我的补充（通用经验，不是作者的步骤）：**

- **本地模型硬件坑**：复刻“本地跑 GLM-5.2”前务必先看内存，低于 256 GB 的机器直接换 14B/32B 本地模型或改调廉价 API，否则会直接卡死或触发硬盘交换。
- **安全与回滚坑**：给线上产品（如 WordPress 插件）发更新前，务必跑一遍安全检查并保留独立备份环境，不要把 AI 生成的代码不经测试直接推上生产服务器。
- **商业化落差坑**：作者 Etsy 上架 96 件只卖了 2 件，因为新店在“教师 T 恤”这类热门类目排不进搜索前 100。Vibe Coding 解决的是“造出来”，解决不了选品、SEO 和投放。

## 费用

> 价格以 2026-12-10 的官方页面与公开汇总为准。

官方能确认的信息：

- **Claude 订阅**：Free 为 0 美元（不含 Claude Code）；Pro 为 20 美元/月（年付约 17 美元/月），含 Claude Code；Max 为 100 美元/月（5 倍 Pro 用量，含 Fable 额度与 100 美元 API 额度）；Ultra 为 200 美元/月。
- **ChatGPT 订阅**：Free 为 0 美元（极有限 Codex 额度）；Plus 为 20 美元/月，含完整 Codex 访问；Pro 为 100–500 美元/月。
- **本地模型运行**：Ollama 软件本身免费，电费可忽略；但如果要跑作者同款 GLM-5.2，一台 256 GB 内存 Mac Studio 硬件成本约 14,000 美元。

**我的推算**：假设普通人已有 16 GB–32 GB 电脑，用本地小模型或低价 API 替代 GLM-5.2，那么：

- **轻量起步（单工具尝鲜）**：1 个 Claude Pro 或 ChatGPT Plus ≈ **20 美元/月**（能否免费做：部分能，只用 ChatGPT Free + 本地 Ollama + OpenCode 可以写简单脚本，但拿不到完整 Claude Code）。
- **重度复刻（双工具高频写项目）**：Claude Max（100 美元）+ ChatGPT Plus（20 美元）≈ **120 美元/月**；如果本地电脑跑不动后台模型，改用 DeepSeek V4.1 Flash 等低价 API 跑每小时监控，每月额外约 **1–5 美元**。

预算建议先花 **20 美元开一个月 Claude Pro** 跑通第一个实用工具，真高频卡额度再升 Max。作者没有公开全年 12 个项目的实际总花费。

## 套用到你自己的项目

这套做法的本质是**“用顶级编码 Agent 一次性写好自动化管道，再用低成本模型和日常聊天工具接管长期运行”**。还可以这样用（以下是我的建议）：

- **行业竞品与选题雷达**：把 X 监控改成抓公众号、Reddit 或 Product Hunt，本地小模型每小时筛一遍高热帖，每天早上 9 点发一封选题摘要到你邮箱。
- **小红书 / 电商上新半自动流**：参考 Etsy + Slack 模式，用飞书/企微机器人接收草稿，人来敲定标题、封面和合规声明，审过后再自动归档待发素材。
- **把“不好用”的付费小软件自己重写一遍**：像作者重写弃更插件和自定义清单软件一样，把自己每年交几百元订阅费、但其实只用到 20% 功能的小工具，用周末时间 Vibe Coding 一个专属版。

## 来源与说明

**原始材料**

- 作者：David Gewirtz（ZDNET 资深特约编辑）
- 原文：[12 projects I vibe-coded with Claude and Codex in 2026 - including my Etsy business](https://www.zdnet.com/innovation/vibe-coding-projects-with-claude-codex-2026/)
- 官方定价参考：[Claude Pricing](https://claude.com/pricing)、[ChatGPT Learn Pricing](https://learn.chatgpt.com/docs/pricing)

**作者没有公开的信息**

- 12 个项目的完整源码仓库与具体提示词原文。
- 运行本地 GLM-5.2 的 Mac 具体硬件型号与内存配置。
- 2026 年全年 12 个项目的总订阅与 API 账单。
- Remove Wobble 的具体图像处理算法细节。

*本文画面版权归 David Gewirtz / ZDNET，仅使用静帧。*
