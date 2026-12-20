import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { check, create, renderBoard, wsjf } from './backlog.mjs';

const HOME = 'docs/project-management';
let root;
const saveBoard = () => writeFileSync(join(root, HOME, 'BOARD.md'), renderBoard(root));

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'backlog-'));
  for (const dir of ['epics', 'features', 'stories', 'defects']) mkdirSync(join(root, HOME, dir), { recursive: true });
  cpSync(join(import.meta.dirname, '..', HOME, 'templates'), join(root, HOME, 'templates'), { recursive: true });
});
afterEach(() => rmSync(root, { recursive: true }));

test('new items are numbered, linked to a parent and shown on the board', () => {
  create(root, 'epic', 'An epic');
  create(root, 'feature', 'A feature', { parent: 'EP-001' });
  create(root, 'story', 'First story', { parent: 'FT-001', project: 'ingest' });
  const second = create(root, 'story', 'Costs $& | more', { parent: 'FT-001', project: 'web' });
  create(root, 'defect', 'A defect', { project: 'ingest' });
  assert.equal(second, `${HOME}/stories/ST-002-costs-more.md`);
  assert.match(readFileSync(join(root, second), 'utf8'), /^title: Costs \$& \| more$/m);
  assert.ok(check(root).some((p) => p.includes('out of date')));
  saveBoard();
  assert.deepEqual(check(root), []);
});

test('a missing parent is refused', () => {
  assert.throws(() => create(root, 'story', 'Orphan', { parent: 'FT-009', project: 'web' }), /--parent/);
});

test('an item cannot be done with unticked criteria', () => {
  const file = join(root, create(root, 'epic', 'An epic'));
  writeFileSync(file, readFileSync(file, 'utf8').replace('status: backlog', 'status: done'));
  saveBoard();
  assert.ok(check(root).some((p) => p.includes('unticked')));
});

test('WSJF divides the cost of delay by the size', () => {
  assert.equal(wsjf({ value: '8', urgency: '5', enablement: '3', size: '8' }), 2);
});
