// Extend the curves beyond the viewBox so they can drift without exposing their ends.
function trace(y: (x: number) => number) {
  const points = [];
  for (let x = -140; x <= 1540; x += 4) {
    points.push(x + "," + y(x).toFixed(2));
  }
  return "M" + points.join(" ");
}

// The main signal gradually increases in frequency across the page.
const signal = trace((x) => 80 + 70 * Math.cos(0.015 * x + 0.0000105 * x * x));
const carrier = trace((x) => 80 - 28 * Math.sin(0.009 * x));

export default function SignalWaves() {
  return (
    <svg
      aria-hidden="true"
      className="signal-waves"
      viewBox="0 0 1400 160"
      preserveAspectRatio="none"
      fill="none"
    >
      <path className="carrier" d={carrier} vectorEffect="non-scaling-stroke" />
      <g className="signal">
        <path d={signal} vectorEffect="non-scaling-stroke" />
        <path
          className="signal-marker"
          d={signal}
          pathLength="1000"
          strokeLinecap="round"
          strokeDasharray="0.01 1000"
        />
      </g>
    </svg>
  );
}
