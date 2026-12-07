'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Building2, Code2, Handshake, Layers, Store, User, type LucideIcon } from 'lucide-react'

gsap.registerPlugin(useGSAP)

type Item = { label: string; color: string; icon?: LucideIcon }

const INPUTS: Item[] = [
  { label: 'T-Mobile', color: '#e20074' },
  { label: 'Go Nexio', color: '#00a8e0' },
  { label: 'LinkUp Mobile', color: '#8b5cf6' },
  { label: 'Recharge', color: '#10b981' },
  { label: 'Gift Cards', color: '#f59e0b' },
  { label: 'Port Solutions', color: '#64748b' },
]

const OUTPUTS: Item[] = [
  { label: 'Wireless store', color: 'var(--signal-2)', icon: Store },
  { label: 'Master agent', color: 'var(--signal-2)', icon: Building2 },
  { label: 'Multi-store dealer', color: 'var(--signal-2)', icon: Layers },
  { label: 'Independent dealer', color: 'var(--signal-2)', icon: User },
  { label: 'Business partner', color: 'var(--signal-2)', icon: Handshake },
  { label: 'API partner', color: 'var(--signal-2)', icon: Code2 },
]

const CHIP_BG = '#0d1117'
const CHIP_TEXT = '#f8fafc'
const NODE_BG = 'var(--stage)'

const CX = 380
const CY = 310
const CHIP = 140
const CHIP_LEFT = CX - CHIP / 2
const CHIP_RIGHT = CX + CHIP / 2
const CHIP_TOP = CY - CHIP / 2
const CHIP_BOTTOM = CY + CHIP / 2
const PIN_YS = [260, 280, 300, 320, 340, 360]
const ROW_YS = [60, 160, 260, 360, 460, 560]
const IN_X = 100
const IN_W = 160
const OUT_X = 680
const OUT_W = 210
const NODE_H = 42
const BEND = 26
const LED_GREEN = '#2ee66b'

type Node = Item & {
  side: -1 | 1
  pinY: number
  x: number
  y: number
  w: number
  edgeX: number
  path: string
  vias: [number, number][]
}

function buildTrace(side: -1 | 1, pinY: number, targetY: number, edgeX: number) {
  const startX = side < 0 ? CHIP_LEFT : CHIP_RIGHT
  if (pinY === targetY) {
    return { path: `M${startX} ${pinY} H${edgeX}`, vias: [] as [number, number][] }
  }
  const dir = Math.sign(targetY - pinY)
  const x1 = startX + side * 18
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

function buildNodes(items: Item[], side: -1 | 1, x: number, w: number): Node[] {
  const edgeX = x - side * (w / 2)
  return items.map((item, i) => ({
    ...item,
    side,
    pinY: PIN_YS[i],
    x,
    y: ROW_YS[i],
    w,
    edgeX,
    ...buildTrace(side, PIN_YS[i], ROW_YS[i], edgeX),
  }))
}

const INPUT_NODES = buildNodes(INPUTS, -1, IN_X, IN_W)
const OUTPUT_NODES = buildNodes(OUTPUTS, 1, OUT_X, OUT_W)
const ALL_NODES = [...INPUT_NODES, ...OUTPUT_NODES]

function pinXs() {
  const span = CHIP - 36
  const start = CHIP_LEFT + 18
  return Array.from({ length: 8 }, (_, i) => start + (span / 7) * i)
}
const DECOR_XS = pinXs()

export function EcosystemDiagram() {
  const svg = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.trace-base',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.06, delay: 0.25 },
        )
        gsap.from('.circuit-node', {
          opacity: 0,
          scale: 0.85,
          transformOrigin: 'center center',
          duration: 0.6,
          ease: 'back.out(1.7)',
          stagger: 0.06,
          delay: 0.75,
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
          attr: { rx: 44, ry: 44 },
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
      viewBox="0 0 800 650"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-labelledby="eco-title eco-desc"
    >
      <title id="eco-title">Maven POS ecosystem circuit</title>
      <desc id="eco-desc">
        Circuit diagram of the Maven POS core chip wired to six inputs — T-Mobile, Go Nexio, LinkUp
        Mobile, Recharge, Gift Cards and Port Solutions — and out to six distribution channels:
        wireless stores, master agents, multi-store dealers, independent dealers, business partners
        and API partners.
      </desc>

      <defs>
        <radialGradient id="eco-chip-glow">
          <stop offset="0" stopColor="var(--signal)" stopOpacity="0.65" />
          <stop offset="0.55" stopColor="var(--signal)" stopOpacity="0.2" />
          <stop offset="1" stopColor="var(--signal)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="eco-chip-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--signal-2)" />
          <stop offset="1" stopColor="var(--signal)" />
        </linearGradient>
        <filter id="eco-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="eco-glow-soft" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx={CX} cy={CY} r={240} fill="url(#eco-chip-glow)" aria-hidden="true" />

      <text
        x={IN_X}
        y={22}
        textAnchor="middle"
        className="fill-muted-foreground font-mono text-[12px] uppercase tracking-[0.3em]"
      >
        Input
      </text>
      <text
        x={OUT_X}
        y={22}
        textAnchor="middle"
        className="fill-muted-foreground font-mono text-[12px] uppercase tracking-[0.3em]"
      >
        Output
      </text>

      <g aria-hidden="true" className="stroke-foreground/15" fill="none" strokeWidth={1.5}>
        {DECOR_XS.map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${CHIP_TOP} V${CHIP_TOP - 20 - (i % 2) * 14}`} />
            <circle cx={x} cy={CHIP_TOP - 24 - (i % 2) * 14} r={3} className="fill-background" />
            <path d={`M${x} ${CHIP_BOTTOM} V${CHIP_BOTTOM + 20 + ((i + 1) % 2) * 14}`} />
            <circle cx={x} cy={CHIP_BOTTOM + 24 + ((i + 1) % 2) * 14} r={3} className="fill-background" />
          </g>
        ))}
      </g>

      <g aria-hidden="true" fill="none" strokeLinejoin="round" strokeLinecap="round">
        {ALL_NODES.map((n, i) => (
          <g key={n.label}>
            <path
              className="trace-base"
              d={n.path}
              stroke={n.color}
              strokeOpacity={0.7}
              strokeWidth={2.25}
              pathLength={1}
              strokeDasharray="1"
            />
            <path
              className="trace-flow"
              d={n.path}
              stroke={n.color}
              strokeWidth={4}
              pathLength={1}
              strokeDasharray="0.16 0.84"
              filter="url(#eco-glow)"
              style={{ animationDelay: `${1.3 + i * 0.3}s` }}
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
                fill={NODE_BG}
              />
            ))}
          </g>
        ))}
      </g>

      <rect
        className="chip-pulse fill-none stroke-signal-2/50"
        x={CHIP_LEFT}
        y={CHIP_TOP}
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
        y={CHIP_TOP}
        width={CHIP}
        height={CHIP}
        rx={18}
        ry={18}
        vectorEffect="non-scaling-stroke"
        aria-hidden="true"
      />

      <g className="circuit-chip">
        {ALL_NODES.map((n) => (
          <rect
            key={n.label}
            x={n.side < 0 ? CHIP_LEFT - 8 : CHIP_RIGHT}
            y={n.pinY - 3}
            width={8}
            height={6}
            rx={1}
            fill={n.color}
            aria-hidden="true"
          />
        ))}
        <rect
          x={CHIP_LEFT - 3}
          y={CHIP_TOP - 3}
          width={CHIP + 6}
          height={CHIP + 6}
          rx={20}
          fill="none"
          stroke="var(--signal-2)"
          strokeOpacity={0.8}
          strokeWidth={3}
          filter="url(#eco-glow-soft)"
          vectorEffect="non-scaling-stroke"
          aria-hidden="true"
        />
        <rect
          x={CHIP_LEFT}
          y={CHIP_TOP}
          width={CHIP}
          height={CHIP}
          rx={18}
          fill={CHIP_BG}
          stroke="url(#eco-chip-ring)"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
        <rect
          x={CHIP_LEFT + 12}
          y={CHIP_TOP + 12}
          width={CHIP - 24}
          height={CHIP - 24}
          rx={10}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeDasharray="3 4"
          vectorEffect="non-scaling-stroke"
          aria-hidden="true"
        />
        <text
          x={CX}
          y={CY - 6}
          textAnchor="middle"
          className="font-sans text-[21px] font-bold"
          fill={CHIP_TEXT}
        >
          MAVEN
        </text>
        <text
          x={CX}
          y={CY + 15}
          textAnchor="middle"
          className="font-mono text-[11px] tracking-[0.35em]"
          fill="rgba(248,250,252,0.55)"
        >
          POS
        </text>
        <circle cx={CX} cy={CHIP_BOTTOM - 16} r={9} fill={LED_GREEN} opacity={0.3} filter="url(#eco-glow)" aria-hidden="true" />
        <circle className="led" cx={CX} cy={CHIP_BOTTOM - 16} r={3.5} fill={LED_GREEN} />
      </g>

      <text
        x={CX}
        y={CHIP_BOTTOM + 62}
        textAnchor="middle"
        className="fill-muted-foreground font-mono text-[11px] uppercase tracking-[0.3em]"
      >
        Central core
      </text>

      {ALL_NODES.map((n) => {
        const isInput = n.side < 0
        const textX = isInput ? n.x + n.w / 2 - 14 : n.x - n.w / 2 + 14
        return (
          <g key={n.label} className="circuit-node">
            <rect
              x={n.x - n.w / 2}
              y={n.y - NODE_H / 2}
              width={n.w}
              height={NODE_H}
              rx={NODE_H / 2}
              stroke={n.color}
              strokeOpacity={0.8}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              fill={NODE_BG}
            />
            <text
              x={textX}
              y={n.y + 5}
              textAnchor={isInput ? 'end' : 'start'}
              className="font-sans text-[15px] font-medium"
              fill={n.color}
            >
              {n.label}
            </text>
            {n.icon && (
              <foreignObject
                x={isInput ? n.x - n.w / 2 + 10 : n.x + n.w / 2 - 32}
                y={n.y - 11}
                width={22}
                height={22}
              >
                <n.icon width={16} height={16} strokeWidth={1.75} style={{ color: n.color, opacity: 0.85 }} />
              </foreignObject>
            )}
            <circle
              cx={isInput ? n.x - n.w / 2 - 4 : n.x + n.w / 2 + 4}
              cy={n.y}
              r={6}
              fill={n.color}
              opacity={0.3}
              filter="url(#eco-glow)"
              aria-hidden="true"
            />
            <circle
              className="led"
              cx={isInput ? n.x - n.w / 2 - 4 : n.x + n.w / 2 + 4}
              cy={n.y}
              r={4}
              fill={n.color}
              aria-hidden="true"
            />
          </g>
        )
      })}

      <text
        x={CX}
        y={625}
        textAnchor="middle"
        className="fill-muted-foreground font-mono text-[12px] uppercase tracking-[0.35em]"
      >
        One connected ecosystem
      </text>
    </svg>
  )
}
