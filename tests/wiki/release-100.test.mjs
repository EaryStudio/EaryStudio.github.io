import test from 'node:test';
import assert from 'node:assert/strict';
import { loadWiki } from '../../scripts/wiki/model.mjs';

test('1.00 release keeps its two game-authored notes and exact version in all six locales', async () => {
  const wiki = await loadWiki();
  const patch = wiki.ids.get('patch-notes:1.00');
  assert.equal(wiki.manifest.release, '1.00');
  assert.equal(wiki.manifest.sourceRevision, 'b6d3dfbf00f5e579fb4cca0761c8f4302b644746');
  assert.equal(patch.data.version, '1.00');
  assert.equal(patch.data.order, 0);
  assert.deepEqual(patch.data.fallbackLocales, []);
  for (const locale of wiki.manifest.locales) {
    const strings = wiki.gameStrings.get(locale);
    const body = patch.data.bodies[locale];
    assert.equal(body, strings['PatchNotes/PATCH_NOTES_BODY_1_00'], locale);
    assert.equal(patch.data.textReferences[locale].locale, locale);
    assert.equal(body.split(/\r?\n/).filter(line => line.startsWith('- ')).length, 2, locale);
    assert.equal(strings['PatchNotes/PATCH_NOTES_VERSION_LIST'].split('|')[0], '1.00');
    assert.ok(wiki.pages.some(p => p.url === `/iris/wiki/${locale}/patch-notes/1.00/`));
    assert.ok(JSON.parse(wiki.indexes[locale].json).some(e => e.id === 'patch-notes:1.00'));
  }
});
