# Iris wiki 1.01

The snapshot comes from game tag `1.01` at `c5882b96589df76388222b5e004debd2cba74230`. The Android and Windows Full profiles both specify 1.01. Unity 6000.3.9f1 exported the reviewed publication profile with exporter 1.4.1.

## Release data

The six game StringTables supply the two new patch notes. Manual Steam–Android imports require matching game versions, and the life skill action rank tooltip compares the current and next rank bonuses. In the commerce code, the tooltip uses the same price calculations as the existing system.

The snapshot contains 3,211 records. Compared with the published 1.00 snapshot, it adds one patch note and reorders 30 older notes. All 3,180 other records match, including item acquisition and use relations. Both exports produced identical package file inventories. The final manifest identifies the reviewed 1.01 publication profile.

## Stealth success chance

The wiki now shows the probability formula on the Stealth skill page and on all 28 target actions, alongside each target's awareness. In the 1.01 game source, `IdleActionExecutor` uses `StealthResolver.GetDexterityValue` and `GetSuccessChance01` for the roll.

- Start with final combat Dexterity, then add the Stealth level bonus of `max(0, level − 1)`.
- Add 5 per action proficiency rank step, from 0 at F to 40 at SSS.
- Subtract the target's nonnegative awareness, divide by 120 and add 0.5. Clamp the probability to the interval [0, 1].

In the existing sample tables, the first column already includes the skill level bonus. Each rank column accounts for the action rank bonus once. The regression test checks the displayed formula against 2,520 probabilities exported by Unity and checks each target's displayed awareness in all six languages.

Local preview: [1.01 patch notes](http://127.0.0.1:8088/iris/wiki/ko/patch-notes/1.01/), [Stealth](http://127.0.0.1:8088/iris/wiki/ko/skills/life.stealth/), [Village Girl](http://127.0.0.1:8088/iris/wiki/ko/actions/ste0002/).
