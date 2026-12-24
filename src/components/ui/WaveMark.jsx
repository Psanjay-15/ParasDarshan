import { useId } from 'react'

const BAND =
  'M0 2 C30 2 56 8 82 22 C104 34 118 38 130 38 C142 38 156 34 178 22 C204 8 230 2 260 2 L260 28 C230 28 204 34 178 48 C156 60 142 64 130 64 C118 64 104 60 82 48 C56 34 30 28 0 28 Z'

/** The Mandor four-band wave mark. Each band carries data-band so it can be animated. */
export default function WaveMark({ className }) {
  const id = useId()
  return (
    <svg className={className} viewBox="-4 -2 268 232" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#F6D9C4" />
          <stop offset=".35" stopColor="#DDAE8F" />
          <stop offset=".6" stopColor="#B98163" />
          <stop offset=".8" stopColor="#DDAE8F" />
          <stop offset="1" stopColor="#F0CBB2" />
        </linearGradient>
      </defs>
      {[0, 54, 108, 162].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path data-band d={BAND} fill={`url(#${id})`} />
        </g>
      ))}
    </svg>
  )
}
