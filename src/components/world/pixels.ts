export const WIDTH = 192
export const HEIGHT = 96

/**
 * Every color the scene may use. Each one is a CSS variable (--w-<name>) with a
 * value per theme in src/styles/world.css and a `w-<name>` fill class.
 */
export const FILLS = [
  'sky-1',
  'sky-2',
  'sky-3',
  'sky-4',
  'sky-5',
  'star',
  'orb',
  'orb-shade',
  'far',
  'mid',
  'ground',
  'grass',
  'path',
  'foliage',
  'foliage-dark',
  'wall',
  'wall-shade',
  'roof',
  'roof-shade',
  'wood',
  'wood-dark',
  'stone',
  'window',
  'ember',
  'flame',
  'hot',
  'ink',
  'planet',
  'planet-shade',
  'ring',
  'fruit',
  'board',
  'trace',
  'glow',
  'smoke',
] as const

export type Fill = (typeof FILLS)[number]

interface Rect {
  x: number
  y: number
  w: number
  h: number
}

/** A pixel grid. Later paint calls cover earlier ones (painter's algorithm). */
export class Canvas {
  private readonly cells: (Fill | null)[]

  constructor(
    readonly width = WIDTH,
    readonly height = HEIGHT,
  ) {
    this.cells = new Array<Fill | null>(width * height).fill(null)
  }

  set(x: number, y: number, fill: Fill | null): void {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return
    this.cells[y * this.width + x] = fill
  }

  get(x: number, y: number): Fill | null {
    return this.cells[y * this.width + x] ?? null
  }

  rect(x: number, y: number, w: number, h: number, fill: Fill): void {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, fill)
  }

  /** Disc around (cx, cy). `pick` can vary the fill per pixel or skip it (null). */
  disc(
    cx: number,
    cy: number,
    r: number,
    pick: Fill | ((dx: number, dy: number) => Fill | null),
  ): void {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (dx * dx + dy * dy > r * r + r) continue
        const fill = typeof pick === 'function' ? pick(dx, dy) : pick
        if (fill) this.set(cx + dx, cy + dy, fill)
      }
    }
  }

  /** Paints text rows; '.' is transparent and every other char is looked up. */
  sprite(x: number, y: number, rows: readonly string[], legend: Record<string, Fill>): void {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const key = row[i]
        const fill = key === undefined || key === '.' ? undefined : legend[key]
        if (fill) this.set(x + i, y + j, fill)
      }
    })
  }

  /** One SVG path per fill, built from merged rectangles (small and crisp). */
  paths(): [Fill, string][] {
    const byFill = new Map<Fill, Rect[]>()
    let previous = new Map<string, Rect>()

    for (let y = 0; y < this.height; y++) {
      const current = new Map<string, Rect>()
      let x = 0
      while (x < this.width) {
        const fill = this.get(x, y)
        if (!fill) {
          x++
          continue
        }
        let end = x + 1
        while (end < this.width && this.get(end, y) === fill) end++
        const key = `${fill}|${x}|${end - x}`
        const above = previous.get(key)
        if (above) {
          above.h++
          current.set(key, above)
        } else {
          const rect = { x, y, w: end - x, h: 1 }
          const list = byFill.get(fill) ?? []
          list.push(rect)
          byFill.set(fill, list)
          current.set(key, rect)
        }
        x = end
      }
      previous = current
    }

    return FILLS.filter((fill) => byFill.has(fill)).map((fill) => [
      fill,
      (byFill.get(fill) ?? []).map((r) => `M${r.x} ${r.y}h${r.w}v${r.h}h${-r.w}z`).join(''),
    ])
  }
}
