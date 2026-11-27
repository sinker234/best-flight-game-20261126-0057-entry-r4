// Extra scenery for the coast: boats out on the water, hot-air balloons drifting
// over the hills, and Seabreeze's wooden pier reaching into the sea. All of it is
// a pure function of the seed, like the coastline, so the same seed always shows
// the same coast.
import { coastX } from './terrain.js';
import { createRandom } from './random.js';

/** Five boats moored and sailing off the beach, a pier, and three balloons. */
export function buildScenery(seed) {
  const rng = createRandom(seed ^ 0x5ca1);
  const boats = [];
  for (let i = 0; i < 5; i += 1) {
    const z = 2500 + i * 5200 + rng() * 900;
    const x = coastX(z) + 350 + rng() * 900;
    boats.push({
      x,
      z,
      size: 42 + rng() * 46,
      heading: (rng() - 0.5) * 0.9,
      hull: rng() < 0.5 ? '#e8ecf0' : '#d8433a',
    });
  }
  const balloons = [];
  const colors = ['#d8433a', '#ffb347', '#4a86ff'];
  for (let i = 0; i < 3; i += 1) {
    balloons.push({
      x: -700 + rng() * 1500,
      z: 5000 + i * 8000 + rng() * 1500,
      y: 2200 + rng() * 900,
      size: 80 + rng() * 50,
      color: colors[i],
      drift: 8 + rng() * 14,
    });
  }
  const pier = { x: coastX(20500), z: 20500, length: 700, width: 24 };
  return { boats, balloons, pier };
}
