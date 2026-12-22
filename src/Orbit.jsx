// One ring: a faint track, a trail showing progress, and a planet at its tip.
export default function Orbit({ radius, progress, color, size }) {
  const angle = progress * 2 * Math.PI - Math.PI / 2;
  const x = 200 + radius * Math.cos(angle);
  const y = 200 + radius * Math.sin(angle);

  return (
    <g>
      <circle className="track" cx="200" cy="200" r={radius} />
      <circle
        cx="200" cy="200" r={radius}
        fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
        pathLength="1" strokeDasharray={`${progress} 1`}
        transform="rotate(-90 200 200)" opacity={progress ? 0.8 : 0}
      />
      <circle cx={x} cy={y} r={size * 2} fill={color} opacity="0.18" />
      <circle cx={x} cy={y} r={size} fill={color} />
    </g>
  );
}
