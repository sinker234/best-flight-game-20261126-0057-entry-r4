// Airframe stress: the Gullwing bends when it is flown outside its envelope —
// a sustained steep dive, or past redline speed. Stress builds while the pilot
// holds the violation and bleeds off in gentle flight, so a moment's excess is
// forgiven and a habit is not. At 100% the airframe breaks up.
import { AIRFRAME } from './config.js';

/** True while the plane is outside its envelope right now. */
export function violating(state) {
  return state.verticalSpeed < AIRFRAME.diveVs || state.speed > AIRFRAME.overspeed;
}

/**
 * Apply one step of stress to the state. Returns true only on the step the
 * airframe reaches 100% — the breakup — so the caller can end the flight there.
 */
export function applyStress(state, dt) {
  if (violating(state)) {
    state.airframe += AIRFRAME.gainPerSec * dt;
  } else {
    state.airframe -= AIRFRAME.decayPerSec * dt;
  }
  if (state.airframe < 0) state.airframe = 0;
  if (state.airframe >= 100) {
    state.airframe = 100;
    return true;
  }
  return false;
}

/** Airframe integrity left, as the HUD shows it: 100% is a fresh airframe. */
export function integrity(state) {
  return Math.round(100 - state.airframe);
}
