# tablet-dash

Full-screen fantasy HUD for the King of the F league. `index.html` reads `league.json` every 90 seconds and picks a preset on its own.

## Presets (auto)

| Preset | When | Ring rotation |
|---|---|---|
| Game Day | Sun / Mon / Thu with players left to play | Win prob, lead, players left, Yahoo proj, top scorer |
| Clutch | Game Day, but margin under 5 or win prob 30–70% | Win prob, margin, players left, points needed per player (faster, orange) |
| Playoff Push | Off days from `pushFromWeek` on | Seed, record, games vs cutoff, bye cushion, points-for rank |
| Midweek Scout | Other off days | Next opponent, projected edge, avg pts/week, PF rank, record, injuries |

Tap the preset chip to switch manually. Hold it for a second to go back to auto. Add `?lite=1` to the URL to stop the ring spin on slow tablets.

## Phones

Opening the main link on a phone switches to the phone layout at `/jarvis/` automatically. Add `?tablet=1` to force the tablet layout.

## Updating league.json

Keep the shape of the current file. Fields the page uses:

- `updated`: ISO time of the update (drives the "SYNC xM AGO" readout; red after 45 min)
- `league`: `name`, `week`, `phase`, `regSeasonEndWeek`, `playoffTeams`, `pushFromWeek`
- `me`: `name` (must match the team name in `standings`), `owner`
- `forcePreset`: `null`, or one of `gameday`, `clutch`, `scout`, `push`
- `matchup.me` / `matchup.opp`: `name`, `points`, `proj`, `winProb` (0 to 1), `left` (starters yet to play)
- `roster`: starters, each `slot`, `name`, `team`, `points`, `status` (`done`, `live`, or `yet`)
- `opponents`: the opponent's starters, same shape as `roster` (feeds the Jarvis opponent and injury pages)
- `bench`, `injured`: optional lists
- `standings`: `rank`, `name`, `w`, `l`, `pf`, optional `clinched`
- `scoreboard`: this week's matchups as `a`, `ap`, `b`, `bp`
- `next`: `null` or `{ "name", "myProj", "oppProj" }` for next week's opponent
- `events`: short sentences the assistant line reads out
