# Wiki update for game release 0.62

Game source `df2d23847aa11297f0e4a54280f0a6dda6a7e49f` replaces the 0.61 snapshot.
The website imports the six-language release StringTables and approved definitions
using exporter 1.4.1 and schema version 1.

## Reviewed changes

- The five 0.62 patch notes cover Android queue and harvest alerts, PC shop wording,
  the Drill Instructor Pouch reward correction, the Forge Apprentice rename, and
  the Next Floor button on Trial Tower results. All six locales have their own text.
- The Drill Instructor Pouch now grants one Iron Longsword at 5% in the slot that
  previously repeated the Iron Shortsword. The Iron Shortsword remains at 10%.
- The Stealth action and target (`STE0018`) are named Forge Apprentice. Its pouch
  (`CHESTS0018`) is named Forge Apprentice’s Pouch. All six names follow the game
  tables. The action, target, and item keep their existing IDs and URLs.
- The 0.55 patch notes now label the companion popup section “PC” in all six
  languages, following the revised historical StringTables.

The import contains 3,209 records. It adds the 0.62 patch note, updates the ordering
of 28 older entries, and changes the reward data and names above.

## Validation

Run `npm run verify` with Node.js 24 to validate the snapshot, run the game-data
and site tests, build the wiki, and check the generated links and original files.
The release tests cover the 0.62 patch notes, the two corrected reward entries,
and the three renamed records.

- Two Unity exports and the imported site snapshot matched across all 1,476
  package files by SHA-256.
- The 0.62 and revised 0.55 patch notes and both renamed entries matched the game
  CSVs in all six locales.
- All 71 tests passed. The local build produced 19,747 static pages and passed
  the generated-link and original-file checks.
- The browser check covered all six patch-note texts, version and language links,
  320px layout, and reading with JavaScript disabled. The updated Korean pouch,
  action, and target pages also returned the expected content.
