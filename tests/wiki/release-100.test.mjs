import test from 'node:test';
import assert from 'node:assert/strict';
import { loadWiki } from '../../scripts/wiki/model.mjs';

const loaded = loadWiki();

for (const [version, noteCount] of [['1.00', 2], ['1.01', 2], ['1.02', 2], ['1.03', 25], ['1.04', 17]]) {
  test(`${version} keeps its game-authored notes and its historical URL in every locale`, async () => {
    const wiki = await loaded;
    const patch = wiki.ids.get(`patch-notes:${version}`);
    assert.equal(patch.data.version, version);
    assert.deepEqual(patch.data.fallbackLocales, []);
    for (const locale of wiki.manifest.locales) {
      const strings = wiki.gameStrings.get(locale);
      const versions = strings['PatchNotes/PATCH_NOTES_VERSION_LIST'].split('|');
      const body = patch.data.bodies[locale];
      assert.equal(versions[0], wiki.manifest.release);
      assert.equal(versions[patch.data.order], version);
      assert.equal(body, strings[`PatchNotes/PATCH_NOTES_BODY_${version.replace('.', '_')}`], locale);
      assert.equal(patch.data.textReferences[locale].locale, locale);
      assert.equal(body.split(/\r?\n/).filter(line => line.startsWith('- ')).length, noteCount, locale);
      assert.ok(wiki.pages.some(p => p.url === `/iris/wiki/${locale}/patch-notes/${version}/`));
      assert.ok(JSON.parse(wiki.indexes[locale].json).some(e => e.id === patch.wikiId));
    }
  });
}
