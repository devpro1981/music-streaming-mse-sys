// Every workspace check in one command. CI runs this too.
import { check as checkBacklog } from './backlog.mjs';
import { check as checkHandovers } from './handover.mjs';
import { brokenLinks, runCli } from './lib.mjs';

runCli(import.meta, () => {
  const root = process.cwd();
  const problems = [...checkHandovers(root), ...checkBacklog(root), ...brokenLinks(root)];
  console.log(problems.join('\n') || 'workspace ok');
  return problems.length ? 1 : 0;
});
