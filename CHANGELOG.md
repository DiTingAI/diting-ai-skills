# 更新日志

所有项目的显著变更都将记录在此文件中。

## [1.0.19] - 2026-12-23

> 主题：**npm 发布切换到 Trusted Publishing（OIDC）+ 文档示例参数修正（零 API/功能变更）**。
> 背景：npm 正在限制绕过 2FA 的长期 token；本版用于验证 `.github/workflows/release-npm.yml` 通过 GitHub Actions OIDC 发布，不再依赖 `NPM_TOKEN`。

### 变更

- npm 发布 workflow 移除 `NODE_AUTH_TOKEN` / `secrets.NPM_TOKEN`，改用 npm Trusted Publishing（`id-token: write`，保留 `--provenance --access public`）。
- 文档示例 `diting asset-read --type original` 修正为 CLI 实际支持的 `--type transcript --format original`（quick-start / basic-usage / docs index / examples README）。
- `AGENT_INSTALL_GUIDE.md` 移除「npm 包未发布」的过时说明，补充已发布到 npm 的安装方式。

### 不变

命令行参数、返回字段、API 协议、错误码、埋点与 npm 安装自动归因行为均与 1.0.18 一致；已安装用户无需操作。

## [1.0.18] - 2026-12-23

> 主题：**npm 渠道首发准备 + npm 安装自动归因（零 API/功能变更）**。
> 背景：npm 上 `diting-skills` 可用且当前仓库已是完整 Node CLI；补齐 npm 分发与安装渠道识别，避免 npm 流量被默认记入 SkillHub。

### 变更

- `package.json` 补充 `repository` / `bugs` / `engines`（Node.js >=18）与 Agent Skill / CLI 关键词；新增 `postinstall` 脚本。
- 新增 `scripts/postinstall.js`：npm 安装时在 `~/.diting-skills/channel.json` 写入 `channel=npm`、`campaign=20261223-npm`（env 优先、既存配置不覆盖、源码 checkout 跳过）。
- `scripts/channel.js` 支持读取 `~/.diting-skills/channel.json`，仍以 `DITING_SKILL_CHANNEL` / `DITING_SKILL_CAMPAIGN` 为最高优先级，默认渠道保持 `skillhub`。
- 新增 `.github/workflows/release-npm.yml`：推送 `v*` tag 时测试、校验 tag 与版本号、`npm pack --dry-run`、`npm publish --provenance`。
- README / 文档站 / `llms.txt` 补充 npm 安装方式与 npm 渠道归因说明。

### 不变

命令行参数、返回字段、API 协议、错误码、埋点事件名与 SkillHub 默认渠道行为均与 1.0.17 一致。

## [1.0.17] - 2026-12-21

> 主题：**SkillHub 使用指南改为 3 步上手（零功能变更）**。
> 背景：SkillHub 累计下载 1170 次，但新版本上线后只有 4 个 `skill_first_run` 用户，其中 2 个出现 `E2002` / `CLIENT_ERROR`；平台侧使用指南此前仅写「下载 SKILL.md 获取完整文档」，没有把用户带到 API Key 与第一条命令。

### 变更

- SkillHub「Skill 概述 / 使用指南」改为 3 步：创建 API Key（带归因链接）→ `export DITING_API_KEY` → 跑第一条转写命令；补充 `diting config` 自查入口。
- 文案统一不使用第三方平台商标，沿用「视频链接 / 短视频 / 图文平台分享链接」通用表述。
- 提交前失败（HTTP 400 / `E2002` / `CLIENT_ERROR`）改为可执行提示，顶层 catch 追加 `diting config` 排查建议；不改 `errorCode` / status / 埋点口径。

### 不变

命令行参数、返回字段、埋点、安装方式与 1.0.16 完全一致；已配置 DITING_API_KEY 的用户无需操作。

## [1.0.16] - 2026-12-16

> 主题：**上架描述与额度口径校准（零功能变更）**。

### 变更

- 统一额度文案：由「新账号送 30 分钟额度」改为「每月 30 分钟免费额度，5 分钟以内短视频不扣时长」，与官网口径一致。
- README / 文档站新增 `npx skills` 通用 Agent 安装方式与 Node.js ≥ 22.20 提示、English Overview。
- SkillHub 平台侧描述需同步粘贴 `SKILLHUB_LISTING.md` 第 3 节最新文本（平台字段不会自动从仓库更新）。

### 不变

命令行参数、返回字段、埋点、安装方式与 1.0.15 完全一致；已配置 DITING_API_KEY 的用户无需操作。

## [1.0.15] - 2026-12-16

> 主题：**按 SkillHub TRACE 评测报告做的文档校准（零功能变更）**。
> 评测结论：安全无风险、能力扎实、报错友好；但 5 位评审都指出
> 「文档/示例与实际不一致、版本号混乱、示例跑不通、FAQ 不集中」。
> 逐条核对后确认 5 处真问题（其中 2 处是 1.0.14 清理商标时引入的），本版修完。

### 修正

- **示例链接恢复可运行**：1.0.14 为去商标把示例换成了 `www.example.com` 占位链接，
  评测按示例执行会直接报错。恢复为真实可跑的演示视频链接（README ×4、SKILL.md ×3）。
- **删除功能文案与实际对齐**：能力表写「删除视频 ❌ 暂不支持」，但 README 用法、
  SKILL.md 脚本说明、references 里仍列着 `--delete` 示例（API Key 调用必 401）。
  全部改为「不支持，仅网页端」。
- **版本号一致**：`package-lock.json` 的 version 停在 1.0.1（与 package.json / _meta.json 不符），
  已对齐到 1.0.15。
- **SKILL.md 补集中 FAQ**：无 Key / 支持哪些输入 / 耗时口径 / 额度扣减 / 不支持的操作。

### 不变

命令行参数、返回字段、埋点、安装方式与 1.0.14 完全一致；已配置 DITING_API_KEY 的用户无需操作。

## [1.0.14] - 2026-12-16

> 主题：**合规二次整改 + 首次运行埋点 + 换新活动参数**。
> 背景：2026-12-08 因「小红书商标侵权」被 SkillHub 封禁，申诉驳回；
> 1.0.13 只清了「小红书」两个字，B站 / YouTube / 快手 等平台名仍在展示文案里，
> 按同一条规则随时会被再判一次。本版把所有展示字段（含 SKILL.md 正文）里的
> 第三方平台名称全部改为通用表述，避免再次触线。

### 变更

- **全量清理第三方平台名称**：`SKILL.md`（12 处）、`README.md`、`references/*.md`、
  CLI 帮助与提示文案（`bin/diting.js`、`scripts/transcribe.js`）统一改为
  「视频 / 短视频 / 图文平台」；`scripts/` 里的检测用域名（解析逻辑）保持不变。
- **新增 `skill_first_run` 事件**：首次在本机执行任意命令时上报一次
  （`~/.diting-skills/first_run` 去重，不需要 API Key，1.5s 超时、失败静默）。
  SkillHub 的下载量统计的是安装包被拉取次数（爬虫/扫描/沙箱都会算），
  这条事件才能区分「拉包」与「真有人跑过」。
- **活动参数换新**：默认 `c=` 由 `20261123-skillhub` 改为 `20261216-skillhub-v2`，
  用于把企业号重发后的流量与封禁前分开看（`DITING_SKILL_CAMPAIGN` 仍可覆盖）。
- 测试隔离：`__tests__/cli.test.js` 改为 `DITING_SKILL_TELEMETRY=0` + 临时 home，
  避免测试触发首次运行上报、污染线上数据。

### 不变

命令行参数、返回字段、安装方式与 1.0.13 一致；已配置 `DITING_API_KEY` 的用户无需操作。

## [1.0.13] - 2026-12-11

> 主题：**上架文案合规清理（无功能变更）**。
> 起因：2026-12-08 SkillHub 以「小红书商标侵权」封禁本 Skill，要求提供平台商标授权才能解封。
> 个人开发者拿不到该类授权，唯一可行路径是把第三方平台商标字样从展示字段里去掉，再提交申诉。

### 调整

- 显示名称、描述、Skill 概述、`SKILL.md` 的 `description` 与能力表、`README.md` 首段，
  第三方平台商标统一改为「短视频 / 图文平台」通用表述；`package.json` 的 `description` 同步。
- **转写能力与命令完全不变**：支持的链接形态、参数、返回字段与 v1.0.12 一致；
  代码层（`bin/diting.js`、`scripts/transcribe.js`）未改动，平台域名解析逻辑原样保留。

### 为什么只改文案

商标使用与「能处理某平台链接」是两件事：本 Skill 不声称与任何平台存在合作或授权关系，
名字里出现第三方商标才会构成平台风控的判定依据。把名称里的商标去掉即可，不需要也不应该
用 `XHS`、`红书` 等变体规避（会被判恶意规避）。

## [1.0.12] - 2026-12-05

> 主题：**补上 CLI 的失败埋点 + 合集引导**。
> 起因：真实用户只有 2 人、任务 3 条，运维只能看到「有人提交了」，
> 看不到「谁卡在哪一步」——提交前的报错（链接无效 / 401 / 402 / 429）
> 连任务都不会创建，服务端没有任何记录。

### 新增

- **`reportClientEvent()`（`scripts/shared.js`）**
  复用 `POST /api/v1/analytics/event`；`visitor_id` 与安装、首调共用
  `channel.getVisitorId()`；1.5s 超时、失败静默，
  `DITING_SKILL_TELEMETRY=0` 时自动跳过。字段按后端的列宽截断
  （`error_code` 32 / `platform_task_id` 64 / `source_type` 16）。

- **两个上报点（`scripts/transcribe.js`）**
  - 轮询到失败 → `skill_task_failed`，带 `current_step` 与视频时长；
  - 顶层 catch → `skill_call_failed`，覆盖提交前的失败（含 `E2002` / `E2004` / 限流）。
  加了 `reported` 标记，同一次失败不会被算两次。

- **合集引导 `next_step`**
  提交多 P / 合集的单个 P 时，返回体多一个 `next_step` 字段，告诉 Agent
  「这是 N P 的合集，本次只提交了第 X P」，由 Agent 追问是否整集转。
  **不自动提交、不额外扣额度**；`--batch-all` 时不出现。

### 不变

命令行参数、安装方式、返回字段（仅多一个可选的 `next_step`）与 1.0.11 一致。
已配置 `DITING_API_KEY` 的用户无需重装，重装也只多了埋点，不影响用法。

## [1.0.11] - 2026-11-26

> 主题：**版本号递增版，无命令行功能变更**。
> 起因：SkillHub 强制「同一 slug 不能重复发布同一版本号」，改个上架文案也必须发新版本。
> 因此本版只为让平台能接受更新，功能与 1.0.10 完全一致 —— 已安装用户无需重装。

### 变更

- `package.json` / `_meta.json` 版本号 1.0.10 → 1.0.11（`--version` 与详情页保持一致）
- 新增 `SKILLHUB_LISTING.md`：上架文案（名称/描述/概述/变更说明）+ 发版同步清单，
  避免「代码已改、平台文案还停在旧版本」这类漂移（1.0.10 发版时踩过一次）

### 不变

命令行参数、返回字段、安装方式均与 1.0.10 一致。

## [1.0.10] - 2026-11-25

> 主题：**把文档里写了、代码里没有的三类输入补上**。
> 1.0.4 的勘误承认过「上传接口一直存在」，但 CLI 一直只有 B 站两条调用；
> 描述与实际能力的差距必须靠实现补齐，不能靠改文案掩盖。

### 新增

- **抖音 / 小红书转写**
  `transcribe --url` 自动识别平台（`douyin.com` / `iesdouyin.com` / `xiaohongshu.com` / `xhslink.com`），
  App 复制出来的整段分享文案可直接贴，服务端负责抠链接、解短链、规范化地址。
  通道：`POST /v1/transcriptions/{platform}/check` → `POST /v1/transcriptions/{platform}`。

- **本地音视频上传**
  `transcribe --file <路径>`，multipart 直传 `POST /v1/transcriptions/upload`，单文件 ≤ 200MB。
  超限在本地就拦掉，不浪费上传时间、也不创建任务。

- **`scripts/shared.js` 新增 `requestMultipart`**
  手工拼 boundary（不依赖 Node 19.8 才有的 `fs.openAsBlob`），保留全部渠道埋点头，
  并与 `requestJSON` 共用同一套响应解析与错误话术（401 / 402 / 429 的转化入口不重复实现两遍）。

### 修正

- **删除「解析失败会白跑一次扣额度」的错误表述**
  实际扣费点在「音频提取完成」之后（`diting-api/services/video_service.go` 步骤 3.13），
  链接非法、平台不支持、解析失败都不会创建任务，**一分额度都不扣**；
  失败任务已扣的时长系统还会退还（`shouldRefundOnDelete` 注释亦明确 failed 已退）。
  SKILL.md / README.md / references/transcribe.md 已统一改正，并补上额度口径说明。

- **小红书短链补齐 `xhslink.cn`**
  App 现在分享出来的是 `xhslink.cn`（不是 `.com`），只认 `.com` 会把真实分享判成
  「暂不支持该链接」。后端 `services/platform_video_test.go` 早有「小红书短链cn真实形态」用例，
  CLI 侧漏了——已补，并加了真实分享文案的回归用例。

- **失败任务不再显示「未知错误」**
  `GET /api/v1/videos/{id}/status` 返回的失败原因是 `error_msg`，
  而 `pollTask` 读的是 `status.error`（后端根本没这个 key），
  于是所有失败一律显示「未知错误」。现在读 `error_msg` 并带上 `current_step`，
  例如：`任务 xxx 失败（extracting_audio）: 处理失败，请稍后重试`。

- **删除能力从「✅ 支持」降为「❌ 暂不支持」，401 也不再一律说成 Key 过期**
  实测 `DELETE /api/v1/videos/{id}` 用 API Key 调用返回 401（该路由挂 `AuthRequired`，只认 JWT），
  而 `GET /api/v1/videos/{id}` 与 `POST /api/v1/videos/{id}/retry` 用同一把 Key 都正常。
  此前 CLI 把这类 401 统一报成「API Key 无效或已过期」，用户只会去反复重建 Key。
  现在按服务端原文区分：提到「登录 / 令牌」→ 说明这是只认网页登录态的接口；
  否则才是 Key 本身失效。SKILL.md / README / references 的能力表同步改正。

- **错误文案优先级修正**
  后端错误形状是 `{code, message, error:{error_code, message, detail}}`，其中 `detail` 常是技术词
  （如「无效的请求参数」），能直接给用户看的是 `error.message` / 顶层 `message`
  （如「无法获取视频时长，请稍后重试；若持续失败请改用本地上传」）。
  此前先取 `detail`，等于把可执行建议换成了无信息量的一句话。

- **重复文件不再报成失败**
  服务端按内容哈希判重，返回的 `duplicate_files` 表示「这个文件此前已转过」，
  现在单独给一句带任务列表出口的提示，而不是混在失败文案里、把 Agent 推向重复上传。

- **`b23.tv` 短链真正可用了**
  此前 `transcribe.js` 的本地校验只认 `bilibili.com/video/BV…` 与 `av…`，
  而 SKILL.md 一直写着「支持 b23.tv 短链」——文档承诺与实现不一致。
  现在短链不再被本地拒绝，交由服务端解析（`video_service.go` 已把 b23.tv 视为 B 站域名）。

### 通道说明（重要）

抖音 / 小红书 / 上传**不能**走 `/api/v1/videos/{douyin,xhs,upload}`：
那组路由挂的是 `mainmw.AuthRequired`（只认 JWT），API Key 打过去必然 401。
本 Skill 统一走 `/v1/*`（`VerifyAPIKey`）。B 站仍走 `/api/v1/videos/*`，因为多P / 合集批量只有这条通道有。

### 待跟进（服务端，不在本包范围内）

- **小红书取流偶发失败**（2026-11-25 实测 1 例）：提交侧（短链解析、元数据探测、建任务）正常，
  该笔记在服务端 `extracting_audio` 阶段失败，`error_msg` 只有通用文案「处理失败，请稍后重试」。
  排查方向：家宽 worker `pickStream` 按体积最小选档，注释假设「各档都是完整 mp4」，
  若最小档是纯视频轨则步骤 3.8 的 ffprobe 检查判死；且 `translateError` 没有小红书 / 媒体类分支，
  真实错误被吞掉。修复在 diting-api 侧，与本 Package 无关。

### 兼容性

- `--url` / `--task-id` / `--poll` / `--list` 等既有参数与返回字段：**完全不变**。
- 返回结构新增 `platform` 字段（`bilibili` / `douyin` / `xhs`）；上传额外返回
  `fileNames` / `failedFiles` / `duplicateFiles`。老调用方忽略即可。
- 已配置 `DITING_API_KEY` 的用户无需任何操作。

## [1.0.8] - 2026-11-24

> 主题：**把「需要账号」说在前面**。命令与返回结构一行没改，只修一件事：
> 用户装完 Skill 之后，不知道自己还缺一个账号。

### 修正

- **`SKILL.md` 的 `description` 标明前置条件**
  加上「需要谛听账号（diting.cc 微信扫码即注册，免费送 30 分钟额度）」。
  这一行是 SkillHub 列表页上用户唯一会读到的文字，此前只写了 `DITING_API_KEY`，
  读起来像一个装完就能直接跑的工具。

- **`SKILL.md` 第三节改为「先有账号，再拿 API Key」**
  原文只有一句「登录后点创建 API Key」，隐含了「你已经有账号」这个前提。
  现在把注册与建 Key 拆成两个明确步骤，并补了一条给 Agent 的行为约束：
  用户说没有 Key 时，要把注册讲清楚，不能只回一句「去创建 API Key」。

- **`README.md` / `AGENT_INSTALL_GUIDE.md` / `AGENT_INSTALL_PROMPT.md` 同步同一口径**
  三个安装入口都补上账号说明，避免文档之间说法不一致。

### 依据

1.0.7 上线后，渠道漏斗显示断点在「建 Key」而不是安装：
落地到 `/skills` 的访客走到了页面，但页面本身是 Key 管理界面，
没账号的人看到它，无法判断自己该做什么。这一版只改文案，
对已安装用户、已有 Key 的用户没有任何影响。

### 兼容性

- 命令行参数、返回字段、接口地址：**完全不变**。
- 已配置 `DITING_API_KEY` 的用户无需任何操作。

## [1.0.7] - 2026-11-24

> 主题：**把用户接回网页端**。前六版解决的是「能不能用」，这一版解决「用完往哪走」。

### 新增

- **`transcribe` 返回 `web_urls` + `web_library_url`**
  此前只有 `portal_url`（通用落地页 `/skills`），用户点进去还要自己再找一遍任务，
  承接就断在这一步。现在每条任务给一条 `/video-doc/{task_id}`（与 `taskIds` 一一对应），
  另给一个任务列表页 `/home`，供批量场景收口。
- **`transcribe --poll` 完成后返回 `web_url`**
  任务完成的那一刻是用户最想看「完整笔记长什么样」的时刻，链接直接给到位。
- **`transcribe --list` 返回 `web_list_url`**
  列表 / 搜索场景没有单一 task_id，此前 Agent 只能把文件名念一遍，用户没有出口。
- **`asset-read` 全类型返回 `web_url`**
  `--type transcript / summary / outline / mindmap / qa / polish / chapters`
  以及不带 `--type` 的整份详情，都带上了同一条直链（`attachWebUrl` 统一注入）。
- `scripts/channel.js` 新增 `videoDocUrl(taskId)` 与 `libraryUrl()`，复用 `from` / `c` 归因参数。
- **回流链接带 `src=return` 标记（可测量性前提，数据校验后追加）**

  网页端的 `from=skillhub` 是**首触持久化**的（`attribution.js:118`）：用户只要从 `/skills`
  进来过一次，之后所有埋点的 `page_url` 都会被自动补上 `from=skillhub`。
  于是「用户点了本 Skill 给的回流链接」和「用户自己打开网站」在数据上完全一致，
  **回流效果无法归因** —— 加了钩子却测不出钩子的效果，等于没做。

  `appendAttribution` 遇到已带 `from` 的 URL 会原样返回（`attribution.js:163`），
  所以显式写进 URL 的 `src=return` 会完整落进 `page_url`；`parseAttribution`
  只解析 `from`/`c`，不受影响。

  上线后一条 SQL 即可算出回流：
  ```sql
  SELECT COUNT(DISTINCT visitor_id) AS return_uv
  FROM analytics_events WHERE page_url LIKE '%src=return%';
  ```

### 为什么落地页是 `/video-doc/` 而不是 `/share/`

skill 用户 100% 已经注册过（用 skill 的前提就是登录建 API Key）。
`/share/{id}` 是给**未注册访客**看的分享页，CTA 全是「注册 / 免费体验」，
对已有账号的人无效，也形不成「这是我的知识库」的认知。
`/video-doc/{id}` 是工作台详情页，左侧有导航、能回到任务列表，才具备资产沉淀感。

登录墙问题由前端解决：**配套改动 `diting-portal` 的路由守卫**，
`/video-doc/:id`、`/video-classic/:id` 未登录时不再踢回首页，
改为降级重定向到 `/share/{id}`（保留 `from` / `c` 参数）。
于是同一个链接对两类人都成立：

- 已登录 → 工作台详情页（大多数情况）
- 未登录 / 换设备 / 链接被转发 → 公开笔记页，内容照常可见

### 修复

- **文档里的 `task_id` 格式是错的**
  全包 62 处示例写作 `tsk_20260703_xxxxxxxx` 这类 `tsk_` 前缀格式，
  但生产库 55,765 条任务 **100% 是 UUID**，`tsk_` 前缀 0 条。
  更严重的是 `basic-usage.md` 里 `grep -o "tsk_[^ ]*"` 的提取脚本，
  对真实输出**永远匹配不到**，整套自动化示例是失效的。
  现已全部改为 UUID 形态，提取命令改用 UUID 正则。
- **`attachWebUrl` 的 id 取值加形状校验**
  走 `--asset-id` 时响应来自 `/v1/assets/{assetId}`，其 `id` 可能是 asset_id 而非 task_id，
  直接拼 `/video-doc/` 会 404。现在优先用显式 `--task-id`，其次 `taskId` 字段，
  最后才用「形状确实是 UUID」的 `id`。

### 说明

- 不改后端接口，链接由 CLI 侧用 `task_id` 自行拼接；`task_id` 即详情接口返回的 `id`。
- 归因口径不变：`from=skillhub&c=20261123-skillhub&client=skill`，
  网页端落地事件会带着这组参数落到 `analytics_events.page_url`，可直接统计「链接回流率」。
- **时机**：详情页与分享页都只对 `completed` 任务开放，未完成时打开会提示尚未完成。
  `transcribe` 提交后返回的 `web_urls` 需等任务跑完才可点，
  `--poll` 完成后返回的 `web_url` 可立即使用；`SKILL.md` 已注明这一点。
- **隐私**：用户未登录时链接会降级成公开笔记页，那种形态下持有链接者即可查看完整内容
  （后端 `/share/{task_id}` 的凭证模型是「标识不可枚举即凭证」，只按 task_id 查、不校验归属）。
  `SKILL.md` 第八节要求 Agent 只在「用户自己的任务」场景给出该链接，并在用户询问时如实说明。

## [1.0.6] - 2026-11-24

> 主题：**回归测试修复**。三个功能性问题，都是 1.0.2 起就存在的既存缺陷，
> 与 1.0.4 / 1.0.5 的渠道归因改动无关（那两版改动已全部通过回归）。

### 修复

- **`search` 恒返回 `success: false`**
  `/api/v1/search` 对应后端 `KnowledgeBaseController.Chat`，响应体是
  `{ answer, references, task_ids }`，**没有 `code` 字段**；原实现判 `response.code === 0`，
  于是每次搜索都被判为失败，Agent 会据此回「查询失败」。
  现改为「requestJSON 对非 2xx 已抛错，能走到返回即成功」，同时保留 `code` 兼容分支。
- **`search` 的引用来源恒为空**
  真实字段叫 `references`，原代码读 `sources` → 永远拿到空数组。
  现在同时输出 `references`（新）与 `sources`（兼容旧调用），并补充 `task_ids`。
- **`asset-read` 按类型读取被静默忽略**
  SKILL.md 与对外示例写的是 `--task-id … --type summary`，但脚本只认
  `--video-id` + 布尔开关（`--summary`）。照文档执行会返回整份详情而不是纪要，且不报错。
  现在两种写法等价：新增 `--type`（transcript / summary / outline / mindmap / qa / polish / chapters），
  `--task-id` 与 `--video-id` 互为别名；非法 `--type` 会明确报错并列出可选值。
- **请求超时形同虚设**
  原 `extraHeaders: { timeout: '600000' }` 只是把 `timeout` 当成一个无意义的 HTTP 头发出去，
  没有任何超时控制，网络挂起时 CLI 会一直卡住。改为 `AbortSignal.timeout`（纪要 10 分钟），
  超时给出中文提示（含秒数与 URL）。
- **`update` 兜底提示的链接不可归因**
  未支持的更新操作提示里是裸链 `https://diting.cc`，已补 `from` / `c` 参数，与归因规范一致。

### 文档

- API 文档地址更新为 <https://diting.cc/api-doc.html>（旧地址 `api.diting.cc/docs` 已 404），
  涉及 README / SKILL / CHANGELOG / RELEASE_NOTES / SKILLS_RELEASE_SUMMARY / docs / examples 共 7 处
- SKILL.md 新增「接口文档（权威出处）」小节：说明官方开放 API `/v1/transcriptions/*` 与本 Skill
  当前走的网页端兼容通道 `/api/v1/videos/*` 是两套入口，字段有疑问时以实际返回为准
- references/asset-read.md 补充 `--type` / `--task-id` 两种等价写法的说明

### 回归验证

| 层级 | 结果 |
|---|---|
| CLI 命令矩阵（本地 mock，35 条用例） | 31 条正常 + 4 条预期报错；31/31 请求带齐渠道埋点头 |
| Skills 单测 | 4/4 通过 |
| Portal 单测 | 72 文件 / 1134 用例通过 |
| Portal 构建 | 构建成功 + prerender 14/14 + SEO 门禁通过 |
| API | `go build ./...` + models/middleware 测试通过 |

## [1.0.5] - 2026-11-23

> 纯文档/打包同步版，**无代码行为变更**（脚本与 1.0.4 完全一致）。

### 变更

- README 恢复演示视频章节（B 站 `BV1T7Td69EyF`，录制于 v1.0.1），并逐条标注 3 处已变化：
  安装方式（zip/提示词 → `install.sh`）、取 Key 页面（`/home/apikey` → `/skills`）、
  能力边界（英文翻译/语义润色属网页端，Skill 只做转写/读取/检索）
- README 章节号顺延（演示视频 八、版本 九、支持 十、License 十一）

### 为什么单独发一版

SkillHub 的「文件」页（README 渲染）读的是**上传包内**的 README，而不是 GitHub 上的。
1.0.4 包已审核通过并在线上，但包里没有演示视频段；不重新打包，SkillHub 上永远看不到该章节。
按语义化版本，这种「只换文档、不动行为」的同步发一版 patch 比改已发布包更安全——
已装 1.0.4 的用户不受影响，也不需要理解为什么版本号没变内容却变了。

## [1.0.4] - 2026-11-23

> 主题：**渠道止血 + 归因埋点**。
> 线上 1.0.2 发布于 2026-07-07，到本次发布已 139 天未更新；
> SkillHub 累计下载 791 次，但因为落地链接是裸链、CLI 不带终端标识，**一次都归因不了**。

### 新增

- **渠道归因模块** `scripts/channel.js`
  - 所有对外链接统一带 `?from=skillhub&c=20261123-skillhub`（可用 `DITING_SKILL_CHANNEL` / `DITING_SKILL_CAMPAIGN` 覆盖）
  - 落地链接从 `/home/apikey` 改为规范路径 `/skills`（前者是旧 URL，会 redirect 且 query 不可靠）
- **CLI 埋点头**：每次请求带 `X-Visitor-Id` / `X-Analytics-Source` / `X-Page-Url` / `X-Aiditing-Client`
  - 服务端在任务落库后据此补报 `upload_done`（page_url 含渠道参数），
    于是「渠道落地 → 注册 → 转写」可用 `visitor_id` 串联，**无需后端改动**
  - 匿名设备标识持久化在 `~/.diting-skills/visitor_id`，不含用户名 / 主机名 / 路径
  - `DITING_SKILL_TELEMETRY=0` 可完全关闭
- `diting config` 命令（此前 SKILL.md / README 写了但实际不存在）：输出 Key 脱敏状态、base URL、渠道、visitor_id、取 Key / 升级链接
- `diting --version` 支持（此前 README 写了但实际报 Unknown command）
- `transcribe` 结果新增 `portal_url`（带归因），作为「命令行 → 网页端」二次转化入口

### 已修复

- README 与安装命令全部指向不存在的仓库 `DiTingAI/diting-ai-skills`（404），
  一键安装 `curl .../install.sh | bash` 实为死链；真实仓库为 **DiTingAI/diting-ai-skills**
- `install.sh` 改为从 GitHub 源码包安装，不再依赖 `cdn.diting.cc` 上不存在的 `1.0.3.zip`（403）；
  同时不再强依赖 137MB 预编译二进制（脚本零第三方依赖，Node 18+ 即可）
- 文档中去掉「30 秒转写」「Convert videos to text in seconds」等耗时承诺（实际耗时取决于视频时长、网络与队列）
- 文档中 `upload` / `folder` 命令与「上传本地音频/视频」能力描述已删除（这两项在当前版本不存在）
- README 版本徽章、当前版本号、发布日期统一更新；删除 README 中重复的中文段落

### 勘误（对 1.0.3 的判断修正）

1.0.3 的变更说明写「删除服务端不存在的听悟（Tingwu）转写链路」，这个判断**是错的**：

- `POST /api/v1/tingwu/tasks`、`/api/v1/tingwu/tasks/submit-and-wait` 等路由自 **2026-02-05** 起就存在
  （`diting-api` router.go），线上探测返回 401 而非 404，且 `config_prod.yaml` 已配置
  `tingwu_endpoint` / `tingwu_app_key`。
- 因此 v1.0.3 **不是修正，而是一次能力回退**：删掉了 1.0.2 已有的音频 URL 转写入口。

本次 1.0.4 **不做恢复**，原因是：
- 听悟链路属于「音频 URL 转写」，与产品主链路（B 站视频转写）不同，且当时删它是因为
  「MVP 只保留确定可用的通道」，这个取舍本身可以接受；
- 更合适的本地文件 / 音频入口是开放 API 的 `POST /v1/transcriptions/upload`（200MB 上限，
  线上已可用），将在 1.1.0 接入，而不是回退到旧脚本。

结论：**文案按「当前不支持本地上传」如实描述，等功能接完再写。随时可查的接口清单以
`https://diting.cc/api-doc.html` 与 `diting-api/router/router.go` 为准，不要凭记忆判断接口存不存在。**

## [1.0.3] - 2026-07-18

### 已移除

**Code Review 清理：删除服务端不存在的听悟（Tingwu）音频转写链路，确保发布后无 BUG**

- ❌ 删除 `scripts/upload.js`（OSS 上传 + 听悟提交脚本），因服务端无对应听悟接口
- ❌ 移除 `POST /api/v1/tingwu/tasks`
- ❌ 移除 `POST /api/v1/tingwu/tasks/submit-and-wait`
- ❌ 移除 `GET /api/v1/tingwu/tasks/status`
- ❌ 移除 `GET /api/v1/tingwu/transcription`
- 同步清理 `scripts/shared.js` 中仅服务于上传功能的死代码（`ensureFileExists` / `getMimeType` / `randomId` / `buildOssKey` / `uploadToOss` / `normalizeStyle` 及 OSS 相关导入）

### 保留的有效接口
- `POST /api/v1/videos/bilibili/check`
- `POST /api/v1/videos/bilibili/process`
- `GET /api/v1/videos/{task_id}/status`
- `GET /api/v1/videos/{task_id}`
- `POST /api/v1/videos/summary`
- `POST /api/v1/videos/{video_id}/retry`
- `GET /api/v1/videos`
- `DELETE /api/v1/videos/{task_id}`
- `GET /v1/assets/{asset_id}`
- `POST /api/v1/search`
- `GET /api/v1/apikeys`
- `POST /api/v1/apikeys`
- `DELETE /api/v1/apikeys/{keyId}`

## [1.0.2] - 2026-07-06

### 已修复 - API接口对齐

**上线前 Code Review，移除不存在的API接口，确保发布后无BUG**

#### update_record.js
- ❌ 移除 `POST /api/record/update`（不存在）
- ❌ 移除 `POST /api/record/retry`（不存在）→ ✅ 改用 `POST /api/v1/videos/{id}/retry`
- ❌ 移除 `POST /api/record/delete`（不存在）→ ✅ 改用 `DELETE /api/v1/videos/{task_id}`
- ❌ 移除 `PUT /api/v1/videos/{id}/tags`（不存在）
- ❌ 移除 `PUT /api/v1/videos/{id}/folder`（不存在）

#### asset_read.js
- ❌ 移除 `GET /api/v1/videos/{id}/transcript`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `originalTranscript` 字段
- ❌ 移除 `GET /api/v1/videos/{id}/summary`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `brief_summary` / `detailed_summary` 字段
- ❌ 移除 `GET /api/v1/videos/{id}/outline`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `aiOutline` 字段
- ❌ 移除 `GET /api/v1/videos/{id}/mindmap`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `mindmap` 字段
- ❌ 移除 `GET /api/v1/videos/{id}/qa`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `qaPairs` 字段
- ❌ 移除 `GET /api/v1/videos/{id}/polish`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `polishedTranscript` 字段
- ❌ 移除 `GET /api/v1/videos/{id}/chapters`（不存在）→ ✅ 改用 `GET /api/v1/videos/{task_id}` 的 `aiOutline` 字段

#### transcribe.js
- ❌ 移除 `POST /api/record/create`（不存在）
- ❌ 移除 `POST /api/v1/videos/outline`（不存在）→ 数据通过 `GET /api/v1/videos/{task_id}` 获取
- ❌ 移除 `POST /api/v1/videos/qa`（不存在）→ 数据通过 `GET /api/v1/videos/{task_id}` 获取
- ❌ 移除 `POST /api/v1/videos/mindmap`（不存在）→ 数据通过 `GET /api/v1/videos/{task_id}` 获取
- ❌ 移除 `POST /api/v1/videos/mindmap/regenerate`（不存在）
- ❌ 移除 `POST /api/v1/videos/polish`（不存在）→ 数据通过 `GET /api/v1/videos/{task_id}` 获取

#### search.js
- ✅ 修正搜索参数 `query` → `question`（符合API文档规范）

### 保留的有效接口
- `POST /api/v1/videos/bilibili/check`
- `POST /api/v1/videos/bilibili/process`
- `GET /api/v1/videos/{task_id}/status`
- `GET /api/v1/videos/{task_id}`
- `POST /api/v1/videos/summary`
- `POST /api/v1/videos/{video_id}/retry`
- `GET /api/v1/videos`
- `DELETE /api/v1/videos/{task_id}`
- `GET /v1/assets/{asset_id}`
- `POST /api/v1/search`
- `GET /api/v1/apikeys`
- `POST /api/v1/apikeys`
- `DELETE /api/v1/apikeys/{keyId}`

## [1.0.1] - 2026-07-05

### 已修复
- 修复 `package.json` 和 `package-lock.json` 版本号不一致问题
- 改进错误处理文档和测试覆盖

### 新增
- 添加基础单元测试套件
- 创建贡献者指南 (`CONTRIBUTING.md`)
- 添加错误处理指南 (`ERROR_HANDLING.md`)
- 配置 GitHub Actions CI/CD 流水线
- 添加测试运行脚本

### 变更
- 更新 `package.json` 添加测试脚本
- 优化构建脚本错误处理
- 改进 CLI 帮助文档

## [1.0.0] - 2026-07-03

### 新增功能
- 初始版本发布
- 支持 Bilibili 视频转写
- 支持音频文件上传和转写（⚠️ v1.0.3 已移除）
- 支持知识库搜索
- 支持资产读取和更新
- 多平台二进制构建支持
- 完整的 CLI 接口

### 核心功能
- `upload`: 上传本地音频/视频文件（⚠️ v1.0.3 已移除）
- `transcribe`: 提交转写任务和轮询状态
- `asset-read`: 读取资产详情、原文和 AI 摘要
- `search`: 搜索知识库
- `update`: 更新记录信息

### 技术特性
- Node.js CLI 工具
- 支持 macOS、Linux、Windows
- 预编译二进制分发
- OpenClaw Skill 集成
- 完善的错误处理和重试机制