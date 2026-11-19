import test from 'node:test';
import assert from 'node:assert/strict';
import { loadWiki } from '../../scripts/wiki/model.mjs';

const loaded = loadWiki();

test('0.62 patch notes contain all five release entries in every game locale', async () => {
  const wiki = await loaded;
  const patch = wiki.ids.get('patch-notes:0.62');
  assert.equal(patch?.data.version, '0.62');
  assert.deepEqual(patch.data.fallbackLocales, []);
  const key = 'PatchNotes/PATCH_NOTES_BODY_0_62';
  for (const locale of wiki.manifest.locales) {
    const body = patch.data.bodies[locale];
    const lines = body.split(/\r?\n/).filter(line => line.trim());
    assert.equal(body, wiki.gameStrings.get(locale)[key], locale);
    assert.equal(patch.data.textReferences[locale].locale, locale);
    assert.equal(lines.length, 5, locale);
    assert.ok(lines.every(line => line.startsWith('- ')), locale);
  }
});

test('0.62 corrects the Drill Instructor Pouch and renames the Forge Apprentice', async () => {
  const wiki = await loaded;
  const rewards = wiki.ids.get('items:chests0007').data.rewards.entries;
  for (const [ref, probability] of [['items:sei0004', 0.1], ['items:sei0005', 0.05]]) {
    const entries = rewards.filter(entry => entry.item.ref === ref);
    assert.equal(entries.length, 1, ref);
    assert.equal(entries[0].probability, probability, ref);
    assert.deepEqual(entries[0].quantityRange, [1, 1], ref);
  }
  const pouch = wiki.ids.get('items:chests0018');
  const apprentices = ['actions:ste0018', 'targets:ste0018'].map(id => wiki.ids.get(id));
  assert.equal(pouch.names.en, 'Forge Apprentice’s Pouch');
  for (const apprentice of apprentices) assert.equal(apprentice.names.en, 'Forge Apprentice');
  for (const locale of wiki.manifest.locales) {
    const strings = wiki.gameStrings.get(locale);
    for (const apprentice of apprentices) {
      assert.equal(apprentice.names[locale], strings['Skill/STE0018_Name']);
    }
    assert.equal(pouch.names[locale], strings['Item/CHESTS0018_Name']);
  }
});
