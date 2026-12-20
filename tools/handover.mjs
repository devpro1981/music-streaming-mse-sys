// Session handovers: one for the workspace, one per project, the last 5 sessions in each.
//   node tools/handover.mjs new "Title" [--projects ingest,infra] [--items ST-001,DF-001]
//   node tools/handover.mjs rotate
//   node tools/handover.mjs check
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { brokenLinks, linkTo, mapLinks, posix, read, resolveLink, runCli, walk } from './lib.mjs';

export const KEEP = 5;
const HEADING = '## Sessions';
const ARCHIVE = 'handover-archive';
const SESSION = /<a id="s(\d{4})"><\/a>\n### S\1 · (\d{4}-\d{2}-\d{2}) · (.+)\n/;
const PLACEHOLDER = '_TODO_';

const byWorkspaceFirst = (a, b) => (b.key === 'wsp') - (a.key === 'wsp') || a.key.localeCompare(b.key);

export function handovers(root) {
  return walk(root, (path) => path.endsWith('-handover.md'))
    .map((file) => ({ key: basename(file).replace('-handover.md', ''), file, archive: join(dirname(file), ARCHIVE) }))
    .sort(byWorkspaceFirst);
}

/** Splits a handover into the text before the sessions and the sessions, newest first. */
export function parse(text, file = 'handover') {
  const at = text.indexOf(`\n${HEADING}\n`);
  if (at < 0) throw new Error(`${file}: no "${HEADING}" heading`);
  const bodyStart = at + HEADING.length + 2;
  const [intro, ...blocks] = text.slice(bodyStart).split(/(?=<a id="s\d{4}"><\/a>\n)/);
  const sessions = blocks.map((block) => {
    const match = block.match(SESSION);
    if (!match) throw new Error(`${file}: session heading must be "### S0001 · YYYY-MM-DD · Title"`);
    return { id: `S${match[1]}`, date: match[2], title: match[3], text: block.trimEnd() };
  });
  return { head: text.slice(0, bodyStart) + intro.trimEnd(), sessions };
}

const render = ({ head, sessions }) => [head, ...sessions.map((s) => s.text)].join('\n\n') + '\n';

function archivedIds(handover) {
  if (!existsSync(handover.archive)) return [];
  return walk(handover.archive, (p) => /S\d{4}\.md$/.test(p)).map((p) => basename(p, '.md')).sort().reverse();
}

function writeArchiveIndex(handover) {
  const rows = archivedIds(handover).map((id) => {
    const [, , date, title] = read(join(handover.archive, `${id}.md`)).match(SESSION);
    return `| [${id}](${id}.md) | ${date} | ${title.replaceAll('|', '\\|')} |`;
  });
  const index = join(handover.archive, 'README.md');
  const lines = [
    `# ${handover.key} handover archive`,
    '',
    `Sessions older than the last ${KEEP}. Current: [${basename(handover.file)}](${linkTo(index, handover.file)}).`,
    '',
    ...(rows.length ? ['| Session | Date | Title |', '|---|---|---|', ...rows] : ['Nothing archived yet.']),
  ];
  mkdirSync(handover.archive, { recursive: true });
  writeFileSync(index, lines.join('\n') + '\n');
}

/** Moves sessions beyond the last 5 into the archive and repoints every link to them. */
export function rotate(root) {
  const all = handovers(root);
  const moved = new Map();
  for (const handover of all) {
    const doc = parse(read(handover.file), handover.file);
    const old = doc.sessions.slice(KEEP);
    for (const session of old) {
      const target = join(handover.archive, `${session.id}.md`);
      if (existsSync(target)) throw new Error(`${target} already exists`);
      mkdirSync(handover.archive, { recursive: true });
      const text = mapLinks(session.text, (href) => {
        const { path, anchor } = resolveLink(handover.file, href);
        return linkTo(target, path, anchor);
      });
      const nav = `[Current handover](${linkTo(target, handover.file)}) · [Archive](README.md)`;
      writeFileSync(target, `# ${handover.key} · ${session.id}\n\n${nav}\n\n${text}\n`);
      moved.set(`${handover.file}#${session.id.toLowerCase()}`, target);
    }
    if (old.length) writeFileSync(handover.file, render({ ...doc, sessions: doc.sessions.slice(0, KEEP) }));
    if (old.length || !existsSync(join(handover.archive, 'README.md'))) writeArchiveIndex(handover);
  }
  if (moved.size) {
    for (const file of walk(root, (path) => path.endsWith('.md'))) {
      const before = read(file);
      const after = mapLinks(before, (href) => {
        const { path, anchor } = resolveLink(file, href);
        const target = moved.get(`${path}#${anchor}`);
        return target ? linkTo(file, target, anchor) : href;
      });
      if (after !== before) writeFileSync(file, after);
    }
  }
  return [...moved.values()].map((path) => posix(relative(root, path)));
}

export function newSession(root, title, { projects = [], items = [], date = today() } = {}) {
  if (!title?.trim() || title.includes('\n')) throw new Error('give a one-line session title');
  const all = handovers(root);
  const workspace = all.find((h) => h.key === 'wsp');
  if (!workspace) throw new Error('wsp-handover.md not found');
  const chosen = [...new Set(projects)].map((key) => {
    const found = all.find((h) => h.key === key && key !== 'wsp');
    if (!found) throw new Error(`unknown project "${key}"; use ${all.slice(1).map((h) => h.key).join(', ')}`);
    return found;
  });
  const last = all.flatMap((h) => [...parse(read(h.file), h.file).sessions.map((s) => s.id), ...archivedIds(h)])
    .reduce((max, id) => Math.max(max, Number(id.slice(1))), 0);
  const id = `S${String(last + 1).padStart(4, '0')}`;
  const anchor = id.toLowerCase();
  const itemText = items.length ? items.join(', ') : PLACEHOLDER;

  const add = (handover, lines) => {
    const doc = parse(read(handover.file), handover.file);
    const text = [`<a id="${anchor}"></a>`, `### ${id} · ${date} · ${title.trim()}`, '', ...lines].join('\n');
    writeFileSync(handover.file, render({ ...doc, sessions: [{ text }, ...doc.sessions] }));
  };
  const links = chosen.map((h) => `[${h.key}](${linkTo(workspace.file, h.file, anchor)})`);
  add(workspace, [
    `- **Work items:** ${itemText}`,
    `- **Projects:** ${links.join(', ') || 'workspace only'}`,
    `- **Outcome:** ${PLACEHOLDER}`,
    `- **Verified:** ${PLACEHOLDER}`,
    `- **Next:** ${PLACEHOLDER}`,
  ]);
  for (const handover of chosen) {
    add(handover, [
      `- **Workspace session:** [${id}](${linkTo(handover.file, workspace.file, anchor)})`,
      `- **Work items:** ${itemText}`,
      `- **Done:** ${PLACEHOLDER}`,
      `- **Decisions and surprises:** ${PLACEHOLDER}`,
      `- **Verified:** ${PLACEHOLDER}`,
      `- **Next:** ${PLACEHOLDER}`,
    ]);
  }
  return { id, files: [workspace, ...chosen].map((h) => posix(relative(root, h.file))), archived: rotate(root) };
}

export function check(root) {
  const problems = [];
  const all = handovers(root);
  if (!all.some((h) => h.key === 'wsp')) problems.push('wsp-handover.md not found');
  for (const handover of all) {
    const name = posix(relative(root, handover.file));
    const text = read(handover.file);
    let doc;
    try {
      doc = parse(text, name);
    } catch (error) {
      problems.push(error.message);
      continue;
    }
    const ids = doc.sessions.map((s) => s.id);
    if (ids.length > KEEP) problems.push(`${name}: ${ids.length} sessions, run "node tools/handover.mjs rotate"`);
    if (new Set(ids).size !== ids.length || ids.join() !== [...ids].sort().reverse().join()) {
      problems.push(`${name}: sessions must be unique and newest first`);
    }
    if (text.includes(PLACEHOLDER)) problems.push(`${name}: ${PLACEHOLDER} left in place`);
    for (const id of archivedIds(handover)) {
      if (ids.includes(id)) problems.push(`${name}: ${id} is both current and archived`);
    }
  }
  return problems;
}

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function main([command, ...args]) {
  const root = process.cwd();
  const option = (name) => {
    const at = args.indexOf(`--${name}`);
    return at < 0 ? [] : (args[at + 1] ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  };
  if (command === 'new') {
    const result = newSession(root, args[0], { projects: option('projects'), items: option('items') });
    console.log(`${result.id}: fill in ${result.files.join(', ')}`);
    if (result.archived.length) console.log(`archived: ${result.archived.join(', ')}`);
  } else if (command === 'rotate') {
    console.log(rotate(root).join('\n') || 'nothing to archive');
  } else if (command === 'check') {
    const problems = [...check(root), ...brokenLinks(root)];
    console.log(problems.join('\n') || 'handovers ok');
    return problems.length ? 1 : 0;
  } else {
    throw new Error('use: new "Title" [--projects a,b] [--items ST-001] | rotate | check');
  }
}

runCli(import.meta, main);
