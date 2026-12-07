'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { carrierByName, type Carrier } from '@/lib/carriers'

gsap.registerPlugin(useGSAP)

const CX = 300
const CY = 260
const CHIP = 130
const CHIP_LEFT = CX - CHIP / 2
const CHIP_RIGHT = CX + CHIP / 2
const PIN_YS = [CY - 30, CY, CY + 30]
const ROW_YS = [110, CY, 410]
const NODE_W = 120
const NODE_H = 44
const BEND = 30

const LAYOUT: { name: string; side: -1 | 1; row: number }[] = [
  { name: 'AT&T', side: -1, row: 0 },
  { name: 'Verizon', side: -1, row: 1 },
  { name: 'Cricket', side: -1, row: 2 },
  { name: 'T-Mobile', side: 1, row: 0 },
  { name: 'Metro', side: 1, row: 1 },
  { name: 'Boost', side: 1, row: 2 },
]

type Node = Carrier & {
  side: -1 | 1
  pinY: number
  x: number
  y: number
  path: string
  vias: [number, number][]
}

function buildTrace(side: -1 | 1, pinY: number, targetY: number, edgeX: number) {
  const startX = side < 0 ? CHIP_LEFT : CHIP_RIGHT
  if (pinY === targetY) {
    return { path: `M${startX} ${pinY} H${edgeX}`, vias: [] as [number, number][] }
  }
  const dir = Math.sign(targetY - pinY)
  const x1 = startX + side * 20
  const x2 = x1 + side * BEND
  const x3 = x2 + side * BEND
  return {
    path: `M${startX} ${pinY} H${x1} L${x2} ${pinY + dir * BEND} V${targetY - dir * BEND} L${x3} ${targetY} H${edgeX}`,
    vias: [
      [x2, pinY + dir * BEND],
      [x2, targetY - dir * BEND],
    ] as [number, number][],
  }
}

const NODES: Node[] = LAYOUT.map(({ name, side, row }) => {
  const carrier = carrierByName(name)!
  const x = side < 0 ? 75 : 525
  const y = ROW_YS[row]
  const edgeX = x - side * (NODE_W / 2)
  const pinY = PIN_YS[row]
  return { ...carrier, side, pinY, x, y, ...buildTrace(side, pinY, y, edgeX) }
})

const DECOR_XS = [CX - 40, CX - 13, CX + 13, CX + 40]

export function NetworkDiagram() {
  const svg = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.trace-base',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: 0.1, delay: 0.3 },
        )
        gsap.from('.circuit-node', {
          opacity: 0,
          scale: 0.85,
          transformOrigin: 'center center',
          duration: 0.7,
          ease: 'back.out(1.7)',
          stagger: 0.08,
          delay: 0.9,
        })
        gsap.from('.circuit-chip', {
          opacity: 0,
          scale: 0.9,
          transformOrigin: 'center center',
          duration: 0.8,
          ease: 'power3.out',
          delay: 0.1,
        })
        gsap.to('.chip-pulse', {
          attr: { rx: 40, ry: 40 },
          opacity: 0,
          scale: 1.6,
          transformOrigin: 'center center',
          duration: 2.6,
          ease: 'power1.out',
          repeat: -1,
          stagger: 1.3,
        })
      })
      return () => mm.revert()
    },
    { scope: svg },
  )

  return (
    <svg
      ref={svg}
      viewBox="0 0 600 520"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-labelledby="net-title net-desc"
    >
      <title id="net-title">Maven Core circuit</title>
      <desc id="net-desc">
        Circuit diagram of the Maven Core chip wired to six carriers: AT&amp;T, Verizon, Cricket,
        T-Mobile, Metro and Boost.
      </desc>

      <defs>
        <radialGradient id="chip-glow">
          <stop offset="0" stopColor="var(--signal)" stopOpacity="0.45" />
          <stop offset="1" stopColor="var(--signal)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="chip-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--signal-2)" />
          <stop offset="1" stopColor="var(--signal)" />
        </linearGradient>
      </defs>

      <circle cx={CX} cy={CY} r={170} fill="url(#chip-glow)" aria-hidden="true" />

      <g aria-hidden="true" className="stroke-foreground/15" fill="none" strokeWidth={1.5}>
        {DECOR_XS.map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${CY - CHIP / 2} V${CY - CHIP / 2 - 28 - (i % 2) * 18}`} />
            <circle cx={x} cy={CY - CHIP / 2 - 32 - (i % 2) * 18} r={4} className="fill-background" />
            <path d={`M${x} ${CY + CHIP / 2} V${CY + CHIP / 2 + 28 + ((i + 1) % 2) * 18}`} />
            <circle cx={x} cy={CY + CHIP / 2 + 32 + ((i + 1) % 2) * 18} r={4} className="fill-background" />
          </g>
        ))}
      </g>

      <g aria-hidden="true" fill="none" strokeLinejoin="round" strokeLinecap="round">
        {NODES.map((n, i) => (
          <g key={n.name}>
            <path
              className="trace-base"
              d={n.path}
              stroke={n.color}
              strokeOpacity={0.45}
              strokeWidth={2.5}
              pathLength={1}
              strokeDasharray="1"
            />
            <path
              className="trace-flow"
              d={n.path}
              stroke={n.color}
              strokeWidth={3.5}
              pathLength={1}
              strokeDasharray="0.12 0.88"
              style={{ animationDelay: `${1.4 + i * 0.35}s` }}
            />
            {n.vias.map(([vx, vy]) => (
              <circle
                key={`${vx}-${vy}`}
                cx={vx}
                cy={vy}
                r={4}
                stroke={n.color}
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                className="fill-background"
              />
            ))}
          </g>
        ))}
      </g>

      <rect
        className="chip-pulse fill-none stroke-signal-2/50"
        x={CHIP_LEFT}
        y={CY - CHIP / 2}
        width={CHIP}
        height={CHIP}
        rx={18}
        ry={18}
        vectorEffect="non-scaling-stroke"
        aria-hidden="true"
      />
      <rect
        className="chip-pulse fill-none stroke-signal-2/50"
        x={CHIP_LEFT}
        y={CY - CHIP / 2}
        width={CHIP}
        height={CHIP}
        rx={18}
        ry={18}
        vectorEffect="non-scaling-stroke"
        aria-hidden="true"
      />

      <g className="circuit-chip">
        {NODES.map((n) => (
          <rect
            key={n.name}
            x={n.side < 0 ? CHIP_LEFT - 8 : CHIP_RIGHT}
            y={n.pinY - 3}
            width={8}
            height={6}
            rx={1}
            fill={n.color}
            aria-hidden="true"
          />
        ))}
        {DECOR_XS.map((x) => (
          <g key={x} aria-hidden="true" className="fill-foreground/40">
            <rect x={x - 3} y={CY - CHIP / 2 - 8} width={6} height={8} rx={1} />
            <rect x={x - 3} y={CY + CHIP / 2} width={6} height={8} rx={1} />
          </g>
        ))}
        <rect
          x={CHIP_LEFT}
          y={CY - CHIP / 2}
          width={CHIP}
          height={CHIP}
          rx={18}
          className="fill-foreground"
          stroke="url(#chip-ring)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={CHIP_LEFT + 12}
          y={CY - CHIP / 2 + 12}
          width={CHIP - 24}
          height={CHIP - 24}
          rx={10}
          className="fill-none stroke-background/20"
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
          aria-hidden="true"
        />
        <text
          x={CX}
          y={CY - 2}
          textAnchor="middle"
          className="fill-background font-sans text-[19px] font-semibold"
        >
          MAVEN
        </text>
        <text
          x={CX}
          y={CY + 18}
          textAnchor="middle"
          className="fill-background/60 font-mono text-[11px] tracking-[0.3em]"
        >
          CORE
        </text>
      </g>

      {NODES.map((n) => (
        <g key={n.name} className="circuit-node">
          <rect
            x={n.x - NODE_W / 2}
            y={n.y - NODE_H / 2}
            width={NODE_W}
            height={NODE_H}
            rx={NODE_H / 2}
            stroke={n.color}
            strokeWidth={1.75}
            vectorEffect="non-scaling-stroke"
            className={n.wordmark ? 'fill-chip' : 'fill-card'}
          />
          {n.wordmark ? (
            <image href={n.logo} x={n.x - 44} y={n.y - 14} width={88} height={28} />
          ) : (
            <>
              <circle cx={n.x - 38} cy={n.y} r={16} className="fill-chip" />
              <image href={n.logo} x={n.x - 48} y={n.y - 10} width={20} height={20} />
              <text
                x={n.x + 8}
                y={n.y + 5}
                textAnchor="middle"
                className="fill-foreground font-sans text-[15px] font-medium"
              >
                {n.name}
              </text>
              <circle
                className="led"
                cx={n.x + 44}
                cy={n.y}
                r={4}
                fill={n.color}
                aria-hidden="true"
              />
            </>
          )}
        </g>
      ))}
    </svg>
  )
}
