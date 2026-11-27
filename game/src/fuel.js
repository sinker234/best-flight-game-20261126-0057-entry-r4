// Fuel: the sortie's clock. The tank burns with the throttle — idle sips, full
// throttle drinks — so how hard the pilot pushes the engine is a decision with a
// price. Empty means engine out: the prop stops and the Gullwing glides.
import { FUEL } from './config.js';

/** Units burned per second at this throttle (0..100). */
export function burnPerSecond(throttle) {
  return FUEL.burnIdle + FUEL.burnFull * (throttle / 100);
}

/**
 * Burn one step of fuel off the state. Returns true only on the step the tank
 * runs dry, so the caller can sound the sputter and warn the pilot exactly once.
 */
export function applyFuel(state, dt) {
  if (state.fuel <= 0) return false;
  state.fuel -= burnPerSecond(state.throttle) * dt;
  if (state.fuel <= 0) {
    state.fuel = 0;
    state.fuelOut = true;
    return true;
  }
  return false;
}

/** Landing bonus for the fuel still in the tank. */
export function fuelBonus(fuel) {
  return Math.round(fuel * FUEL.bonusPerUnit);
}
