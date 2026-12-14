// Independent, elapsed-time-driven rotation for the intact X.
// Positive yaw turns the front normal toward screen-right (+X).
export const IDLE_YAW_SPEED = .48;
const TAU = Math.PI * 2;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const approach = (a, b, rate, dt) => a + (b - a) * -Math.expm1(-rate * dt);

export class PrismMotion {
  constructor({ reducedMotion = false } = {}) {
    this.reducedMotion = reducedMotion;
    this.yaw = 0; this.pitch = 0;
    this.yawSpeed = reducedMotion ? 0 : IDLE_YAW_SPEED;
    this.yawKick = 0; this.pitchKick = 0;
    this.pointer = null; this.quiet = Infinity;
    this.alignment = null;
  }
  resetPointer() { this.pointer = null; this.quiet = Infinity; }
  pointerMove(x, y, seconds) {
    if (![x, y, seconds].every(Number.isFinite)) return;
    const previous = this.pointer;
    this.pointer = { x, y, seconds };
    if (this.reducedMotion || !previous) return;
    const elapsed = seconds - previous.seconds;
    if (elapsed > .3 || elapsed < 0) return;
    const dt = clamp(elapsed, 1 / 120, .12);
    const dx = x - previous.x, dy = y - previous.y;
    if (Math.hypot(dx, dy) < .0005) return;
    // Keep the whole viewport responsive, with stronger control near the X.
    const weight = .4 + .6 * (1 - clamp(Math.hypot(x, y) / 1.4, 0, 1));
    this.yawKick = clamp(dx / dt * weight * .8, -4.5, 4.5);
    this.pitchKick = clamp(-dy / dt * weight * .55, -2.8, 2.8);
    this.quiet = 0;
  }
  update(delta, dive = 0) {
    const dt = clamp(Number.isFinite(delta) ? delta : 0, 0, .1);
    if (this.reducedMotion) return { yaw: 0, pitch: 0 };
    this.quiet += dt;
    if (this.quiet > .12) {
      this.yawKick *= Math.exp(-4.5 * dt);
      this.pitchKick *= Math.exp(-4.5 * dt);
    }
    // The light-plane transition needs an aligned cut. It is the only
    // authored override; ordinary scroll does not alter idle direction.
    const lock = smooth(dive / .32);
    if (lock > 0 && this.alignment === null) {
      this.alignment = Math.round(this.yaw / TAU) * TAU;
    }
    if (lock === 0 && this.alignment !== null) {
      this.alignment = null;
    }
    const targetSpeed = this.quiet <= .12 ? this.yawKick : IDLE_YAW_SPEED + this.yawKick;
    this.yawSpeed = approach(this.yawSpeed, targetSpeed, 10, dt);
    this.yaw += this.yawSpeed * dt * (1 - lock);
    this.pitch = clamp(approach(this.pitch, 0, 2.2, dt) + this.pitchKick * dt * (1 - lock), -.85, .85);
    if (lock === 0 && Math.abs(this.yaw) > TAU * 16) this.yaw %= TAU;
    const yaw = this.alignment === null ? this.yaw : this.yaw + (this.alignment - this.yaw) * lock;
    return { yaw, pitch: this.pitch * (1 - lock) };
  }
}
