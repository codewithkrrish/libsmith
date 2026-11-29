#!/usr/bin/env node
/**
 * Rename this template into your own library.
 *
 *   node scripts/setup.mjs my-awesome-lib --author "Your Name" --repo https://github.com/you/my-awesome-lib
 *
 * It rewrites package.json (name, description, author, repo links), the
 * README title, the TypeDoc project name and the LICENSE, then removes the
 * `setup` script — and itself, unless you pass --keep. Run it once, right
 * after cloning. It never touches src/ or test/.
 */
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const VALID_NAME = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/;

function fail(message) {
  console.error(`setup: ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { flags: new Set() };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      if (['keep', 'help'].includes(key)) {
        args.flags.add(key);
      } else if (i + 1 < argv.length) {
        args[key] = argv[i + 1];
        i += 1;
      } else {
        fail(`missing value for --${key}`);
      }
    } else if (!args.name) {
      args.name = arg;
    } else {
      fail(`unexpected argument: ${arg}`);
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));

if (args.flags.has('help') || !args.name) {
  console.log(
    [
      'Usage: node scripts/setup.mjs <package-name> [options]',
      '',
      'Options:',
      '  --description "..."   one-line description for package.json',
      '  --author "Name"       author name (or "Name <email>")',
      '  --repo <url>          git repository URL (updates package.json + README links)',
      '  --keep                keep this script and the setup command after renaming',
      '',
      'Example:',
      '  node scripts/setup.mjs my-awesome-lib --author "Krrish" --repo https://github.com/codewithkrrish/my-awesome-lib',
    ].join('\n'),
  );
  process.exit(args.name ? 0 : 1);
}

if (!VALID_NAME.test(args.name)) {
  fail(
    `"${args.name}" is not a valid npm package name (lowercase letters, digits, hyphens, dots; optional @scope/ prefix)`,
  );
}

const pkgPath = join(root, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const oldName = pkg.name;

pkg.name = args.name;
if (args.description) pkg.description = args.description;
if (args.author) pkg.author = args.author;
if (args.repo) {
  pkg.repository = { type: 'git', url: args.repo };
  pkg.bugs = { url: `${args.repo.replace(/\.git$/, '')}/issues` };
  pkg.homepage = `${args.repo.replace(/\.git$/, '')}#readme`;
}
if (!args.flags.has('keep')) {
  delete pkg.scripts.setup;
}
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

// README: retitle and repoint the repo links, nothing else.
const readmePath = join(root, 'README.md');
let readme = readFileSync(readmePath, 'utf8');
readme = readme.replace(`# ${oldName}`, `# ${args.name}`);
if (args.repo) {
  const slug = args.repo.replace(/^https:\/\/github\.com\//, '').replace(/\.git$/, '');
  readme = readme.replaceAll(`codewithkrrish/${oldName}`, slug);
}
// The example import and the project-structure tree root carry the name too.
readme = readme.replaceAll(`from '${oldName}'`, `from '${args.name}'`);
readme = readme.replace(`${oldName}/\n`, `${args.name}/\n`);
writeFileSync(readmePath, readme);

// TypeDoc project name follows the package name.
const typedocPath = join(root, 'typedoc.json');
const typedoc = JSON.parse(readFileSync(typedocPath, 'utf8'));
typedoc.name = args.name;
writeFileSync(typedocPath, `${JSON.stringify(typedoc, null, 2)}\n`);

// LICENSE author line, if an author was given.
if (args.author) {
  const licensePath = join(root, 'LICENSE');
  const license = readFileSync(licensePath, 'utf8');
  writeFileSync(
    licensePath,
    license.replace('Copyright (c) 2026 Krrish', `Copyright (c) 2026 ${args.author}`),
  );
}

if (!args.flags.has('keep')) {
  rmSync(join(root, 'scripts', 'setup.mjs'));
  console.log(
    `Renamed ${oldName} -> ${args.name}. Setup script removed itself — this is your library now.`,
  );
} else {
  console.log(`Renamed ${oldName} -> ${args.name}. Setup script kept (--keep).`);
}
console.log('Next: npm install && npm test && npm run build');
