import { Canvas, HEIGHT, WIDTH, type Fill } from './pixels'

export interface SceneLayer {
  id: string
  paths: [Fill, string][]
}

// Deterministic pseudo-random numbers, so the sky is the same on every visit.
function mulberry32(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const ORB = { x: 166, y: 16, r: 6 }
const PLANET = { x: 92, y: 27, r: 11 }
const LED = { x: 180, y: 63 }

function paintSky(c: Canvas): void {
  const bands: [Fill, number][] = [
    ['sky-1', 0],
    ['sky-2', 14],
    ['sky-3', 27],
    ['sky-4', 38],
    ['sky-5', 48],
  ]
  for (let y = 0; y < HEIGHT; y++) {
    let index = 0
    bands.forEach(([, start], i) => {
      if (y >= start) index = i
    })
    const [fill] = bands[index] ?? bands[0]!
    for (let x = 0; x < WIDTH; x++) c.set(x, y, fill)
    // Two dithered rows where one band hands over to the next.
    const next = bands[index + 1]
    if (next) {
      const gap = next[1] - y
      if (gap === 2 || gap === 1) {
        for (let x = 0; x < WIDTH; x++) if ((x + y) % 2 === (gap === 2 ? 0 : 1)) c.set(x, y, next[0])
      }
    }
  }
}

function paintOrb(c: Canvas): void {
  c.disc(ORB.x, ORB.y, ORB.r, (dx, dy) => (dx - dy > 4 ? 'orb-shade' : 'orb'))
  c.set(ORB.x - 2, ORB.y - 2, 'orb-shade')
  c.set(ORB.x - 3, ORB.y + 1, 'orb-shade')
  c.set(ORB.x + 1, ORB.y + 3, 'orb-shade')
}

function paintPlanet(c: Canvas): void {
  const { x, y, r } = PLANET
  const ring = (dx: number, dy: number): boolean => {
    const ty = dy - dx * 0.16
    const e = (dx / 21) ** 2 + (ty / 4) ** 2
    return e >= 0.62 && e <= 1
  }
  // Back half of the ring, planet, then the front half over the planet.
  for (let dy = -9; dy <= 9; dy++)
    for (let dx = -22; dx <= 22; dx++) if (ring(dx, dy) && dy - dx * 0.16 < 0) c.set(x + dx, y + dy, 'ring')
  c.disc(x, y, r, (dx, dy) => (dx * 0.5 + dy * 0.85 > 3.2 ? 'planet-shade' : 'planet'))
  for (const [dx, dy] of [[-4, -4], [-5, 3], [3, -1]] as const) c.set(x + dx, y + dy, 'planet-shade')
  for (let dy = -9; dy <= 9; dy++)
    for (let dx = -22; dx <= 22; dx++) if (ring(dx, dy) && dy - dx * 0.16 >= 0) c.set(x + dx, y + dy, 'ring')
  // A small rose on top.
  c.sprite(x - 1, y - r - 3, ['.e.', 'eee', '.f.', '.f.'], { e: 'ember', f: 'foliage' })
}

function paintHills(c: Canvas): void {
  for (let x = 0; x < WIDTH; x++) {
    const far = 53 + Math.round(3 * Math.sin(x / 17) + 2 * Math.sin(x / 7 + 1))
    c.rect(x, far, 1, 70 - far, 'far')
    const mid = 60 + Math.round(2 * Math.sin(x / 23 + 2) + 1.5 * Math.sin(x / 9))
    c.rect(x, mid, 1, 74 - mid, 'mid')
    const ground = 66 + Math.round(1.5 * Math.sin(x / 29 + 1))
    c.rect(x, ground, 1, HEIGHT - ground, 'ground')
  }
}

function pine(c: Canvas, x: number, baseY: number, h: number): void {
  c.rect(x, baseY - 2, 1, 3, 'wood-dark')
  for (let i = 0; i < h; i++) {
    const half = 1 + Math.floor((i * 4) / h) + (i % 3 === 2 ? 1 : 0)
    const y = baseY - 3 - (h - 1 - i)
    c.rect(x - half, y, half, 1, 'foliage-dark')
    c.rect(x, y, half + 1, 1, 'foliage')
  }
}

function gable(c: Canvas, cx: number, top: number, base: number, halfBase: number, light: Fill, shade: Fill): void {
  for (let y = top; y <= base; y++) {
    const half = Math.round(1 + ((y - top) / (base - top)) * (halfBase - 1))
    c.rect(cx - half, y, half, 1, shade)
    c.rect(cx, y, half, 1, light)
  }
}

function arch(c: Canvas, x: number, y: number, w: number, h: number, fill: Fill): void {
  c.rect(x + 1, y, w - 2, 1, fill)
  c.rect(x, y + 1, w, h - 1, fill)
}

function paintLibrary(c: Canvas): void {
  const x = 12
  gable(c, 33, 35, 46, 24, 'roof', 'roof-shade')
  c.rect(x + 2, 46, 40, 24, 'wall')
  c.rect(x + 2, 46, 6, 24, 'wall-shade')
  c.rect(x + 2, 69, 40, 2, 'stone')
  c.disc(33, 41, 2, 'window')
  for (const wx of [20, 29, 38]) {
    arch(c, wx, 50, 5, 9, 'window')
    c.rect(wx + 2, 51, 1, 8, 'wall')
    c.rect(wx, 54, 5, 1, 'wall')
  }
  arch(c, 30, 61, 6, 10, 'wood-dark')
  c.set(34, 66, 'hot')
  // A small stack of books beside the door.
  c.rect(46, 67, 9, 2, 'ember')
  c.rect(47, 65, 8, 2, 'foliage')
  c.rect(46, 63, 9, 2, 'window')
  c.rect(46, 69, 9, 1, 'ink')
}

function paintFruitTree(c: Canvas): void {
  c.rect(73, 61, 2, 9, 'wood')
  c.disc(74, 55, 7, (dx, dy) => (dx - dy < -3 ? 'foliage-dark' : 'foliage'))
  // The fruit hangs in its own layers, so each one can fall.
}

/** Top-left corner of each 2 × 2 fruit hanging on the tree. */
function paintSatellite(c: Canvas): void {
  // Drawn where the orbit starts; the animation moves it around the planet.
  c.rect(PLANET.x - 1, PLANET.y - 1, 2, 2, 'hot')
}

export const TREE_FRUIT: readonly (readonly [number, number])[] = [
  [71, 54],
  [76, 57],
  [73, 58],
  [78, 52],
]

/** Where fallen fruit comes to rest, in the order it falls. */
export const FRUIT_LANDINGS: readonly (readonly [number, number])[] = [
  [68, 72],
  [79, 71],
  [71, 74],
  [82, 73],
  [65, 71],
  [76, 74],
]

function paintWorkshop(c: Canvas): void {
  gable(c, 150, 46, 57, 24, 'roof', 'roof-shade')
  c.rect(130, 57, 40, 14, 'wood')
  for (const y of [60, 63, 66, 69]) c.rect(130, y, 40, 1, 'wood-dark')
  c.rect(129, 70, 42, 1, 'stone')
  // Chimney and a puff of smoke (the smoke is drawn in its own layer).
  c.rect(162, 42, 4, 8, 'stone')
  c.rect(161, 41, 6, 1, 'wall-shade')
  // Glowing window and door.
  c.rect(135, 60, 9, 7, 'ink')
  c.rect(136, 61, 7, 5, 'flame')
  c.rect(139, 61, 1, 5, 'wood-dark')
  c.rect(136, 63, 7, 1, 'wood-dark')
  c.rect(152, 60, 9, 11, 'ink')
  c.rect(153, 61, 7, 10, 'wood-dark')
  // A gear on the gable.
  c.sprite(145, 49, [
    '..h.h..',
    '.hhhhh.',
    'hh...hh',
    '.h.o.h.',
    'hh...hh',
    '.hhhhh.',
    '..h.h..',
  ], { h: 'hot', o: 'ink' })
  // A circuit board leaning against the wall.
  c.rect(173, 62, 9, 8, 'board')
  for (const [dx, dy] of [[1, 1], [3, 1], [5, 3], [1, 4], [7, 5], [4, 6]] as const) c.set(173 + dx, 62 + dy, 'trace')
  c.rect(175, 64, 3, 3, 'ink')
  // The housing of an LED; the light itself is its own layer (see paintLed).
  c.set(LED.x, LED.y, 'ink')
}

function paintFire(c: Canvas): void {
  // Stones and crossed logs.
  for (const sx of [86, 89, 99, 102]) c.rect(sx, 72, 2, 2, 'stone')
  c.rect(88, 71, 14, 2, 'wood-dark')
  c.rect(90, 70, 10, 2, 'wood')
}

/** The cat that watches the fire. It has two poses, shown one at a time. */
function paintCatSitting(c: Canvas): void {
  c.sprite(103, 64, [
    'k.k.......',
    'kkkk......',
    'kekk......',
    '.kkkkk....',
    '.kkkkkkk..',
    '.kkkkkkkk.',
    '.kkkkkkkkk',
    '.kk.kk.kk.',
  ], { k: 'ink', e: 'ember' })
}

function paintCatSleeping(c: Canvas): void {
  c.sprite(103, 64, [
    '..........',
    '..........',
    '..........',
    '....kkkk..',
    'k.kkkkkkk.',
    'kkkkkkkkk.',
    'kkkkkkkkkk',
    '.kkkkkkkk.',
  ], { k: 'ink' })
}

/** The LED on the circuit board; it blinks in Morse code (see world.css). */
function paintLed(c: Canvas): void {
  c.set(LED.x, LED.y, 'hot')
}

function paintFlame(c: Canvas): void {
  c.sprite(91, 61, [
    '...e...',
    '..eee..',
    '..efe..',
    '.eeffe.',
    '.efhfe.',
    'eefhfee',
    '.efhfe.',
    '..fff..',
  ], { e: 'ember', f: 'flame', h: 'hot' })
  for (const [x, y] of [[93, 57], [97, 55], [90, 52], [96, 59]] as const) c.set(x, y, 'flame')
}

function paintGlow(c: Canvas): void {
  // Three dithered rings instead of one flat disc, so the light fades out.
  c.disc(95, 67, 16, (dx, dy) => {
    const d = dx * dx + dy * dy
    if (d <= 49) return 'glow'
    const x = 95 + dx
    const y = 67 + dy
    if (d <= 144) return (x + y) % 2 === 0 ? 'glow' : null
    return x % 2 === 0 && y % 2 === 0 ? 'glow' : null
  })
}

function paintSmoke(c: Canvas): void {
  c.disc(164, 37, 2, 'smoke')
  c.disc(167, 32, 3, 'smoke')
  c.disc(164, 26, 3, 'smoke')
}

function paintGroundDetails(c: Canvas): void {
  // Stepping stones from the library to the fire and on to the workshop.
  const stones: [number, number][] = [
    [38, 74], [44, 77], [52, 79], [61, 80], [70, 80], [79, 79], [96, 78], [108, 79],
    [117, 78], [126, 76], [134, 75], [142, 74],
  ]
  for (const [x, y] of stones) c.rect(x, y, 4, 1, 'path')
  const random = mulberry32(7)
  for (let i = 0; i < 70; i++) {
    const x = Math.floor(random() * WIDTH)
    const y = 72 + Math.floor(random() * 22)
    if (c.get(x, y) !== 'ground') continue
    c.set(x, y, 'grass')
    if (random() > 0.5) c.set(x, y - 1, 'grass')
  }
  for (const [x, y, fill] of [[26, 84, 'ember'], [58, 88, 'window'], [126, 86, 'ember'], [152, 84, 'window'], [176, 88, 'ember']] as const)
    c.set(x, y, fill)
}

function paintStars(c: Canvas): void {
  const random = mulberry32(2026)
  let placed = 0
  while (placed < 46) {
    const x = 2 + Math.floor(random() * (WIDTH - 4))
    const y = 2 + Math.floor(random() * 42)
    const nearOrb = Math.hypot(x - ORB.x, y - ORB.y) < ORB.r + 5
    const nearPlanet = Math.abs(x - PLANET.x) < 26 && Math.abs(y - PLANET.y) < 16
    // Keep stars out from behind the rooftops.
    const behindLibrary = x < 60 && y > 32
    const behindWorkshop = x > 120 && x < 180 && y > 36
    if (nearOrb || nearPlanet || behindLibrary || behindWorkshop) continue
    c.set(x, y, 'star')
    if (placed % 8 === 0) {
      c.set(x - 1, y, 'star')
      c.set(x + 1, y, 'star')
      c.set(x, y - 1, 'star')
      c.set(x, y + 1, 'star')
    }
    placed++
  }
}

function layer(id: string, paint: (c: Canvas) => void): SceneLayer {
  const canvas = new Canvas()
  paint(canvas)
  return { id, paths: canvas.paths() }
}

/**
 * The scene as separate layers: the base picture plus the pieces that get their
 * own opacity or animation (stars, firelight, flame, smoke).
 */
export function buildScene(): SceneLayer[] {
  return [
    layer('base', (c) => {
      paintSky(c)
      paintOrb(c)
      paintPlanet(c)
      paintHills(c)
      pine(c, 4, 72, 14)
      pine(c, 186, 72, 13)
      pine(c, 66, 70, 10)
      pine(c, 118, 69, 9)
      paintLibrary(c)
      paintFruitTree(c)
      paintWorkshop(c)
      paintFire(c)
      paintGroundDetails(c)
    }),
    ...TREE_FRUIT.map(([x, y], i) => layer(`fruit-${i}`, (c) => c.rect(x, y, 2, 2, 'fruit'))),
    layer('cat-sit', paintCatSitting),
    layer('cat-sleep', paintCatSleeping),
    layer('stars', paintStars),
    layer('glow', paintGlow),
    layer('smoke', paintSmoke),
    layer('flame', paintFlame),
    layer('led', paintLed),
    layer('satellite', paintSatellite),
  ]
}
