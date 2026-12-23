---
layout: default
title: Integrations — Cursor, Claude Code, Codex | Diting AI Skills
description: Video-to-knowledge workflows for Cursor, Claude Code, and Codex with Diting AI Skills — transcribe Bilibili videos and collections, read summaries, and search your private knowledge base.
permalink: /guides/integrations
---

# Integrations: Cursor, Claude Code, and Codex

**Video-to-knowledge, not just transcription.**

Diting AI Skills is the official Agent Skill / CLI from DiTing AI. It turns Bilibili videos, multi-part collections, short-video share links, and local audio/video files into timestamped transcripts and AI summaries, and keeps them in a private, searchable knowledge base.

Transcription is the entry point — the goal is knowledge you can understand faster, remember, and use again from the agent you already work in.

## Before you start

1. Get an API key at [diting.cc/skills](https://diting.cc/skills?from=github&c=20261216-github-skills&client=skill) — WeChat scan to sign in (scanning creates an account if you do not have one). The free tier includes 30 minutes per month; videos under 5 minutes do not consume quota.
2. Install the CLI (Node.js 18+):

```bash
npm install -g diting-skills
diting --version
```

Or use the install script with a channel identifier:

```bash
# Cursor
DITING_SKILL_CHANNEL=cursor DITING_SKILL_CAMPAIGN=20261216-cursor \
  curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash

# Claude Code
DITING_SKILL_CHANNEL=claude-code DITING_SKILL_CAMPAIGN=20261216-claude-code \
  curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash

# Codex / GitHub install
DITING_SKILL_CHANNEL=github DITING_SKILL_CAMPAIGN=20261216-github \
  curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
```

3. Configure and verify:

```bash
export DITING_API_KEY=your_key
diting config
```

> Keep the same channel variables in your shell profile if you install with the script (`export DITING_SKILL_CHANNEL=cursor`, etc.). They only identify where the install came from; they do not change CLI behavior.

## Commands your agent needs

| Task | Command |
|---|---|
| Transcribe a Bilibili video | `diting transcribe --url "https://www.bilibili.com/video/BV..."` |
| Transcribe a multi-part collection | `diting transcribe --url "https://www.bilibili.com/video/BV..." --batch-all` |
| Transcribe a local file (≤ 200 MB) | `diting transcribe --file "/path/to/file.mp4"` |
| Wait for a task to finish | `diting transcribe --task-id <task_id> --poll` |
| Read AI summary | `diting asset-read --task-id <task_id> --type summary` |
| Read transcript (all formats) | `diting asset-read --task-id <task_id> --type transcript` |
| Read transcript with timestamps | `diting asset-read --task-id <task_id> --type transcript --format timestamp` |
| Read outline / mindmap / Q&A / polished text | `diting asset-read --task-id <task_id> --type outline` (also `mindmap`, `qa`, `polish`) |
| Search your private knowledge base | `diting search --query "your question"` |
| List processed videos | `diting transcribe --list --page 1 --page_size 10` |

## Cursor

Cursor's agent can run terminal commands, so it only needs the CLI installed globally and a project rule that tells it when to use Diting.

### Install

```bash
npm install -g diting-skills
export DITING_API_KEY=your_key
```

Or install the skill with the Cursor channel:

```bash
DITING_SKILL_CHANNEL=cursor DITING_SKILL_CAMPAIGN=20261216-cursor \
  curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
```

### Add a project rule

Create `.cursor/rules/diting.mdc` in your project:

```markdown
---
description: Diting AI Skills — video-to-knowledge workflow
alwaysApply: false
---

When the user shares a Bilibili video or collection link, a short-video share link, or a local audio/video file for research, study, or notes:

1. Submit it with `diting transcribe --url "<url>"` (add `--batch-all` for a full collection; use `--file "<path>"` for local files up to 200 MB).
2. Use the returned `task_id` and wait with `diting transcribe --task-id <task_id> --poll`.
3. Read the outputs: `diting asset-read --task-id <task_id> --type summary`, `--type transcript` (add `--format timestamp` for timestamps), or `--type outline` / `mindmap` / `qa`.
4. Turn the result into the deliverable the user asked for — a Markdown note, a comparison, or action items — and keep the source URL and `task_id` in the note.
5. To reuse earlier material, call `diting search --query "<topic>"`.
6. Never print the full `DITING_API_KEY` or commit it. Do not promise exact processing times; duration depends on video length, network, and queue.
```

### Example prompt in Cursor

```text
Transcribe this Bilibili lecture, wait until it completes, summarize the core argument in five bullets with timestamps, and save it as notes/<slug>.md with the source URL and task_id.
```

## Claude Code

### Install as a native skill

```bash
npx skills add DiTingAI/diting-ai-skills --skill Diting --agent claude-code -y
```

> `npx skills` itself requires Node.js ≥ 22.20. The Diting CLI only needs Node.js 18+; if you use Node 18/20, install with `npm install -g diting-skills` or the `install.sh` command for `claude-code` above.

If you installed via `install.sh` or npm, you can also link the skill directory for native discovery:

```bash
mkdir -p ~/.claude/skills && ln -sfn ~/.diting-skills ~/.claude/skills/diting
```

### Add project instructions

Add this to your project's `CLAUDE.md`:

```markdown
## Video-to-knowledge with Diting AI Skills

When the user provides a Bilibili video or collection link, a short-video share link, or a local audio/video file:

- Submit with `diting transcribe --url "<url>"` (use `--batch-all` for a full collection, `--file "<path>"` for local files ≤ 200 MB).
- Wait with `diting transcribe --task-id <task_id> --poll`.
- Read results with `diting asset-read --task-id <task_id> --type summary` / `transcript` / `outline` / `mindmap` / `qa`.
- Search existing material with `diting search --query "<topic>"`.
- Write durable notes into the repository with the source URL and `task_id`. Never echo or commit `DITING_API_KEY`.
- Do not promise exact processing times; duration depends on video length, network, and queue.
```

### Example prompt in Claude Code

```text
Use Diting to process this Bilibili collection into transcripts and summaries, then search my knowledge base for related notes and write a study guide with timestamps.
```

## Codex

Codex reads `AGENTS.md` from the project root and can execute shell commands.

### Install and configure

```bash
npm install -g diting-skills
export DITING_API_KEY=your_key
diting config
```

If you prefer the install script, use the GitHub channel:

```bash
DITING_SKILL_CHANNEL=github DITING_SKILL_CAMPAIGN=20261216-github \
  curl -sSL https://raw.githubusercontent.com/DiTingAI/diting-ai-skills/main/install.sh | bash
```

### Add project instructions

Add this section to `AGENTS.md` at the repository root:

```markdown
## Video sources → knowledge (Diting AI Skills)

When asked to process a Bilibili video/collection, a short-video share link, or a local audio/video file:

1. Run `diting transcribe --url "<url>"` (or `--batch-all`, `--file "<path>"`) and capture each returned `task_id`.
2. Wait for completion with `diting transcribe --task-id <task_id> --poll`.
3. Read `diting asset-read --task-id <task_id> --type summary` and `--type transcript` (add `--format timestamp` for timestamped text).
4. Follow up with `diting search --query "<topic>"` to connect the new material to existing notes.
5. Save the outcome as a Markdown note under `docs/` or the user's requested path, including the source URL and `task_id`.
6. Never echo `DITING_API_KEY`. Do not claim specific processing times.
```

### Example prompt in Codex

```text
Use Diting to transcribe this collection (--batch-all), wait for each task, and write a research note in docs/research/ that summarizes the key ideas and links each claim to its source task.
```

## Common video-to-knowledge workflows

### 1. Single video → study note

```bash
diting transcribe --url "https://www.bilibili.com/video/BV1f6HheYExS"
# Copy the task_id from the response

diting transcribe --task-id <task_id> --poll
diting asset-read --task-id <task_id> --type summary
diting asset-read --task-id <task_id> --type transcript --format timestamp
```

### 2. Collection → searchable knowledge base

```bash
diting transcribe --url "https://www.bilibili.com/video/BV..." --batch-all
# Wait for each task_id
diting transcribe --task-id <task_id> --poll

# Later, retrieve related material
diting search --query "your topic"
```

### 3. Local recording → notes

```bash
diting transcribe --file "/path/to/meeting.mp4"
```

Local uploads through the CLI are limited to 200 MB per file. For larger files and other video platforms, use the web app at [diting.cc](https://diting.cc/?from=github&c=20261216-github-skills&client=skill).

### 4. Continue in the web app

The CLI covers submission, status, transcripts, summaries, and knowledge-base search. Structured review tools — collection knowledge extraction, self-tests, three-sentence notes, and flashcards — live in the web workspace: [diting.cc/home](https://diting.cc/home?from=github&c=20261216-github-skills&client=skill).

## Limits and guardrails

- **Supported inputs**: Bilibili public videos (BV / av / b23.tv short links, multi-part collections), mainstream short-video and image-text platform share links (URL or full share text), and local audio/video files up to 200 MB in the CLI (5 GB in the web app).
- **Not supported in CLI**: YouTube and other platforms, deleting or renaming videos, tags/folders, and regenerating outlines/mindmaps/Q&A. Those are available in the web app.
- **Quota**: 30 free minutes per month; videos under 5 minutes do not consume quota. Quota is deducted only after audio extraction completes — invalid links and unsupported platforms do not create a task or consume quota.
- **Processing time**: never promise a fixed number of seconds or minutes. Actual time depends on video length, network conditions, and the current queue; collection jobs are queued.
- **API key hygiene**: keep `DITING_API_KEY` in your shell environment or secret store. Do not paste or commit it in agent chats or repository files.
