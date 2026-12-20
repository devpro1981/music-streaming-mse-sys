import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { check, newSession, parse } from './handover.mjs';
import { brokenLinks } from './lib.mjs';

let root;
const text = (path) => readFileSync(join(root, path), 'utf8');
const sessions = (path) => parse(text(path)).sessions.map((s) => s.id);

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'handover-'));
  for (const name of ['ingest', 'catalog']) mkdirSync(join(root, 'services', name), { recursive: true });
  writeFileSync(join(root, 'guide.md'), '# Guide\n');
  writeFileSync(join(root, 'wsp-handover.md'), '# Workspace\n\n## Sessions\n');
  for (const name of ['ingest', 'catalog']) writeFileSync(join(root, 'services', name, `${name}-handover.md`), '# P\n\n## Sessions\n');
});
afterEach(() => rmSync(root, { recursive: true }));

test('a session appears in the workspace and the chosen project, linked both ways', () => {
  newSession(root, 'First', { projects: ['ingest'], items: ['ST-001'] });
  assert.deepEqual(sessions('wsp-handover.md'), ['S0001']);
  assert.deepEqual(sessions('services/ingest/ingest-handover.md'), ['S0001']);
  assert.deepEqual(sessions('services/catalog/catalog-handover.md'), []);
  assert.match(text('wsp-handover.md'), /\[ingest\]\(services\/ingest\/ingest-handover\.md#s0001\)/);
  assert.match(text('services/ingest/ingest-handover.md'), /\[S0001\]\(\.\.\/\.\.\/wsp-handover\.md#s0001\)/);
});

test('the sixth session archives the first, and links follow it at different speeds per project', () => {
  newSession(root, 'One', { projects: ['ingest', 'catalog'] });
  const wsp = text('wsp-handover.md').replace('- **Next:** _TODO_', '- **Next:** [guide](guide.md)');
  writeFileSync(join(root, 'wsp-handover.md'), wsp);
  for (const n of [2, 3, 4, 5]) newSession(root, `Run ${n}`, { projects: ['ingest'] });
  assert.deepEqual(brokenLinks(root), []);
  newSession(root, 'Six', { projects: ['ingest'] });

  assert.deepEqual(sessions('wsp-handover.md'), ['S0006', 'S0005', 'S0004', 'S0003', 'S0002']);
  assert.deepEqual(sessions('services/ingest/ingest-handover.md').length, 5);
  assert.deepEqual(sessions('services/catalog/catalog-handover.md'), ['S0001']);
  assert.match(text('handover-archive/S0001.md'), /\]\(\.\.\/guide\.md\)/);
  assert.match(text('handover-archive/S0001.md'), /\[ingest\]\(\.\.\/services\/ingest\/handover-archive\/S0001\.md#s0001\)/);
  assert.match(text('services/catalog/catalog-handover.md'), /\]\(\.\.\/\.\.\/handover-archive\/S0001\.md#s0001\)/);
  assert.match(text('handover-archive/README.md'), /\| \[S0001\]\(S0001\.md\) \|/);
  assert.deepEqual(brokenLinks(root), []);

  for (let n = 7; n <= 13; n++) newSession(root, `Run ${n}`, { projects: n % 2 ? ['catalog'] : [] });
  assert.deepEqual(brokenLinks(root), []);
  assert.equal(readdirSync(join(root, 'handover-archive')).length, 9);
  assert.equal(sessions('wsp-handover.md')[0], 'S0013');
});

test('an unknown project changes nothing', () => {
  assert.throws(() => newSession(root, 'Bad', { projects: ['nope'] }), /unknown project/);
  assert.deepEqual(sessions('wsp-handover.md'), []);
  assert.ok(!existsSync(join(root, 'handover-archive')));
});

test('check reports unfinished text, and files with Windows line endings still work', () => {
  writeFileSync(join(root, 'wsp-handover.md'), '# Workspace\r\n\r\n## Sessions\r\n');
  newSession(root, 'First');
  assert.ok(check(root).some((p) => p.includes('_TODO_')));
  writeFileSync(join(root, 'wsp-handover.md'), text('wsp-handover.md').replaceAll('_TODO_', 'x').replaceAll('\n', '\r\n'));
  assert.deepEqual(check(root), []);
});
