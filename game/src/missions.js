// The sortie's missions: what the pilot is actually asked to do, beyond staying
// airborne. One rally has three objectives with different goals — the gold rings
// on the line, the blue precision gates off it, and the landing itself — plus the
// fuel and airframe budgets that turn the flight into decisions.
import { GATES, RINGS, SCORING } from './config.js';
import { createRandom } from './random.js';

/** The three objectives, as the title screen lists them. */
export const MISSIONS = [
  `RING RALLY — ${RINGS.count} gold rings, +${RINGS.points} each`,
  `PRECISION GATES — ${GATES.count} blue gates, +${GATES.points} each (optional detours)`,
  `LAND ON RUNWAY 27 — +${SCORING.landingPoints}, smooth +${SCORING.smoothLandingBonus}, time +${SCORING.timeBonusMax}, fuel left x${SCORING.fuelBonusPerUnit}`,
  'Fuel burns with the throttle — land with fuel left. Steep dives and overspeed stress the airframe.',
];

/**
 * The precision gates: one small blue hoop between rings, offset sideways off the
 * ring line so reaching it costs a detour. Gates sit after rings 3, 7, 11 and 14
 * of the 16-ring rally, alternating sides, at the midpoint altitude of the rings
 * either side so no gate forces a climb or a dive to reach.
 */
export function buildGates(seed, course) {
  const rng = createRandom(seed ^ 0x6a7e);
  const afterRings = [3, 7, 11, 14];
  const gates = [];
  for (let k = 0; k < GATES.count; k += 1) {
    const i = afterRings[k] - 1; // 0-based ring the gate follows
    const ring = course[i];
    const next = course[i + 1];
    const side = k % 2 === 0 ? 1 : -1;
    const x = Math.max(-620, Math.min(520, ring.x + side * (GATES.detour + rng() * 60)));
    const z = ring.z + (next.z - ring.z) / 2;
    const altitude = Math.max(300, Math.min(1600, (ring.altitude + next.altitude) / 2 + (rng() - 0.5) * 80));
    gates.push({ index: k + 1, afterRing: afterRings[k], x, z, altitude, radius: GATES.radius, cleared: false });
  }
  return gates;
}

/** Letter grade for a finished sortie, from the final score. S needs gates: a
 * perfect rally with no gates tops out below it. */
export function gradeFor(score) {
  if (score >= 6800) return 'S';
  if (score >= 5800) return 'A';
  if (score >= 4800) return 'B';
  if (score >= 3500) return 'C';
  return 'D';
}
