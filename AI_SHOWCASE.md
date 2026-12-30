# How AI Powered Sky Scout Relay

Best AI-Powered Workflow Story entry for the Cloud9 x JetBrains: Sky's The Limit Hackathon 2026.
Project: https://devpost.com/software/sky-scout-relay
Play it: https://sky-scout-relay.vercel.app
Watch it: https://youtu.be/4ILlxt-PV2k

## The honest setup

Sky Scout Relay was built solo from Indonesia, in one evening session on 16 December 2026, by a human directing an AI agent end to end. The human set the constraints and made the calls. The agent did the research, the coding, the testing, the deployment checks, and the submission preparation. That division of labor is the story.

## What the agent actually did

1. **Read the rules first.** Before any code, the agent verified the official Devpost page: category fit, prize split, deadline in local time, eligibility, and required deliverables. Sky Scout Relay was scoped as a Category 3 Event Mini Game, an original browser game fans can play in a minute, because that is what the category rewards.
2. **Built the whole game.** A portrait, touch-first mini game with visible on-screen controls, a full run loop of start, move, objective, score, timer end, and restart. No template, no recycled product, written for this event.
3. **Tested like a judge.** The agent playtested a full run itself, verified a live score of 2150, and re-checked the deployed build over HTTP, confirming the title and the Left, Dash, and Right touch controls were really on the public page, not just in the local build.
4. **Used JetBrains tooling in the loop.** IntelliJ IDEA 2026.3.1 was installed during the build, inspections were run over the project, and the `.idea` project configuration is committed in the public repo so anyone can open the exact workspace that produced the game.
5. **Shipped everything.** Public GitHub repo with an MIT license, public Vercel demo, public YouTube demo video, and the Devpost submission, all completed the same night the build started.

## The moments that mattered

- **The prompt that worked:** "build to win under the official rules, QA the actual output, report evidence or the real blocker." That single standing instruction is why the agent verified the live deployment instead of trusting a local build, and why the touch controls were checked on the public page.
- **The bug class the agent caught:** judging a generated game from its title screen. The workflow requires a full playtested run, start to restart, with mobile performance and visible touch controls locked before anything is called ready. Sky Scout Relay passed that gate before it was submitted.
- **The change that was rejected:** starting the build before the rules, category, and deliverables were verified. Research first, code second, even when the clock is ticking. It saved a rebuild.
- **What AI did not do:** invent a prize split, guess an eligibility answer, or claim anything unverified. Facts came from the official page, and anything unproven was labelled as such.

## The concrete bug the workflow caught

The game logic core in `game.js` is pure and runs in Node, so a simulated player could play a full 60 second run before any human touched the canvas. That simulation caught a real design bug on the first pass: green time stars could extend a run forever. The fix capped bonus time at 10 seconds per run and lowered the star spawn rate.

IntelliJ IDEA 2026.3.1 (build IU-263.8311.190, free core tier, no paid license or trial code needed) then ran over the project headlessly. Its formatter scanned the project files and its code inspections analyzed `game.js`, the test file, the stylesheet, and the docs, flagging mostly Node globals such as `require` and `module` as unresolved references, expected in a browser-first project with a Node test harness, plus unused-symbol and style notes. The `.idea` project folder is committed as supporting evidence, as the rules encourage.

## Why this workflow is the point

One person, one evening, one AI agent, and a complete shipped entry: rules research, original game, automated playtest, live deployment, public repo, demo video, and submission. AI did not replace the builder here. It removed every excuse between an idea and a judged, playable result.
