// Cart position is in pole lengths. Positive angles lean to the right.
export const step = 1 / 120;
const period = 5.2;
const gravity = 22; // g / pole length, in s⁻²

export class CartPole {
  time = 0;
  x = 0;
  angle = -0.16;
  private speed = 0;
  private spin = 0;
  private nextPush = 3.1;

  push(impulse: number) {
    // The pivot jumps in velocity, but the bob initially keeps its momentum.
    this.speed += impulse;
    this.spin -= impulse * Math.cos(this.angle);
    this.nextPush = this.time + 4.2;
  }

  advance(travel: number) {
    this.time += step;
    const phase = (2 * Math.PI * this.time) / period;
    const target = travel * (0.8 * Math.sin(phase) + 0.2 * Math.sin(2.7 * phase));

    // Give the pendulum an occasional impulse towards the middle of the rail.
    const disturbed = this.time >= this.nextPush;
    if (disturbed) {
      this.spin += this.x < 0 ? 1.65 : -1.65;
      this.nextPush += 4.2;
    }

    // State feedback commands cart acceleration. The pole itself has no motor.
    const acceleration =
      165.4 * this.angle + 35 * this.spin + 23.9 * (this.x - target) + 16.9 * this.speed;
    const angularAcceleration =
      gravity * Math.sin(this.angle) - acceleration * Math.cos(this.angle);
    this.speed += acceleration * step;
    this.spin += angularAcceleration * step;
    this.x += this.speed * step;
    this.angle += this.spin * step;
    return disturbed;
  }
}
