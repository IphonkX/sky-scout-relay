# AI Workflow Story

Sky Scout Relay was built on 16 December 2026 with IntelliJ IDEA 2026.3.1, build IU-263.8311.190, using the free core tier. No paid license and no trial code were needed to start, which mattered because the hackathon All Products Pack code had not arrived yet.

The workflow was test first. The game logic core in `game.js` is pure and runs in Node, so a simulated player could play a full 60 second run before any human touched the canvas. That simulation caught a real design bug on the first pass, green time stars could extend a run forever. The fix capped bonus time at 10 seconds per run and lowered the star spawn rate.

IntelliJ IDEA then ran over the project headlessly. Its formatter scanned the project files, and its code inspections analyzed `game.js`, the test file, the stylesheet, and the docs. The inspection output flagged mostly Node globals such as `require` and `module` as unresolved references, expected in a browser-first project with a Node test harness, plus unused-symbol and style notes. The `.idea` project folder is committed as supporting evidence, as the rules encourage.

The lesson, a JetBrains IDE plus a testable logic core turns a booth mini game from guesswork into a measured loop. Simulate, inspect, fix, retest, then polish.
