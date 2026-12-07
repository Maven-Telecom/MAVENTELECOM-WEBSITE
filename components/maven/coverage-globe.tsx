'use client'

import { useEffect, useRef } from 'react'

type Vec3 = [number, number, number]

/** Domestic fulfillment hubs. Index 0 is the origin all arcs are drawn from. */
const HUBS: { name: string; lat: number; lon: number }[] = [
  { name: 'Dallas', lat: 32.78, lon: -96.8 },
  { name: 'New York', lat: 40.71, lon: -74.0 },
  { name: 'Los Angeles', lat: 34.05, lon: -118.24 },
  { name: 'Chicago', lat: 41.88, lon: -87.63 },
  { name: 'Miami', lat: 25.76, lon: -80.19 },
  { name: 'Seattle', lat: 47.61, lon: -122.33 },
  { name: 'Atlanta', lat: 33.75, lon: -84.39 },
  { name: 'Denver', lat: 39.74, lon: -104.99 },
  { name: 'Phoenix', lat: 33.45, lon: -112.07 },
  { name: 'Minneapolis', lat: 44.98, lon: -93.27 },
  { name: 'Boston', lat: 42.36, lon: -71.06 },
  { name: 'San Francisco', lat: 37.77, lon: -122.42 },
]

/** Carrier and supply partners reaching Maven's core from other countries. */
const GLOBAL_NODES: { name: string; lat: number; lon: number }[] = [
  { name: 'Toronto', lat: 43.65, lon: -79.38 },
  { name: 'Mexico City', lat: 19.43, lon: -99.13 },
  { name: 'São Paulo', lat: -23.55, lon: -46.63 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'Dubai', lat: 25.2, lon: 55.27 },
  { name: 'Mumbai', lat: 19.08, lon: 72.88 },
  { name: 'Shanghai', lat: 31.23, lon: 121.47 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
]

/* Coarse continent outlines (lon, lat), good enough to read as Earth on a
   dot-matrix globe. Not cartographically precise. */
const LANDMASSES: [number, number][][] = [
  // North America
  [
    [-168, 66], [-165, 59], [-152, 58], [-135, 57], [-130, 52], [-124, 42],
    [-117, 33], [-109, 23], [-97, 16], [-90, 14], [-83, 9], [-78, 8],
    [-82, 18], [-86, 21], [-97, 26], [-94, 29], [-89, 29], [-81, 25],
    [-80, 32], [-75, 35], [-71, 41], [-66, 44], [-64, 47], [-60, 50],
    [-65, 58], [-75, 62], [-85, 68], [-95, 70], [-110, 72], [-125, 71],
    [-140, 70], [-156, 71], [-165, 68],
  ],
  // Greenland
  [
    [-45, 60], [-35, 64], [-25, 70], [-30, 77], [-45, 82], [-60, 78],
    [-55, 68], [-50, 61],
  ],
  // South America
  [
    [-77, 8], [-72, 1], [-79, -4], [-81, -14], [-75, -18], [-70, -23],
    [-70, -33], [-73, -42], [-74, -52], [-68, -55], [-65, -47], [-62, -38],
    [-58, -34], [-57, -25], [-48, -25], [-39, -11], [-35, -6], [-50, 0],
    [-60, 6], [-67, 9],
  ],
  // Europe
  [
    [-9, 43], [-9, 37], [3, 36], [12, 38], [16, 40], [19, 41], [23, 36],
    [27, 40], [29, 41], [35, 45], [30, 46], [27, 45], [29, 44], [34, 45],
    [40, 48], [45, 50], [48, 56], [40, 60], [30, 60], [28, 63], [24, 65],
    [20, 63], [11, 59], [5, 58], [5, 51], [-2, 51], [-5, 48], [-1, 46],
    [-9, 43],
  ],
  // Africa
  [
    [-17, 21], [-17, 15], [-10, 7], [-9, 5], [3, 5], [9, 4], [9, -1],
    [12, -6], [12, -17], [18, -22], [14, -23], [16, -28], [20, -34],
    [26, -34], [32, -29], [35, -24], [40, -15], [40, -3], [51, 12],
    [43, 11], [43, 16], [37, 15], [34, 21], [33, 27], [25, 31], [11, 33],
    [10, 37], [0, 36], [-6, 35], [-10, 30], [-17, 21],
  ],
  // Arabia
  [
    [36, 30], [48, 29], [57, 25], [59, 22], [54, 17], [48, 14], [43, 13],
    [43, 18], [36, 30],
  ],
  // Asia (broad, incl. Russia / India / SE Asia / China)
  [
    [26, 65], [40, 66], [60, 68], [75, 73], [95, 76], [120, 75], [140, 73],
    [160, 69], [170, 66], [180, 65], [170, 60], [158, 60], [155, 52],
    [141, 46], [130, 43], [130, 38], [122, 38], [121, 31], [113, 23],
    [109, 18], [106, 10], [100, 6], [98, 3], [103, 1], [104, 8], [108, 16],
    [110, 21], [107, 22], [100, 28], [92, 25], [88, 22], [80, 9], [76, 9],
    [73, 20], [68, 24], [62, 25], [56, 27], [52, 30], [48, 38], [41, 39],
    [35, 42], [28, 41], [27, 45], [30, 46], [40, 48], [45, 50], [48, 56],
    [40, 60], [30, 60], [28, 63], [26, 65],
  ],
  // Japan (simplified single blob)
  [
    [130, 31], [132, 33], [136, 34], [140, 36], [141, 39], [142, 43],
    [140, 45], [139, 42], [136, 37], [132, 34], [130, 31],
  ],
  // Australia
  [
    [113, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -18],
    [153, -28], [150, -34], [140, -38], [137, -35], [132, -32], [122, -34],
    [114, -29], [113, -22],
  ],
  // New Zealand (tiny marker blob)
  [
    [172, -41], [175, -37], [178, -39], [174, -45], [169, -44], [172, -41],
  ],
]

const DOT_COUNT = 3600
const TILT = 0.5
const DEG = Math.PI / 180
const ROTATION_SPEED = 0.00006

function toVec(lat: number, lon: number): Vec3 {
  const la = lat * DEG
  const lo = lon * DEG
  return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)]
}

function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const omega = Math.acos(dot)
  if (omega < 1e-6) return a
  const s = Math.sin(omega)
  const wa = Math.sin((1 - t) * omega) / s
  const wb = Math.sin(t * omega) / s
  return [a[0] * wa + b[0] * wb, a[1] * wa + b[1] * wb, a[2] * wa + b[2] * wb]
}

/** Ray-casting point-in-polygon test in (lon, lat) space. */
function pointInPolygon(lon: number, lat: number, poly: [number, number][]): boolean {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]
    const [xj, yj] = poly[j]
    const intersects = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi
    if (intersects) inside = !inside
  }
  return inside
}

function isLand(lat: number, lon: number): boolean {
  if (lat < -62) return true // Antarctica, approximated as a polar cap
  for (const poly of LANDMASSES) {
    if (pointInPolygon(lon, lat, poly)) return true
  }
  return false
}

type DotPoint = { v: Vec3; land: boolean }

const DOTS: DotPoint[] = Array.from({ length: DOT_COUNT }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / DOT_COUNT
  const r = Math.sqrt(1 - y * y)
  const theta = i * Math.PI * (3 - Math.sqrt(5))
  const v: Vec3 = [r * Math.cos(theta), y, r * Math.sin(theta)]
  const lat = Math.asin(Math.max(-1, Math.min(1, y))) / DEG
  const lon = Math.atan2(v[2], v[0]) / DEG
  return { v, land: isLand(lat, lon) }
}).filter((d, i) => d.land || i % 5 === 0)

const HUB_VECS = HUBS.map((h) => toVec(h.lat, h.lon))
const GLOBAL_VECS = GLOBAL_NODES.map((h) => toVec(h.lat, h.lon))

function buildArc(from: Vec3, to: Vec3) {
  return Array.from({ length: 40 }, (_, i) => {
    const t = i / 39
    const p = slerp(from, to, t)
    const lift = 1 + 0.12 * Math.sin(Math.PI * t)
    return [p[0] * lift, p[1] * lift, p[2] * lift] as Vec3
  })
}

const DOMESTIC_ARCS = HUB_VECS.slice(1).map((target) => buildArc(HUB_VECS[0], target))
const GLOBAL_ARCS = GLOBAL_VECS.map((target) => buildArc(target, HUB_VECS[0]))

export function CoverageGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let size = 0
    let raf = 0
    let visible = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      size = canvas.clientWidth
      canvas.width = size * dpr
      canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const cx = size / 2
      const cy = size / 2
      const radius = size * 0.42
      const centerLon = -97 * DEG + time * ROTATION_SPEED
      const cosT = Math.cos(TILT)
      const sinT = Math.sin(TILT)
      // Rotate so centerLon faces the viewer, then tilt north toward the viewer.
      const rotY = centerLon - Math.PI / 2
      const cosR = Math.cos(rotY)
      const sinR = Math.sin(rotY)

      const project = (v: Vec3): Vec3 => {
        const x1 = v[0] * cosR + v[2] * sinR
        const z1 = -v[0] * sinR + v[2] * cosR
        const y2 = v[1] * cosT - z1 * sinT
        const z2 = v[1] * sinT + z1 * cosT
        return [cx - x1 * radius, cy - y2 * radius, z2]
      }

      const styles = getComputedStyle(canvas)
      const ink = styles.color
      const accent = styles.getPropertyValue('--signal-2').trim() || ink
      const accent2 = styles.getPropertyValue('--signal').trim() || accent

      ctx.clearRect(0, 0, size, size)
      ctx.fillStyle = ink
      ctx.strokeStyle = ink

      ctx.beginPath()
      ctx.arc(cx, cy, radius, 0, Math.PI * 2)
      ctx.globalAlpha = 0.14
      ctx.lineWidth = 1
      ctx.stroke()

      for (const d of DOTS) {
        const [x, y, z] = project(d.v)
        if (z <= 0) continue
        if (d.land) {
          ctx.globalAlpha = 0.18 + z * 0.55
          ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8)
        } else {
          ctx.globalAlpha = 0.03 + z * 0.08
          ctx.fillRect(x - 0.7, y - 0.7, 1.4, 1.4)
        }
      }

      const drawArcs = (arcs: Vec3[][], color: string, speed: number, phase: number) => {
        arcs.forEach((arc, i) => {
          ctx.beginPath()
          let started = false
          for (const p of arc) {
            const [x, y, z] = project(p)
            if (z <= 0) {
              started = false
              continue
            }
            if (!started) {
              ctx.moveTo(x, y)
              started = true
            } else ctx.lineTo(x, y)
          }
          ctx.strokeStyle = color
          ctx.globalAlpha = 0.35
          ctx.lineWidth = 1.1
          ctx.stroke()

          const progress = (((time * speed + i * 0.17 + phase) % 1) + 1) % 1
          const [px, py, pz] = project(arc[Math.floor(progress * (arc.length - 1))])
          if (pz > 0) {
            ctx.beginPath()
            ctx.arc(px, py, 2.1, 0, Math.PI * 2)
            ctx.fillStyle = color
            ctx.globalAlpha = 1
            ctx.fill()
          }
        })
      }

      drawArcs(DOMESTIC_ARCS, accent, 0.0004, 0)
      drawArcs(GLOBAL_ARCS, accent2, 0.00028, 0.5)

      HUB_VECS.forEach((v, i) => {
        const [x, y, z] = project(v)
        if (z <= 0) return
        const pulse = ((time * 0.0008 + i * 0.3) % 1 + 1) % 1
        ctx.beginPath()
        ctx.arc(x, y, 3 + pulse * 10, 0, Math.PI * 2)
        ctx.strokeStyle = ink
        ctx.globalAlpha = 0.5 * (1 - pulse)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x, y, i === 0 ? 4.5 : 2.8, 0, Math.PI * 2)
        ctx.fillStyle = ink
        ctx.globalAlpha = 1
        ctx.fill()
      })

      GLOBAL_VECS.forEach((v, i) => {
        const [x, y, z] = project(v)
        if (z <= 0) return
        const pulse = ((time * 0.0007 + i * 0.22) % 1 + 1) % 1
        ctx.beginPath()
        ctx.arc(x, y, 2.5 + pulse * 8, 0, Math.PI * 2)
        ctx.strokeStyle = accent2
        ctx.globalAlpha = 0.45 * (1 - pulse)
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(x, y, 2.6, 0, Math.PI * 2)
        ctx.fillStyle = accent2
        ctx.globalAlpha = 1
        ctx.fill()
      })
      ctx.globalAlpha = 1
    }

    const loop = (time: number) => {
      if (visible) draw(time)
      raf = requestAnimationFrame(loop)
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduced) draw(0)
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    if (reduced) draw(0)
    else raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  const allPlaces = [...HUBS.map((h) => h.name), ...GLOBAL_NODES.map((h) => h.name)]

  return (
    <canvas
      ref={canvasRef}
      className="aspect-square w-full text-foreground"
      role="img"
      aria-label={`Globe showing Maven's domestic hubs and global partner connections: ${allPlaces.join(', ')}`}
    />
  )
}
