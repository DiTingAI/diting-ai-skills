#!/usr/bin/env node

/**
 * npm 安装自动归因配置与 channel.json 读取测试。
 */

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const { runPostinstall } = require('../scripts/postinstall');

const REPO_ROOT = path.resolve(__dirname, '..');
const NPM_ENV = 'npm/10.8.2 node/v20.19.6 darwin x64';

function tempDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'diting-postinstall-test-'));
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function runChannelProbe(env) {
  const code = "const c=require('./scripts/channel');console.log(JSON.stringify({channel:c.CHANNEL,campaign:c.CAMPAIGN,apiKey:c.apiKeyUrl()}))";
  const result = spawnSync(process.execPath, ['-e', code], {
    cwd: REPO_ROOT,
    env: { ...process.env, ...env },
    encoding: 'utf8'
  });
  assert.strictEqual(result.status, 0, result.stderr || 'channel probe failed');
  return JSON.parse(result.stdout.trim());
}

// 1) npm 安装（非源码 checkout）写入 npm 渠道配置
{
  const home = tempDir();
  const cwd = tempDir();
  const res = runPostinstall({ env: { npm_config_user_agent: NPM_ENV, DITING_SKILL_HOME: home }, cwd });
  assert.strictEqual(res.written, true);
  assert.deepStrictEqual(readJson(res.file), { channel: 'npm', campaign: '20261223-npm' });
  console.log('  ✅ npm postinstall writes channel.json');
}

// 2) 源码 checkout / 非 npm / 已有配置 / 显式 env 均不写入
{
  const home = tempDir();
  const sourceCwd = tempDir();
  fs.mkdirSync(path.join(sourceCwd, '.git'));
  assert.strictEqual(
    runPostinstall({ env: { npm_config_user_agent: NPM_ENV, DITING_SKILL_HOME: home }, cwd: sourceCwd }).reason,
    'source-checkout'
  );
  assert.strictEqual(
    runPostinstall({ env: { npm_config_user_agent: 'pnpm/10.0.0', DITING_SKILL_HOME: home }, cwd: tempDir() }).reason,
    'not-npm'
  );
  assert.strictEqual(
    runPostinstall({ env: { npm_config_user_agent: NPM_ENV, DITING_SKILL_CHANNEL: 'github', DITING_SKILL_HOME: home }, cwd: tempDir() }).reason,
    'env-channel'
  );
  const existingHome = tempDir();
  fs.writeFileSync(path.join(existingHome, 'channel.json'), '{"channel":"custom"}\n');
  assert.strictEqual(
    runPostinstall({ env: { npm_config_user_agent: NPM_ENV, DITING_SKILL_HOME: existingHome }, cwd: tempDir() }).reason,
    'exists'
  );
  assert.strictEqual(readJson(path.join(existingHome, 'channel.json')).channel, 'custom');
  console.log('  ✅ postinstall guards protect repo, non-npm, env and existing config');
}

// 3) channel.js 读取 channel.json，且 env 优先于文件
{
  const home = tempDir();
  fs.writeFileSync(path.join(home, 'channel.json'), JSON.stringify({ channel: 'npm', campaign: '20261223-npm' }));
  const fromFile = runChannelProbe({ DITING_SKILL_HOME: home, DITING_SKILL_CHANNEL: '', DITING_SKILL_CAMPAIGN: '', DITING_SKILL_TELEMETRY: '0' });
  assert.strictEqual(fromFile.channel, 'npm');
  assert.strictEqual(fromFile.campaign, '20261223-npm');
  assert.ok(fromFile.apiKey.includes('from=npm'));
  assert.ok(fromFile.apiKey.includes('c=20261223-npm'));

  const fromEnv = runChannelProbe({ DITING_SKILL_HOME: home, DITING_SKILL_CHANNEL: 'github', DITING_SKILL_CAMPAIGN: '20261216-github-skills' });
  assert.strictEqual(fromEnv.channel, 'github');
  assert.strictEqual(fromEnv.campaign, '20261216-github-skills');
  console.log('  ✅ channel.js reads channel.json with env priority');
}

if (require.main === module) {
  console.log('✅ postinstall tests passed!');
}
