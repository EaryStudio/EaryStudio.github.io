import test from 'node:test';
import assert from 'node:assert/strict';
import { loadWiki } from '../../scripts/wiki/model.mjs';
import { renderData } from '../../scripts/wiki/render.mjs';

test('1.03 Rest payouts, timings and bag ticket price match the release values', async () => {
  const wiki = await loadWiki();
  const rest = wiki.ids.get('actions:res0001');
  const skill = wiki.ids.get('skills:life.rest');
  assert.equal(rest.data.baseDurationSeconds, 600);
  assert.equal(rest.data.baseSkillExpGained, 66);
  assert.equal(rest.data.skillExpPerRest, 264);
  assert.equal(rest.data.proficiencyExpPerRest, 13);
  const ranks = rest.data.bindings[0].configByRank;
  assert.deepEqual(ranks.map(r => r.globalSkillSpeedPercent), [5, 6, 7, 8, 9, 10, 11, 12, 15]);
  assert.ok(ranks.every(r => r.autoRestTriggerSeconds === 300 && r.buffDurationSeconds === 600));
  const price = wiki.ids.get('offers:g0007').data.price;
  assert.equal(price.basePrice, 500);
  assert.equal(price.purchasesPerStep, 5);
  assert.ok(Math.abs(price.multiplierPerStep - 1.13) < 1e-6);
  assert.equal(price.additivePerStep, 500);
  for (const locale of wiki.manifest.locales) {
    for (const page of [rest, skill]) {
      const html = renderData(page, locale, wiki);
      for (const field of ['skillExpPerRest', 'proficiencyExpPerRest']) {
        assert.ok(html.includes(wiki.dictionaries[locale].fields[field]), page.wikiId);
      }
    }
  }
});
