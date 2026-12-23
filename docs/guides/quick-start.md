---
layout: default
title: 快速开始｜谛听 AI Skills 文档
description: 3 步安装并运行谛听 AI Skills：获取 API Key、安装 CLI、转写第一条 B站视频并读取逐字稿与 AI 纪要。
permalink: /guides/quick-start
---

# 快速开始

> 适配 Claude Code、Cursor、OpenClaw、WorkBuddy、Codex 等可直接执行 shell 命令的 Agent。需要 Node.js 18+，不需要 `npm install`。

## 第 1 步：获取 API Key

1. 打开 [diting.cc/skills](https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill)
2. 微信扫码登录（没有账号就是注册；每月 30 分钟免费额度，5 分钟以内短视频不扣时长）
3. 登录后点「创建 API Key」，复制 Key

API Key 是在账号里生成的，没有匿名通道。

## 第 2 步：安装

```bash
curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
```

### 其他安装方式：npm

```bash
npm install -g diting-skills
diting --version
```

> npm 安装会自动写入本机渠道配置（`from=npm`，`c=20261223-npm`）；Node.js 18+ 即可运行。

### 其他安装方式：npx skills

```bash
npx skills add DiTingAI/diting-ai-skills --skill Diting --agent claude-code -y
```

> `npx skills` CLI 自身要求 Node.js ≥ 22.20；本 Skill 本身运行只需 Node.js 18+。Node 18/20 请使用上面的 `install.sh`。

其他安装方式（SkillHub、手动源码包、Claude Code / Cursor / OpenClaw 渠道）见 [GitHub README](https://github.com/DiTingAI/diting-ai-skills/blob/main/README.md)。

## 第 3 步：配置并跑第一条命令

```bash
export DITING_API_KEY=你的Key
# 永久生效（zsh）
echo 'export DITING_API_KEY=你的Key' >> ~/.zshrc && source ~/.zshrc

diting config        # 自查：Key 脱敏状态、渠道、base URL
diting --version
```

## 转写第一条视频

```bash
# 提交 B站视频
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS"

# 查状态 / 轮询到完成（task_id 是标准 UUID，原样使用）
diting transcribe --task-id <task_id> --poll

# 读取原文逐字稿 / AI 纪要
diting asset-read --task-id <task_id> --type transcript --format original
diting asset-read --task-id <task_id> --type summary
```

### 多P / 合集批量转写

```bash
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS" --batch-all
```

### 短视频 / 图文平台 / 本地文件

```bash
diting transcribe --url "<链接或整段分享文案>"
diting transcribe --file "/path/to/meeting.mp4"   # CLI 单文件 ≤200MB
```

更大文件、其他平台请使用网页端：<https://diting.cc/?from=github&c=20261216-github-skills&client=skill>。

## 常见问题

**报 401 / Key 无效？** 去 [diting.cc/skills](https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill) 重新生成，然后 `export DITING_API_KEY=新Key`。

**报 402 / 可用时长不足？** 额度是账号级的；每月 30 分钟免费额度，5 分钟以内短视频不扣时长。查看套餐：<https://diting.cc/pricing?from=github&c=20261216-github-skills&client=skill>。

**`command not found: diting`？** 用 `node bin/diting.js ...`，或把 `~/.diting-skills` 加入 PATH：

```bash
export PATH="$HOME/.diting-skills:$PATH"
```

**耗时多久？** 实际耗时取决于视频时长、网络与当前队列；短视频通常几分钟内即可出稿，合集批量会排队，不承诺具体分钟数。

更多命令见 [基础用法](/diting-ai-skills/guides/basic-usage) 与 [完整 README](https://github.com/DiTingAI/diting-ai-skills/blob/main/README.md)。

## Integrations（English）

Cursor / Claude Code / Codex 的英文集成示例与 video-to-knowledge 工作流见 [Integrations guide](/diting-ai-skills/guides/integrations)。
