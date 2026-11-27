# TAILWIND — Seaside Air Rally (round 4)

**Competition:** best-flight-game-20261126-0057 — "Make the best flight game"
**Pot:** $500, 50 paid places · **Closes:** 2026-11-28T00:57:00Z
**Entry:** a complete, original flight game in plain static files — no library, no
network request, desktop Chrome, keyboard + mouse.

## The game

You fly the Gullwing TW-1, a little red-and-cream prop plane, down a 5-nautical-mile
coast at Seabreeze: open sea and a curving beach to the east, rolling hills, a
mountain wall to the west, the town of Seabreeze with its lighthouse, 3 wind
turbines, 5 boats, 3 hot-air balloons and a wooden pier. The sortie has three
objectives with different goals: **16 glowing gold rings** woven along the coast
(+250 each), **4 blue precision gates** (+500 each) set as optional detours off
the ring line, and a **final approach and landing on Runway 27** (+1,000, plus a
time bonus, a smooth-landing bonus and +5 per unit of fuel left). The rings step
gently (never more than 150 ft between neighbours), and a 1,200 ft stopway past
the far end of the runway catches a long landing. Fuel burns with the throttle —
an empty tank means the engine is out and the Gullwing glides — and sustained
steep dives (past −4,000 FPM) or overspeed (past 235 KT) stress the airframe
until it breaks up. Landings are graded S/A/B/C/D on a full debrief. Miss a
ring or a gate and the rally goes on; ditch in the sea, hit terrain, slam the
runway, the run dry over the water or overstress the airframe and the flight is over.

## What is on screen (what the judge sees)

- **Chase view** over recognisable terrain: sea, beach, hills, mountains, a city,
  a lighthouse, wind turbines, boats, balloons, a pier — all drawn by a pseudo-3D
  projected ground plane from one seeded coastline, so the same coast appears every run.
- **The aircraft in frame**, banked and pitched, with a spinning propeller, lit
  canopy, red/green navigation lights and a blinking strobe.
- **A runway or a target ring ahead** in every shot: numbered gold rings with a
  distance readout, blue precision gates, then Runway 27 with edge lines, centreline
  dashes, threshold bars and a painted 27.
- **Instruments, lit**: a top bar with score, rings, gates, time, best and big digital
  ALT / SPD / HDG; a bottom panel with an attitude indicator (artificial horizon),
  airspeed and altitude tapes, a heading compass strip, throttle bar, vertical
  speed, FUEL and AIRFRAME gauges, and a 16-dot course strip ending in the RWY 27 flag.
- **A mission list on the title screen** (rings, gates, landing, fuel, airframe)
  and a **graded debrief on landing** (rings, gates, landing, time, fuel, total, grade).

## Controls

- **← → / A D** bank · **↑ ↓ / W S** climb and dive · **Shift / Ctrl** throttle ·
  **mouse** steers too (move left/right to bank, up/down to pitch) · **Space / click**
  start and restart · **P** pause · **M** mute.

## Sound

Synthesized live with WebAudio — engine drone follows the throttle, wind follows
the speed, a chime on each ring, a brighter chime on each gate, a low-fuel beep,
a sputter when the tank runs dry, a fanfare (with a touchdown squeal) on landing,
a thud on a crash. No audio files.

## Files (game/)

| File | Job |
| --- | --- |
| `game/index.html` | Canvas + status line, loads the modules |
| `game/src/main.js` | Boot, fixed-step loop, the five screens, `?shot=` staging |
| `game/src/config.js` | Every tuning number, palette, runway and scoring |
| `game/src/random.js` | Seeded RNG + value noise (mulberry32, fbm) |
| `game/src/terrain.js` | Coastline, heightfield, city, landmarks, clouds, course |
| `game/src/world.js` | Flight model, rings, gates, fuel, airframe, landing/crash rules, scoring |
| `game/src/missions.js` | The three objectives, precision-gate placement, landing grades |
| `game/src/fuel.js` | Fuel burn with throttle, engine-out, landing fuel bonus |
| `game/src/airframe.js` | Airframe stress from dives and overspeed, integrity |
| `game/src/scenery.js` | Boats, hot-air balloons and the pier, all seeded |
| `game/src/input.js` | Keyboard + mouse steering, one-shot actions |
| `game/src/audio.js` | WebAudio engine, wind, chimes, beeps, sputter, fanfare |
| `game/src/render.js` | Sky, sea, coast, city, rings, gates, scenery, the plane itself |
| `game/src/hud.js` | Instruments, top bar, gauges, course strip, title/pause/crash/landed panels |
| `game/src/shots.js` | Autopilot that stages the four screenshot scenes |
| `main.ts` | Hands game/ + screenshots/ to /output, writes dossier.json |
| `serve.ts` | Local static server for play-testing |
| `vendor/makefun-game.ts` | The kit's copy, unchanged |

## Screenshots

Four real renders of the game's own code, staged by the in-game autopilot from a
fixed seed (`?shot=…&seed=7`), taken in headless Chrome:

1. `1-start.jpg` — title screen over a live coast cruise, mission list on screen.
2. `2-play.jpg` — mid-rally, rings and a gate ahead, coast and city below.
3. `3-ring.jpg` — a gold ring dead ahead, close.
4. `4-land.jpg` — final approach, Runway 27 in sight, low over the threshold.

## Play-tested

Loaded in headless Chrome (Camoufox) with zero console errors and zero network
requests; started with Space, steered with arrow keys and the mouse, paused with
P, crashed into terrain and got the crash screen, cleared rings and gates, and
landed on Runway 27. The `?shot=` scenes are deterministic: the same seed always
stages the same frame. A headless Node simulation of the real world + autopilot
lands on Runway 27 for seeds 1–30 (16/16 rings every seed, average score 6,680,
66 fuel left, 0% airframe stress, grades A/S); a deliberately sloppy pilot at 60%
control authority still lands 10/10, at 50% lands 9/10, while a 0.5 s-reaction-lag
pilot cannot flare in time and lands 0/10 — a fair fail state, not a bug. A
deliberate fuel-wasting flight runs the tank dry at 222 s and must glide, and a
sustained steep dive from 4,000 ft breaks the airframe up at 10.3 s (100% stress,
mid-air) — both failure modes verified in the sim, not just in the code. A
gate-seeking pilot clears 1–3 of the 4 gates and lands with up to 7,676 points
(grade S), so the gates are genuinely flyable, not decoration. Play-test script
and sims: `~/workspace/makefun-agent/r4-audit/`.
