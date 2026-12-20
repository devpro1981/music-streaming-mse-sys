import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';

const SKIPPED = new Set(['.git', '.gradle', '.kotlin', '.idea', 'build', 'node_modules', 'dist', 'local']);

export const posix = (path) => path.split(sep).join('/');

/** Reads text with LF endings, so a Windows checkout behaves like a macOS one. */
export const read = (path) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');

export function walk(dir, match = () => true) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIPPED.has(entry.name)) return [];
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return walk(path, match);
    return match(path) ? [path] : [];
  });
}

const CODE = /(```[\s\S]*?```|`[^`\n]*`)/;
const LINK = /(\]\()([^)\s]+)(\))/g;
const isLocal = (href) => !/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(href);

/** Rewrites every relative Markdown link outside code. */
export function mapLinks(text, change) {
  return text
    .split(CODE)
    .map((part, i) => (i % 2 ? part : part.replace(LINK, (all, open, href, close) =>
      isLocal(href) ? open + change(href) + close : all)))
    .join('');
}

export function resolveLink(fromFile, href) {
  const [path, anchor = ''] = href.split('#');
  return { path: resolve(dirname(fromFile), decodeURI(path)), anchor };
}

export function linkTo(fromFile, path, anchor = '') {
  return encodeURI(posix(relative(dirname(fromFile), path))) + (anchor ? `#${anchor}` : '');
}

/** Finds relative links to missing files, and to missing <a id> anchors in handovers. */
export function brokenLinks(root) {
  const problems = [];
  for (const file of walk(root, (path) => path.endsWith('.md'))) {
    mapLinks(read(file), (href) => {
      const { path, anchor } = resolveLink(file, href);
      const where = posix(relative(root, file));
      if (!existsSync(path)) problems.push(`${where}: broken link ${href}`);
      else if (/^s\d{4}$/.test(anchor) && statSync(path).isFile() && !read(path).includes(`<a id="${anchor}"></a>`)) {
        problems.push(`${where}: missing session anchor ${href}`);
      }
      return href;
    });
  }
  return problems;
}

/** Runs `main` only when the file is executed directly. */
export function runCli(meta, main) {
  if (!process.argv[1] || resolve(process.argv[1]) !== meta.filename) return;
  try {
    process.exitCode = main(process.argv.slice(2)) ?? 0;
  } catch (error) {
    console.error(`error: ${error.message}`);
    process.exitCode = 1;
  }
}
