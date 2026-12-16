# Methodology

Category 3 asks for a mini game playable at a Cloud9 booth or event. Booth games live or die on three things, a passerby understands it in five seconds, one run fits between panels, and the score begs for one more try.

Sky Scout Relay answers with a single verb, catch. Gold tokens are worth catching, red blockers are worth dodging, green stars buy time. The combo multiplier rewards clean streaks, so skilled play separates from lucky play within one 60 second run. Spawn rate and fall speed ramp with elapsed time, which keeps the opening friendly for first timers and the ending tense for leaderboard chasers.

The game is one canvas, no dependencies, no assets to load, so it starts instantly on booth hardware and phones. Touch controls are always visible, Left, Dash, Right, plus drag movement. The logic core is pure and testable in Node, the browser layer only draws and reads input, which made a full simulated playtest possible before any human touched it.

Live demo, https://sky-scout-relay.vercel.app. Repository, https://github.com/IphonkX/sky-scout-relay. The demo was verified live on 16 December 2026, HTTP 200, title and visible touch controls present, and the live game logic passed the same full-run test, score 2150.
