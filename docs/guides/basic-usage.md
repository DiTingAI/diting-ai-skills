---
layout: default
title: 基础用法与命令参考｜谛听 AI Skills 文档
description: 谛听 AI Skills 命令行用法：能力边界、转写、批量合集、读取原文/纪要/大纲/思维导图、知识库检索与常见错误排查。
permalink: /guides/basic-usage
---

# 基础用法与命令参考

## 能力边界

| 能力 | 状态 |
|---|---|
| 单视频转写（含 BV / av / 短链） | ✅ |
| 多P / 合集批量转写（`--batch-all`） | ✅ |
| 短视频 / 图文平台分享链接或分享文案 | ✅ |
| 本地音视频上传（`--file`，单文件 ≤200MB） | ✅ |
| 任务状态查询、轮询到完成 | ✅ |
| 读取原文 / 纪要 / 大纲 / 思维导图 / 问答 / 润色结果 | ✅（只读） |
| 按关键词检索私有知识库 | ✅ |
| 视频列表、重试 | ✅ |
| 删除视频、重命名 / 标签 / 文件夹管理 | ❌ 请用网页端 |
| 重新生成大纲 / 思维导图 / 问答 / 润色 | ❌ 请用网页端 |
| 其他平台 | ❌ 暂不支持，请用网页端 |

> 额度只在「音频提取完成」后才扣减；链接非法、平台不支持、解析失败都不会创建任务，不扣额度。实际耗时取决于视频时长、网络与当前队列。

## 常用命令

```bash
# 单视频转写
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS"

# 指定分 P
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS" --page 2

# 整合集一次性提交
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS" --batch-all

# 短视频 / 图文平台（链接或整段分享文案）
diting transcribe --url "<短链或分享文案>"

# 本地音视频（单文件 ≤200MB）
diting transcribe --file "/path/to/meeting.mp4"

# 查状态 / 轮询到完成
diting transcribe --task-id <task_id> --poll

# 读取原文逐字稿 / AI 纪要
diting asset-read --task-id <task_id> --type transcript --format original
diting asset-read --task-id <task_id> --type summary

# 读取大纲 / 思维导图 / 问答 / 润色
diting asset-read --task-id <task_id> --type outline
diting asset-read --task-id <task_id> --type mindmap
diting asset-read --task-id <task_id> --type qa
diting asset-read --task-id <task_id> --type polish

# 知识库检索
diting search --query "关键词"

# 视频列表 / 重试
diting transcribe --list --page 1 --page_size 10
diting transcribe --video-id <id> --retry

# 自查配置
diting config
diting --version
```

> 源码目录运行时也可用 `node scripts/transcribe.js ...`、`node scripts/asset_read.js ...`、`node scripts/search.js ...`。完整参数以 [完整 README](https://github.com/DiTingAI/diting-ai-skills/blob/main/README.md) 与 [SKILL.md](https://github.com/DiTingAI/diting-ai-skills/blob/main/SKILL.md) 为准。

## Agent 集成

把下面这句话发给 Agent 即可安装（以 SkillHub 为例，其他渠道见 README）：

```text
请根据 https://skillhub.cn/install/skillhub.md 安装 @user_1c8b11dd/diting-ai
```

Claude Code 可再建软链让原生发现 Skill：

```bash
mkdir -p ~/.claude/skills && ln -sfn ~/.diting-skills ~/.claude/skills/diting
```

## 常见问题排查

| 现象 | 处理 |
|---|---|
| `command not found: diting` | 用 `node bin/diting.js ...`，或把 `~/.diting-skills` 加入 PATH |
| `401` / Key 无效 | 检查 `DITING_API_KEY` 是否导出或复制完整；运行 `diting config` 自查 |
| `402` / `E2004` 可用时长不足 | 额度是账号级的；查看套餐与免费额度规则 |
| `429` 今日次数达上限 | 次日再试或使用网页端/升级套餐 |
| 想转其他平台 | 暂不支持，直接到网页端提交，不会白跑一次也不扣额度 |

- 获取 / 重置 Key：<https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill>
- 工作台：<https://diting.cc/home?from=github&c=20261216-github-skills&client=skill>
- 额度与套餐：<https://diting.cc/pricing?from=github&c=20261216-github-skills&client=skill>
- 问题反馈：<https://github.com/DiTingAI/diting-ai-skills/issues>
