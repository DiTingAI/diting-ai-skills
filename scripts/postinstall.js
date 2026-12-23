#!/usr/bin/env node
'use strict';

/**
 * npm 安装时写入本机默认渠道（仅当 npm_config_user_agent 为 npm，
 * 且用户没有显式设置 DITING_SKILL_CHANNEL，且当前目录不是源码 checkout）。
 *
 * 这样 npm 安装来源的 CLI 请求会带 from=npm&c=20261223-npm，
 * 不与 SkillHub / GitHub 安装流量混在一起。失败时静默，不影响安装。
 */

const fs = require('fs');
const os = require('os');
const path = require('path');

const CHANNEL = 'npm';
const CAMPAIGN = '20261223-npm';

function getInstallDir(env = process.env) {
  return env.DITING_SKILL_HOME || path.join(os.homedir(), '.diting-skills');
}

function runPostinstall({ env = process.env, cwd = path.join(__dirname, '..') } = {}) {
  if (env.DITING_SKILL_POSTINSTALL === '0') {
    return { written: false, reason: 'disabled' };
  }
  if (!/^npm\/\d/i.test(String(env.npm_config_user_agent || '').trim())) {
    return { written: false, reason: 'not-npm' };
  }
  if (env.DITING_SKILL_CHANNEL) {
    return { written: false, reason: 'env-channel' };
  }
  try {
    if (fs.existsSync(path.join(cwd, '.git'))) {
      return { written: false, reason: 'source-checkout' };
    }
  } catch {
    // 忽略检查失败，按已发布包处理
  }

  const dir = getInstallDir(env);
  const file = path.join(dir, 'channel.json');
  try {
    if (fs.existsSync(file)) {
      return { written: false, reason: 'exists' };
    }
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(
      file,
      JSON.stringify({ channel: CHANNEL, campaign: CAMPAIGN }, null, 2) + '\n',
      { mode: 0o600 }
    );
    return { written: true, file };
  } catch {
    return { written: false, reason: 'error' };
  }
}

if (require.main === module) {
  runPostinstall();
}

module.exports = { runPostinstall, CHANNEL, CAMPAIGN };
