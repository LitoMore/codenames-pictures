// Generate built-in packs and word lists from the codenames-*.json mappings.
import assert from 'node:assert/strict';
import {readFile, readdir, writeFile} from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const packs = new URL('packs/', root);
const files = (await readdir(packs)).filter(name => /^codenames-[a-z0-9-]+\.json$/.test(name)).sort();
assert(files.length, 'No preset mappings found.');
const blocks = [];
const outputs = new Map();

for (const file of files) {
  const slug = file.slice('codenames-'.length, -'.json'.length);
  assert.notEqual(slug, 'custom', 'The custom key is reserved for imported packs.');
  const {name, cards} = JSON.parse(await readFile(new URL(file, packs), 'utf8'));
  assert(typeof name === 'string' && name.trim(), 'Missing pack name in ' + file);
  assert(Array.isArray(cards) && cards.length >= 25, file + ' needs at least 25 cards.');

  const names = new Set();
  const aliases = new Set();
  const urls = new Set();
  for (const {name, legacyId, url} of cards) {
    assert(typeof name === 'string' && name.length > 0 && name.length <= 36 &&
      !/\p{Cc}/u.test(name) && name === name.normalize('NFC').trim().replace(/\s+/g, ' ').toUpperCase(), 'Invalid card name: ' + name);
    assert(!names.has(name) && !aliases.has(name), 'Duplicate card name in ' + file + ': ' + name);
    names.add(name);
    if (legacyId !== undefined) {
      assert.match(legacyId, /^[A-Z0-9_-]{1,36}$/);
      assert(!names.has(legacyId) && !aliases.has(legacyId), 'Duplicate legacy ID: ' + legacyId);
      aliases.add(legacyId);
    }
    assert(typeof url === 'string' && (/^https?:\/\//i.test(url) && URL.canParse(url) || /^data:image\//i.test(url)), 'Invalid image URL for ' + name);
    assert(!urls.has(url), 'Duplicate artwork in ' + file + ': ' + name);
    urls.add(url);
  }
  // Store a shared URL directory once in the standalone script.
  const first = cards[0].url;
  let base = first.startsWith('https://') ? first.slice(0, first.lastIndexOf('/') + 1) : '';
  while (base && !cards.every(card => card.url.startsWith(base))) {
    base = base.slice(0, base.lastIndexOf('/', base.length - 2) + 1);
    if (base === 'https://') base = '';
  }
  const rows = cards.map(({name, url, legacyId}) => {
    const row = [name, url.slice(base.length)];
    if (legacyId) row.push(legacyId);
    return '      ' + JSON.stringify(row) + ',';
  });
  blocks.push([
    `    add(${JSON.stringify(slug)}, ${JSON.stringify(name)}, ${JSON.stringify(base)}, [`,
    ...rows,
    '    ]);',
  ].join('\n'));
  outputs.set(new URL(file.replace(/\.json$/, '.txt'), packs), [...names].join('\n') + '\n');
  console.log(name + ' · ' + names.size + ' cards');
}

const scriptPath = new URL('codenames-pictures.user.js', root);
const script = await readFile(scriptPath, 'utf8');
const region = /(    \/\/ BEGIN generated presets\n)[\s\S]*?(    \/\/ END generated presets)/;
assert(region.test(script), 'Missing preset markers in the userscript.');
outputs.set(scriptPath, script.replace(region, (_, start, end) => start + blocks.join('\n') + '\n' + end));

for (const [path, content] of outputs) {
  if (process.argv.includes('--check')) {
    assert(content === await readFile(path, 'utf8'), 'Run node scripts/build-presets.mjs to update ' + path.pathname);
  } else {
    await writeFile(path, content);
  }
}
