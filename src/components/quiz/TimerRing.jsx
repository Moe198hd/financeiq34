const RADIUS = 26
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function TimerRing({ seconds, total = 30 }) {
  const pct = Math.max(0, seconds / total)
  const offset = CIRCUMFERENCE * (1 - pct)
  const color =
    seconds > total * 0.5
      ? '#00E5A0'
      : seconds > total * 0.25
      ? '#FFB800'
      : '#FF3D7F'

  return (
    <div className="relative w-16 h-16">
      <svg width="64" height="64" className="-rotate-90">
        <circle cx="32" cy="32" r={RADIUS} fill="none" stroke="#1A1A2E" strokeWidth="6" />
        <circle
          cx="32" cy="32" r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="timer-ring"
        />
      </svg>
      <div
        className="absolute inset-0 flex items-center justify-center font-bold text-lg"
        style={{ color }}
      >
        {seconds}
      </div>
    </div>
  )
}
