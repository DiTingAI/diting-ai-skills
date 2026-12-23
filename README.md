# 谛听 AI Skills（Diting Skill）

[![Version](https://img.shields.io/badge/version-1.0.19-green.svg)]()
[![License: MIT-0](https://img.shields.io/badge/License-MIT--0-blue.svg)](https://opensource.org/licenses/MIT-0)
[![Node](https://img.shields.io/badge/Node.js-18%2B-lightgrey.svg)]()
[![GitHub Stars](https://img.shields.io/github/stars/DiTingAI/diting-ai-skills?style=social)](https://github.com/DiTingAI/diting-ai-skills)
[![Docs](https://img.shields.io/badge/docs-GitHub%20Pages-blue)](https://ditingai.github.io/diting-ai-skills/)

**视频、主流短视频 / 图文平台分享链接 + 本地音视频 → 逐字稿 + AI 纪要，Agent 一句话调用；结果沉淀进可检索的私有知识库。**

适配 SkillHub / 小龙虾助手 / WorkBuddy / Cursor / Claude / Codex 等可直接执行 shell 命令的 Agent。
（WorkBuddy = 腾讯云 CodeBuddy 团队的桌面 AI 智能体，底层兼容 OpenClaw 技能体系，可在 SkillHub 商店直接装本 Skill。）

---

## English Overview

**Video-to-knowledge, not just transcription.** **Diting AI Skills** is the official Agent Skill / CLI from [DiTing AI](https://diting.cc/?from=github&c=20261216-github-skills&client=skill) — a video-to-knowledge layer for developers, researchers, and AI-assistant users. It turns Bilibili videos, multi-part collections, short-video / social-platform share links, and local audio/video files (up to 200MB in the CLI) into timestamped transcripts and AI summaries, and searches your private knowledge base — callable from Claude Code, Cursor, OpenClaw, WorkBuddy, Codex, and other shell-capable agents.

- **Install**: `npm install -g diting-skills` or `curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash`
- **Get an API key**: [diting.cc/skills](https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill) (WeChat scan to sign in; 30 free minutes per month, videos under 5 minutes do not consume quota)
- **Transcribe**: `diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS"`
- **Docs**: [ditingai.github.io/diting-ai-skills](https://ditingai.github.io/diting-ai-skills/) · [SKILL.md](SKILL.md)
- **Full web workflow** (collection knowledge extraction, self-test, three-sentence notes, flashcards): [diting.cc](https://diting.cc/?from=github&c=20261216-github-skills&client=skill)

### Integration examples: Cursor / Claude Code / Codex

| Agent | Install / connect | Example ask |
|---|---|---|
| **Cursor** | `npm install -g diting-skills`, or `DITING_SKILL_CHANNEL=cursor DITING_SKILL_CAMPAIGN=20261216-cursor` + `install.sh` | "Transcribe this Bilibili lecture, wait for it to finish, summarize the core argument in five bullets, and save it as `notes/<slug>.md`." |
| **Claude Code** | `npx skills add DiTingAI/diting-ai-skills --skill Diting --agent claude-code -y` (Node.js ≥ 22.20), or `DITING_SKILL_CHANNEL=claude-code` + `install.sh` | "Use Diting to process this collection into transcripts and summaries, then search my knowledge base for related notes." |
| **Codex** | `npm install -g diting-skills`, or `DITING_SKILL_CHANNEL=github` + `install.sh`; add the Diting section to `AGENTS.md` | "Transcribe this collection with `--batch-all`, wait for each task, and write a research note in `docs/research/`." |

Full setup, copy-paste rules for `.cursor/rules/diting.mdc`, `CLAUDE.md`, and `AGENTS.md`, plus video-to-knowledge workflows: **[docs/guides/integrations.md](docs/guides/integrations.md)**.

---

## 一、能力边界

| 能力 | 状态 |
|---|---|
| 单视频转写（含短链） | ✅ |
| 多P / 合集批量转写（`--batch-all`） | ✅ |
| 短视频 / 图文平台视频转写（链接或整段分享文案） | ✅ |
| 本地音视频上传（`--file`，单文件 ≤ 200MB） | ✅ |
| 任务状态查询、轮询到完成 | ✅ |
| 读取原文 / 纪要 / 大纲 / 思维导图 / 问答 / 润色结果 | ✅（只读） |
| 按关键词检索私有知识库、按文件名搜文件 | ✅ |
| 视频列表、重试 | ✅ |
| 删除视频 | ❌ 暂不支持（接口只认网页登录态，用网页端） |
| 其他平台 | ❌ 暂不支持，用网页端 |
| 重命名 / 标签 / 文件夹管理 | ❌ 暂不支持，用网页端 |
| 重新生成大纲 / 思维导图 / 问答 / 润色 | ❌ 暂不支持，网页端生成后可读 |

> 不承诺具体耗时。实际耗时取决于视频时长、网络与当前队列，合集批量会排队。
>
> 额度只在「音频提取完成」后才扣减；链接非法、平台不支持、解析失败都不会创建任务，不扣额度。



---

## 二、快速开始（3 步）

> **需要谛听账号**：API Key 是在账号里生成的，没有匿名通道。还没有账号时，
> 下面第 1 步的链接用微信扫码即完成注册（每月 30 分钟免费额度，5 分钟以内短视频不扣时长）。

### 1. 获取 API Key

打开 <https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill>，
微信扫码登录（没有账号就是注册），登录后点「创建 API Key」。

### 2. 配置环境变量

```bash
export DITING_API_KEY=你的Key
# 永久生效（zsh）
echo 'export DITING_API_KEY=你的Key' >> ~/.zshrc && source ~/.zshrc
```

### 3. 跑第一条命令

```bash
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS"
diting config        # 自查：Key 脱敏状态、渠道、base URL
diting --version     # 1.0.19 (channel=skillhub)
```

> **跑不通？九成是这三条**：
> ① `command not found: diting` → 用 `node bin/diting.js ...`，或把 `~/.diting-skills` 加进 `PATH`；
> ② `401` / Key 无效 → Key 没导出或复制不全，先跑 `diting config` 自查，再 `export DITING_API_KEY=新Key`；
> ③ `402` / `E2004` 可用时长不足 → 额度是账号级的，去 <https://diting.cc/pricing?from=github&c=20261216-github-skills&client=skill> 买时长包。
>
> 其余报错与排查顺序见下方 [七、常见问题](#七常见问题)，完整错误码表见 [ERROR_HANDLING.md](ERROR_HANDLING.md)。

---

## 三、安装

### 方式 0：npm 安装（Node.js 18+）

```bash
npm install -g diting-skills
diting --version
# 或免安装运行
npx -y diting-skills --help
```

> npm 安装会自动把本机渠道配置写入 `~/.diting-skills/channel.json`（`channel=npm`、`campaign=20261223-npm`）；可用环境变量 `DITING_SKILL_CHANNEL` 覆盖，或用 `DITING_SKILL_POSTINSTALL=0` 关闭自动写入。

### 方式 1：SkillHub / Agent 内安装（推荐）

直接把下面这句发给 Agent：

```text
请根据 https://skillhub.cn/install/skillhub.md 安装 @user_1c8b11dd/diting-ai
```

### 方式 2：一键脚本

```bash
curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
```

### 方式 3：手动（源码包，零第三方依赖）

```bash
curl -L https://codeload.github.com/DiTingAI/diting-ai-skills/tar.gz/refs/heads/main -o diting-skills.tar.gz
tar -xzf diting-skills.tar.gz && cd diting-ai-skills-main
node bin/diting.js --help
```

### 方式 4：其它 Agent 渠道（Claude Code / Cursor / OpenClaw / GitHub）

每个渠道带自己的渠道标识，按渠道可复制的提示词见 `AGENT_INSTALL_PROMPT.md`。统一形式：

```bash
DITING_SKILL_CHANNEL=<渠道> DITING_SKILL_CAMPAIGN=<活动> \
  curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
```

| 渠道 | `DITING_SKILL_CHANNEL` | 活动 `c` | 落地页 |
|---|---|---|---|
| SkillHub | `skillhub` | `20261216-skillhub-v2` | `https://diting.cc/skills?from=skillhub&c=20261216-skillhub-v2&client=skill` |
| Claude Code | `claude-code` | `20261216-claude-code` | `https://diting.cc/skills?from=claude-code&c=20261216-claude-code&client=skill` |
| Cursor | `cursor` | `20261216-cursor` | `https://diting.cc/skills?from=cursor&c=20261216-cursor&client=skill` |
| OpenClaw | `openclaw` | `20261216-openclaw` | `https://diting.cc/skills?from=openclaw&c=20261216-openclaw&client=skill` |
| GitHub 直装 | `github` | `20261216-github-skills` | `https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill` |
| npm 直装 | `npm` | `20261223-npm` | `https://diting.cc/skills?from=npm&c=20261223-npm&client=skill` |

> 渠道变量要同时写进 shell 配置（`export DITING_SKILL_CHANNEL=<渠道>`）并保持到后续命令，
> 否则 CLI 会回落到默认的 `skillhub`，渠道归因会算错。
>
> Claude Code 用户可再建一个软链，让 Claude Code 原生发现这个 Skill：
> `mkdir -p ~/.claude/skills && ln -sfn ~/.diting-skills ~/.claude/skills/diting`

> 脚本只用 Node 内置 `fetch`，**不需要 `npm install`**。需要 Node.js 18+。

### 方式 5：`npx skills`（通用 Agent）

```bash
npx skills add DiTingAI/diting-ai-skills --skill Diting --agent claude-code -y
```

> `npx skills`（vercel-labs/skills CLI）会自动发现本仓库的根目录 `SKILL.md`，Skill 名为 `Diting`，并安装到对应 Agent 的技能目录。
> 注意：`skills` CLI 自身要求 **Node.js ≥ 22.20**；如果本机是 Node 18 / 20，请使用上面的 `install.sh` 方式（本 Skill 本身只需 Node.js 18+）。
> 通过 `npx skills` 从 GitHub 安装时，可设置 `export DITING_SKILL_CHANNEL=github DITING_SKILL_CAMPAIGN=20261216-github-skills` 让渠道归因指向 GitHub。


---

## 四、用法

```bash
# 单视频转写
node scripts/transcribe.js --url "https://www.bilibili.com/video/BV1f6HheYExS"

# 看合集有几 P（默认第 1P）
node scripts/transcribe.js --url "https://www.bilibili.com/video/BV1f6HheYExS" --page 2

# 整合集一次性提交
node scripts/transcribe.js --url "https://www.bilibili.com/video/BV1f6HheYExS" --batch-all

# 短视频 / 图文平台（贴链接或整段分享文案都行）
node scripts/transcribe.js --url "https://<短链>/xxxxxxx"
node scripts/transcribe.js --url "https://<平台>/explore/xxxxxxx"

# 本地音视频（单文件 ≤ 200MB）
node scripts/transcribe.js --file "/path/to/meeting.mp4"

# 查状态 / 轮询到完成
node scripts/transcribe.js --task-id 8f3a2b1c-6d4e-4f5a-9b8c-7d6e5f4a3b2c --poll

# 读原文 / 纪要 / 详情
node scripts/asset_read.js --task-id 8f3a2b1c-6d4e-4f5a-9b8c-7d6e5f4a3b2c
node scripts/asset_read.js --task-id 8f3a2b1c-6d4e-4f5a-9b8c-7d6e5f4a3b2c --type summary

# 知识库检索
node scripts/search.js --query "吴恩达"

# 视频列表 / 重试
node scripts/transcribe.js --list --page 1 --page_size 10
node scripts/transcribe.js --video-id <id> --retry
```

完整指令表与自然语言路由见 [SKILL.md](SKILL.md)。

---

## 五、命令行之后去哪

命令行负责「提交 + 取文本」。重新生成大纲 / 思维导图、批量管理文件、导出 Obsidian 等结构化加工在网页端完成：

- 工作台：<https://diting.cc/home?from=github&c=20261216-github-skills&client=skill>
- 额度与套餐：<https://diting.cc/pricing?from=github&c=20261216-github-skills&client=skill>

`transcribe` 的返回值里带 `portal_url`，可直接给用户。

---

## 六、渠道归因与隐私

为了让「用户从哪个渠道装的这个 Skill」可归因，本 Skill 会对 `api.diting.cc` 的每次请求附带四个头：

| 请求头 | 内容 |
|---|---|
| `X-Visitor-Id` | 匿名设备标识，持久化在 `~/.diting-skills/visitor_id` |
| `X-Analytics-Source` | 固定 `diting` |
| `X-Page-Url` | 带 `from` / `c` 参数的落地地址 |
| `X-Aiditing-Client` | 固定 `skill` |

- npm 安装包会通过 `postinstall` 写入本机 `~/.diting-skills/channel.json`（未显式设置 `DITING_SKILL_CHANNEL` 时使用 `npm` 渠道）；可用 `DITING_SKILL_POSTINSTALL=0` 关闭。
- 只上报随机匿名标识，**不含用户名、主机名、文件路径、IP**；转写内容不会被用于训练。
- 关闭上报：`export DITING_SKILL_TELEMETRY=0`
- 从其它渠道分发本包时可覆盖：`DITING_SKILL_CHANNEL` / `DITING_SKILL_CAMPAIGN`

---

## 七、常见问题

**Q: 报 401 / API Key 无效？**
去 <https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill> 重新生成，然后 `export DITING_API_KEY=新Key`。
（怀疑 Key 泄露时，在同一页面删除旧 Key 即可。）

**Q: 报 402 / 可用时长不足，或 429 今日次数达上限？**
免费额度按账号计。查看套餐：<https://diting.cc/pricing?from=github&c=20261216-github-skills&client=skill>。

**Q: `command not found: diting`？**
用 `node bin/diting.js ...` 或自行把目录加到 PATH：

```bash
export PATH="$HOME/.diting-skills:$PATH"
```

**Q: 想转短视频 / 图文平台链接 / 本地文件？**
直接给链接或分享文案即可：`diting transcribe --url "<链接或分享文案>"`；
本地文件用 `diting transcribe --file "<路径>"`（单文件 ≤ 200MB，更大文件请在网页端 <https://diting.cc> 上传）。
其他平台暂不支持，也会明确报错而不会白跑一次。

---

## 八、演示

演示视频与操作示例见文档站：<https://ditingai.github.io/diting-ai-skills/>
（录制内容较早，安装步骤以本文第三节为准）。

## 九、版本

- **当前版本**：v1.0.19（2026-12-23）
- **变更历史**：[CHANGELOG.md](CHANGELOG.md)
- 本版重点（1.0.19）：npm 发布链路切换到 Trusted Publishing（GitHub Actions OIDC，不再依赖 `NPM_TOKEN`），并修正文档示例参数（`--type transcript --format original`）；命令行用法、返回字段与 1.0.18 一致，已配置 DITING_API_KEY 的用户无需操作。

## 十、支持

- 仓库：<https://github.com/DiTingAI/diting-ai-skills>
- 问题反馈：<https://github.com/DiTingAI/diting-ai-skills/issues>
- 文档站：<https://ditingai.github.io/diting-ai-skills/>
- 讨论区 / FAQ：<https://github.com/DiTingAI/diting-ai-skills/discussions/2>
- API 文档：<https://diting.cc/api-doc.html>

## 十一、License

MIT No Attribution（MIT-0）。仓库根目录有 [LICENSE](LICENSE)；
由于 SkillHub 不接受无扩展名文件，分发包不包含该文件，许可证全文如下：

```text
MIT No Attribution

Copyright 2026 谛听 AI

Permission is hereby granted, free of charge, to any person obtaining a copy of this
software and associated documentation files (the "Software"), to deal in the Software
without restriction, including without limitation the rights to use, copy, modify,
merge, publish, distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE
OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
