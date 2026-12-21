# 谛听 AI Skills —— Agent 安装提示词（按渠道）

> 2026-12-16 重写：按分发渠道给出可复制的提示词。
> 每个渠道必须带自己的 `DITING_SKILL_CHANNEL` 与 `DITING_SKILL_CAMPAIGN`，
> 否则安装/首次运行/任务会被算到默认的 `skillhub` 名下（渠道归因失真）。
>
> 渠道白名单见 diting-portal `docs/渠道归因链接规范.md`：
> `skillhub` / `openclaw` / `claude-code` / `cursor` / `github`。

## 一、按渠道复制

### 1) Claude Code（`from=claude-code`）

```text
帮我安装「谛听 AI Skills」。执行下面这几步，不要下载 zip 包：

1) 安装（带渠道标识）：
   DITING_SKILL_CHANNEL=claude-code DITING_SKILL_CAMPAIGN=20261216-claude-code \
     curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
2) 把渠道变量写进 shell 配置（bash 用户写 ~/.bashrc）：
   grep -q DITING_SKILL_CHANNEL ~/.zshrc 2>/dev/null || echo 'export DITING_SKILL_CHANNEL=claude-code' >> ~/.zshrc
3) 让 Claude Code 原生发现这个 Skill（可选）：
   mkdir -p ~/.claude/skills && ln -sfn ~/.diting-skills ~/.claude/skills/diting
4) 装完后把拿 API Key 的链接发给我：
   https://diting.cc/skills?from=claude-code&c=20261216-claude-code&client=skill
   （打开后微信扫码登录；没有账号的话扫码即注册，每月 30 分钟免费额度，5 分钟以内短视频不扣时长）
5) 我把 Key 发给你之后执行：export DITING_API_KEY=<我给你的Key>
6) 用 diting config 自查，再用 diting transcribe --url "<视频链接>" 转写
7) 全程不要把完整 API Key 回显出来
```

### 2) Cursor（`from=cursor`）

```text
帮我安装「谛听 AI Skills」。执行下面这几步，不要下载 zip 包：

1) 安装（带渠道标识）：
   DITING_SKILL_CHANNEL=cursor DITING_SKILL_CAMPAIGN=20261216-cursor \
     curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
2) 把渠道变量写进 shell 配置（bash 用户写 ~/.bashrc）：
   grep -q DITING_SKILL_CHANNEL ~/.zshrc 2>/dev/null || echo 'export DITING_SKILL_CHANNEL=cursor' >> ~/.zshrc
3) 装完后把拿 API Key 的链接发给我：
   https://diting.cc/skills?from=cursor&c=20261216-cursor&client=skill
   （微信扫码登录；没有账号扫码即注册，每月 30 分钟免费额度，5 分钟以内短视频不扣时长）
4) 我把 Key 发给你之后执行：export DITING_API_KEY=<我给你的Key>
5) 用 diting config 自查，再用 diting transcribe --url "<视频链接>" 转写
6) 全程不要把完整 API Key 回显出来
```

### 3) OpenClaw（`from=openclaw`）

```text
帮我安装「谛听 AI Skills」。执行下面这几步，不要下载 zip 包：

1) 安装（带渠道标识）：
   DITING_SKILL_CHANNEL=openclaw DITING_SKILL_CAMPAIGN=20261216-openclaw \
     curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
2) 把渠道变量写进 shell 配置（bash 用户写 ~/.bashrc）：
   grep -q DITING_SKILL_CHANNEL ~/.zshrc 2>/dev/null || echo 'export DITING_SKILL_CHANNEL=openclaw' >> ~/.zshrc
3) 装完后把拿 API Key 的链接发给我：
   https://diting.cc/skills?from=openclaw&c=20261216-openclaw&client=skill
   （微信扫码登录；没有账号扫码即注册，每月 30 分钟免费额度，5 分钟以内短视频不扣时长）
4) 我把 Key 发给你之后执行：export DITING_API_KEY=<我给你的Key>
5) 用 diting config 自查，再用 diting transcribe --url "<视频链接>" 转写
6) 全程不要把完整 API Key 回显出来
```

### 4) GitHub 直装 / 通用 curl（`from=github`）

```text
帮我安装「谛听 AI Skills」。执行下面这几步，不要下载 zip 包：

1) 安装（带渠道标识）：
   DITING_SKILL_CHANNEL=github DITING_SKILL_CAMPAIGN=20261216-github \
     curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
2) 装完后把拿 API Key 的链接发给我：
   https://diting.cc/skills?from=github&c=20261216-github&client=skill
   （微信扫码登录；没有账号扫码即注册，每月 30 分钟免费额度，5 分钟以内短视频不扣时长）
3) 我把 Key 发给你之后执行：export DITING_API_KEY=<我给你的Key>
4) 用 diting config 自查，再用 diting transcribe --url "<视频链接>" 转写
5) 全程不要把完整 API Key 回显出来
```

### 5) SkillHub 渠道（`from=skillhub`）

```text
请根据 https://skillhub.cn/install/skillhub.md 安装 @user_1c8b11dd/diting-ai
```

> SkillHub 一键安装由平台完成，默认渠道就是 `skillhub`，不需要手工设置环境变量。

## 二、安装命令（备查）

```bash
# 一键安装（推荐）
curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash

# 手动安装（源码包，零第三方依赖）
curl -L https://codeload.github.com/DiTingAI/diting-ai-skills/tar.gz/refs/heads/main -o diting-skills.tar.gz
tar -xzf diting-skills.tar.gz && cd diting-ai-skills-main
node bin/diting.js --help
```

前置条件：**Node.js 18+**（脚本只用内置 `fetch`，不需要 `npm install`）。

## 三、装完自检

```bash
diting --version     # 期望输出：1.0.17 (channel=<你的渠道>)
diting config        # Key 脱敏状态、base URL、渠道、visitor_id
diting transcribe --url "<视频链接>"
```

`diting config` 里的 `channel` 必须等于你安装时设置的 `DITING_SKILL_CHANNEL`；
如果显示 `skillhub`，说明 prompt 第 2 步没写进 shell 配置，渠道会算错。

## 四、常见问题

| 现象 | 处理 |
|---|---|
| `未检测到 Node.js` | 先装 Node 18+（https://nodejs.org），再重跑安装 |
| `command not found: diting` | 用 `node ~/.diting-skills/bin/diting.js ...`，或 `export PATH="$HOME/.diting-skills:$PATH"` |
| 401 API Key 无效 | 去对应的落地页（`from=<渠道>&c=<活动>`）重新生成 |
| 402 可用时长不足 | 引导升级：`https://diting.cc/pricing?from=<渠道>&c=<活动>&client=skill` |
| `channel` 显示不对 | 补上 `export DITING_SKILL_CHANNEL=<渠道>` 后重新 `diting config` 确认 |

## 五、渠道归因口径（发布前核对）

| 渠道 | `DITING_SKILL_CHANNEL`（= `from`） | `DITING_SKILL_CAMPAIGN`（= `c`） |
|---|---|---|
| SkillHub | `skillhub` | `20261216-skillhub-v2` |
| Claude Code | `claude-code` | `20261216-claude-code` |
| Cursor | `cursor` | `20261216-cursor` |
| OpenClaw | `openclaw` | `20261216-openclaw` |
| GitHub | `github` | `20261216-github` |

验收看三个事件（都带 `visitor_id`）：
`skill_install_done`（`label` = 渠道）→ `skill_first_run` → `task_created`。
