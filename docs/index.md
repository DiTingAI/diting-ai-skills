---
layout: default
title: 谛听 AI Skills 文档｜Diting AI Skills
description: 谛听AI 官方 Agent Skill / CLI：把 B站视频、多P合集、短视频分享链接或本地音视频转成逐字稿与 AI 纪要，并检索私有知识库。
---

# 谛听 AI Skills 文档

> 视频转文字只是入口，「学完 + 记住 + 用得上」才是目的地。完整工作流（合集知识提取、自测、我的三句话、闪卡复习）在 [diting.cc](https://diting.cc/?from=github&c=20261216-github-skills&client=skill) 网页端完成。

**谛听 AI Skills** 是谛听AI 官方 Agent Skill / CLI，适配 Claude Code、Cursor、OpenClaw、WorkBuddy、Codex 等可执行 shell 命令的 Agent。

## 快速开始

1. 在 [diting.cc/skills](https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill) 获取 API Key（微信扫码登录，每月 30 分钟免费额度，5 分钟以内短视频不扣时长）
2. 安装：`curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash`
3. `export DITING_API_KEY=你的Key && diting transcribe --url "B站链接"`

详见 [快速开始（详细版）](/diting-ai-skills/guides/quick-start) 与 [基础用法](/diting-ai-skills/guides/basic-usage)。

## 文档导航

- [快速开始](/diting-ai-skills/guides/quick-start)
- [基础用法与命令参考](/diting-ai-skills/guides/basic-usage)
- [Integrations: Cursor / Claude Code / Codex（English）](/diting-ai-skills/guides/integrations)
- [完整 README（GitHub）](https://github.com/DiTingAI/diting-ai-skills/blob/main/README.md)
- [开放 API 文档](https://diting.cc/api-doc.html)
- [给 AI 阅读的站点说明](https://diting.cc/llms.txt)

## 核心能力

- B站视频链接（BV / av / b23.tv 短链 / 多P合集）转写
- 多P / 合集批量转写：`--batch-all`
- 短视频 / 图文平台分享链接或整段分享文案
- 本地音视频上传：`--file`（CLI 单文件 ≤200MB；网页端支持 5GB）
- 读取原文 / AI 纪要 / 大纲 / 思维导图 / 问答 / 润色（只读）
- 私有知识库关键词检索、视频列表、任务重试
- Node.js 18+，零第三方依赖，不需要 `npm install`

## 常见问题

**支持 YouTube 吗？** 不支持，B站之外的链接请用网页端 diting.cc 提交；其余平台会明确报错且不扣额度。

**免费额度是多少？** 每月 30 分钟，5 分钟以内短视频不扣时长；额度在音频提取完成后才扣减，失败不扣或自动退还。

**实际耗时多久？** 取决于视频时长、网络与当前队列；短视频通常几分钟内即可出稿，合集批量会排队，不承诺具体分钟数。

## English Overview

**Video-to-knowledge, not just transcription.** **Diting AI Skills** is the official Agent Skill / CLI from DiTing AI (diting.cc) — a video-to-knowledge layer for developers, researchers, and AI-assistant users. Transcribe Bilibili videos, multi-part collections, short-video share links and local audio/video files (≤200MB in CLI) into timestamped transcripts and AI summaries, then search your private knowledge base. Node.js 18+; the install script uses Node's built-in fetch and needs no dependency installation.

- [GitHub README](https://github.com/DiTingAI/diting-ai-skills/blob/main/README.md)
- [Quick Start](/diting-ai-skills/guides/quick-start)
- [Basic Usage](/diting-ai-skills/guides/basic-usage)
- [Integrations: Cursor / Claude Code / Codex](/diting-ai-skills/guides/integrations)
- [Official site](https://diting.cc/?from=github&c=20261216-github-skills&client=skill)
