#!/usr/bin/env node
/**
 * Kimari CLI — Agent Launcher for Kimari Local AI.
 *
 * Installed via: npm install -g @kimari-ai/cli
 *
 * Usage:
 *   kimari --help
 *   kimari doctor
 *   kimari server start
 *   kimari chat
 */

import { spawn } from 'node:child_process';
import { homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const KIMARI_HOME = process.env.KIMARI_HOME || join(homedir(), '.kimari');
const KIMARI_PYTHON = process.env.KIMARI_PYTHON || 'python3';

function findKimariPython() {
  const candidates = [
    join(KIMARI_HOME, 'kimari-local-ai', 'cli', 'kimari_cli.py'),
    join(homedir(), '.local', 'bin', 'kimari'),
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return 'kimari';
}

async function main() {
  const args = process.argv.slice(2);

  if (args[0] === '--version' || args[0] === '-v') {
    const pkg = await import('../package.json', { with: { type: 'json' } });
    console.log(pkg.default.version);
    return;
  }

  const script = findKimariPython();

  if (script === 'kimari') {
    const child = spawn('kimari', args, { stdio: 'inherit', shell: true });
    child.on('exit', (code) => process.exit(code || 0));
    child.on('error', () => {
      console.error('[kimari] Python CLI not found. Install: git clone https://github.com/smouj/kimari-local-ai.git ~/.kimari/kimari-local-ai && cd ~/.kimari/kimari-local-ai && pip install -e .');
      process.exit(1);
    });
    return;
  }

  const child = spawn(KIMARI_PYTHON, [script, ...args], {
    stdio: 'inherit',
    cwd: dirname(script),
    shell: true,
  });

  child.on('exit', (code) => process.exit(code || 0));
  child.on('error', (err) => {
    console.error(`[kimari] Failed: ${err.message}`);
    process.exit(1);
  });
}

main();
