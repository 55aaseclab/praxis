import { writeInstalledAppsFixture } from './helpers/app-manifest-fixture.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, lstat, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDataInventory, main } from '../scripts/data-inventory.mjs';

const stamp = '2026-11-18T00:00:00.000Z';
const app = (id, name = id) => ({ id, name, kind: 'app', source: `third_party/${id}` });

test('publisher covers split app stores without serializing configuration secrets or payloads', () => {
  const value = createDataInventory({
    registry: ['tingproof', 'lattice-slides', 'future'].map(id => app(id)),
    sourceRoot: '/example/source', now: stamp,
    business: { database: '/example/platform/auth.db', eventsDatabase: '/example/platform/events.db', privateToken: 'DO_NOT_INCLUDE_SECRET', apps: {
      slides: { dataDir: '/example/data/slides' },
    } },
    slidesSpaces: { spaces: { one: '/example/data/slides/one.json' } },
    storage: { appSources: [
      { id: 'tingproof', source: '/example/data/audio/tingproof.db', kind: 'sqlite' },
      { id: 'slides', source: '/example/native/decks', target: 'decks', kind: 'directory' },
      { id: 'slides', source: '/example/native/.lattice', target: '.lattice', kind: 'directory' },
    ] },
    polaris: { dataRoot: '/example/data/polaris', browserProfiles: '/example/browser/state', browserCache: '/example/browser/cache', envFile: '/example/secrets/.env', codexAuthFile: '/example/secrets/auth.json' },
  });
  const find = id => value.apps.find(item => item.id === id);
  assert.ok(find('tingproof').locations.filter(item => item.kind === 'browser').length >= 1);
  assert.equal(find('lattice-slides').locations.length, 4);
  assert.equal(find('tingproof').locations.find(item => item.label === '原始音频').kind, 'unknown');
  assert.equal(find('tingproof').locations.find(item => item.kind === 'browser').storageKey, 'IndexedDB: tingproof');
  assert.equal(find('future').locations[0].kind, 'unknown');
  assert.ok(find('polaris')); assert.ok(find('praxis'));
  assert.ok(!JSON.stringify(value).includes('DO_NOT_INCLUDE_SECRET'));
  assert.ok(!JSON.stringify(value).includes('/example/secrets/'));
});

test('sensitive files cannot be reclassified as app data through configuration fields', () => {
  const value = createDataInventory({ registry: [app('lattice-slides')], slidesSpaces: { spaces: { one: '/example/.codex/auth.json', two: '/example/secrets/provider.json', three: '/example/private.key' } }, now: stamp });
  assert.equal(value.apps[0].locations[0].kind, 'unknown');
});

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'data-inventory-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const sourceRoot = join(root, 'source'), home = join(root, 'home'), base = join(home, '.config/praxis');
  await mkdir(join(sourceRoot, 'config'), { recursive: true }); await mkdir(base, { recursive: true, mode: 0o700 });
  const save = async (path, value, mode = 0o600) => { await writeFile(path, JSON.stringify(value), { mode }); return path; };
  await writeInstalledAppsFixture(sourceRoot, [app('lattice-slides'), app('tingproof')]);
  const spacesFile = await save(join(base, 'slides-spaces.json'), { spaces: { one: join(root, 'nonexistent-slides/one.json') } });
  const businessFile = await save(join(base, 'business.json'), { apps: { slides: { dataDir: join(root, 'nonexistent-slides'), spacesFile } } });
  const storageFile = await save(join(base, 'storage.json'), { workspaceId: 'example', appSources: [] });
  const outputFile = join(base, 'data-inventory/locations.json');
  return { root, sourceRoot, home, base, businessFile, storageFile, outputFile, options: { sourceRoot, home, now: stamp, runDocker: async () => '', print: () => {} } };
}

test('CLI publishes bounded private metadata without opening any configured business records', async t => {
  const f = await fixture(t);
  const result = await main(['publish'], f.options);
  assert.equal(result.published, true); assert.equal(result.apps, 3);
  const value = JSON.parse(await readFile(f.outputFile, 'utf8'));
  const slidesApp = value.apps.find(item => item.id === 'lattice-slides');
  assert.ok(slidesApp.locations.some(item => item.hostPath === join(f.root, 'nonexistent-slides/one.json')));
  assert.equal((await lstat(f.outputFile)).mode & 0o777, 0o600);
  assert.equal((await lstat(join(f.base, 'data-inventory'))).mode & 0o777, 0o700);
  await main(['publish'], f.options);
  assert.equal(JSON.parse(await readFile(f.outputFile, 'utf8')).generatedAt, stamp);
});

test('CLI rejects destinations inside source, private credentials, live data or input files', async t => {
  const f = await fixture(t);
  const config = JSON.parse(await readFile(f.businessFile, 'utf8'));
  const mapping = join(f.base, 'another-app/config.json');
  config.apps.tingproof = { businessConfigFile: mapping };
  await writeFile(f.businessFile, JSON.stringify(config), { mode: 0o600 });
  const original = await readFile(f.businessFile, 'utf8');
  for (const output of [join(f.sourceRoot, 'inventory.json'), join(f.home, '.codex/auth.json'), f.businessFile, mapping, join(f.root, 'nonexistent-slides/inventory.json')]) {
    await assert.rejects(main(['publish', '--output', output], f.options));
  }
  assert.equal(await readFile(f.businessFile, 'utf8'), original);
  await mkdir(join(f.base, 'data-inventory'), { mode: 0o700 });
  await symlink(f.businessFile, f.outputFile);
  await assert.rejects(main(['publish'], f.options));
  assert.equal(await readFile(f.businessFile, 'utf8'), original);
});

test('unregistered optional app configurations produce explicit unknown locations', async t => {
  const f = await fixture(t);
  await rm(f.businessFile); await rm(f.storageFile);
  await main(['publish'], f.options);
  const value = JSON.parse(await readFile(f.outputFile, 'utf8'));
  assert.equal(value.apps.find(item => item.id === 'tingproof').locations[0].kind, 'browser');
});


test('workspace prefix comes from authoritative configuration without shortening stored paths', () => {
  const workspaceId = '11111111-1111-4111-8111-111111111111';
  const dataRoot = '/example/private/praxis', workspaceRoot = join(dataRoot, 'workspaces', workspaceId);
  const hostPath = join(workspaceRoot, 'apps/lattice');
  const value = createDataInventory({ registry: [app('lattice-slides')], storage: { dataRoot, workspaceId }, business: { apps: { slides: { dataDir: join(workspaceRoot, 'apps/lattice') } } }, now: stamp });
  assert.equal(value.workspaceRoot, workspaceRoot);
  assert.equal(value.apps[0].locations[0].hostPath, hostPath);
  for (const storage of [{ dataRoot, workspaceId: '../other' }, { dataRoot: '../relative', workspaceId }, { dataRoot: '/example/secrets/private', workspaceId }, { workspaceId }]) {
    assert.equal(createDataInventory({ registry: [app('lattice-slides')], storage, now: stamp }).workspaceRoot, undefined);
  }
});


