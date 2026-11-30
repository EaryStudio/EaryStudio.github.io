# Wiki update for game release 1.00

Prepared on 2026-11-29. The developer authorized publication of the wiki and
activation of production manual save transfer on 2026-11-30.

Game source: `b6d3dfbf00f5e579fb4cca0761c8f4302b644746`.
Previous source: `df2d23847aa11297f0e4a54280f0a6dda6a7e49f` (0.62).
Exporter 1.4.1 and schema version 1 are unchanged. Unity CLI was updated to 1.1.0;
Unity 6000.3.9f1 exported from the release's Android Profile (1.00).

## Reviewed changes

- Added the 1.00 patch notes from the game's six release StringTables: full release
  announcement and instructions for transferring progress between Steam and Android
  full versions using the same Steam account and title-screen settings.
- All 3,180 non-patch-note records are identical to the published 0.62 snapshot.
  Values, names, descriptions, rewards, acquisition/use relationships and images
  are unchanged. No new adapter or gameplay interpretation is required.
- The package contains 3,210 records. One new patch-note record is added and 29
  existing patch-note ordering values change. Older patch-note bodies are unchanged.
- Each locale changes only PATCH_NOTES_BODY_1_00 and PATCH_NOTES_VERSION_LIST.
  The literal version string 1.00 is retained in routes, titles and search results.
  No game text was authored for the website and the new notes need no fallback.

## Manual save transfer configuration

Only `config/iris-transfer.json` changes: manualTransferEnabled=true,
manualTransferMaintenance=false, configVersion=1. This release enables manual transfer for eligible players.

The game source constructs CrossSaveFeatureConfig(true), selects
ManualSaveTransferContract.ConfigUrl and permits only explicit send/import actions.
Full-game ownership, same Steam account requirements, demo exclusion and runtime
permission checks remain in the game. The retired automatic Cross Save gate and
both QA settings are unchanged. Steam Cloud platform settings are not modified.

The production config was parsed by the actual game class in the Editor and accepted
as enabling manual transfer; the legacy config still rejects automatic sync. This
checks configuration semantics only, not a new device round-trip or store release.
The project's existing 2026-10-31 device transfer and 2026-11-24 release-build evidence
is preserved in its Steam Demo checklist, without expanding those past test claims.

## Validation

- Schema, file hashes, complete references and all six locales passed import.
- Both Unity exports and the imported snapshot match byte for byte across 1,476 files.
- All 72 callback/wiki tests passed, including the new 1.00 locale, version, route
  and search checks and previous reward/acquisition/use regressions.
- Export retains 102 existing representative-image warnings and 12 existing
  CSV/StringTable differences. Release StringTables remain authoritative.
- InitialScene remains clean and Play Mode stopped. Exporter/gameplay code,
  gameplay assets, build profiles and player saves were not edited. Unity startup's
  generated Addressables link.xml deletion was restored to its tracked content.
- Full npm run verify passed: 19,753 generated static pages and 21,475 total output
  files (260.9 MiB), with no internal-link or original-file preservation failures.
- All six 1.00 preview routes returned HTTP 200 with matching locale, source and
  version. Browser review confirmed the Korean release/transfer instructions and
  switching to the English page without losing version 1.00.
- The built local transfer endpoint returns true/false/1. The public endpoint was
  checked before deployment and returned false/false/1; legacy/QA/association files
  are unchanged. Reports: 100-preview-checks.json and 100-config-check.json.

## Review and publication

Local preview: http://127.0.0.1:8088/iris/wiki/ko/patch-notes/1.00/
Local transfer configuration: http://127.0.0.1:8088/config/iris-transfer.json

The website deployment publishes the wiki and the production transfer configuration together.
After deployment, verify the public config is true/false/1 and check the menu and
transfer on the intended release devices. To disable transfers again, set
manualTransferEnabled=false (or manualTransferMaintenance=true for maintenance)
and redeploy; running clients re-fetch the public setting under the existing game policy.
