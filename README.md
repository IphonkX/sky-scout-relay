# Sky Scout Relay

A 60 second booth mini game built for the Cloud9 x JetBrains Sky's The Limit Hackathon, Category 3 Event Mini Game.

Catch gold scout tokens to build your combo. Green stars add 2 seconds, capped at 10 bonus seconds per run. Red blockers cost 40 points, reset your combo, and stun you briefly. Speed and spawn rate rise as the clock runs down, so the last ten seconds decide the leaderboard.

## Play

Live demo, https://sky-scout-relay.vercel.app

Repository, https://github.com/IphonkX/sky-scout-relay

Or open `index.html` in any modern browser, or serve the folder.

```text
python3 -m http.server 8080
```

Then visit http://localhost:8080

Controls, arrow keys or A and D to move, Space to dash, P to pause. On touch screens use the visible Left, Dash, and Right buttons, or drag on the canvas.

## Built with JetBrains

This project was developed and inspected with IntelliJ IDEA, a JetBrains IDE, using its free core tier. The `.idea` project folder is committed as supporting evidence, as the hackathon rules encourage. No paid license was used.

## Tests

```text
node tests/game.test.js
```

The test simulates a full run to timer end, wall clamping, blocker combo reset and stun, and restart state.

## License

MIT, see LICENSE.
