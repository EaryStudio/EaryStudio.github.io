# Iris wiki 1.03

Game tag `1.03` resolves to commit `531578ea515c57427021f46beea2451f76acb3f2`. The Windows Full and Android profiles both specify 1.03, with Android version code 73. Both independent Unity exports used exporter 1.4.2 and matched the imported snapshot across all 1,476 files.

## Changes from 1.02

- The six PatchNotes StringTables supply 25 changes across seven sections. The current and versioned patch-note routes display the release text in each locale.
- When no queued action can run, automatic Rest starts after five minutes. Base duration and base buff duration are ten minutes each. Rank bonuses range from 5% to 15%.
- The Rest action and skill pages show EXP per completion before player bonuses. The exporter calls the game preview functions with the raw action EXP of 66, a skill bonus of 300% and a proficiency multiplier of 0.2. The resulting payouts are 264 skill EXP and 13 proficiency EXP.
- The inventory starts with 90 slots and supports 600. Battle rewards start with six slots and support 18. The ticket records and associated shop offers include the starting counts from the release inventory constants.
- The gold shop bag slot ticket starts at 500 gold. Every five purchases its price calculation uses a multiplier of 1.13 and adds 500 gold per step.
- The snapshot contains 3,213 records. It adds one patch note and updates the order of 32 older notes. Outside the patch history, one action, two items and five offers changed. All 3,172 remaining records match 1.02.

[Local Korean patch notes](http://127.0.0.1:8088/iris/wiki/ko/patch-notes/1.03/), [Rest](http://127.0.0.1:8088/iris/wiki/ko/actions/res0001/) and [gold shop bag slot ticket](http://127.0.0.1:8088/iris/wiki/ko/offers/g0007/).
