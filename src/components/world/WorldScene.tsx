import { useRef, useState } from 'react'
import { world } from '../../content/world'
import { useParallax } from '../../hooks/useParallax'
import { useLang } from '../../i18n/useLang'
import type { Localized, WorldRegionId } from '../../types/content'
import { TREE_FRUIT, buildScene } from './scene'
import { useCat } from './useCat'
import { useCycle } from './useCycle'
import { usePlanet } from './usePlanet'
import { useBubble } from './useBubble'
import { useTree } from './useTree'
import { HEIGHT, WIDTH } from './pixels'

// Painted once at load; the scene never changes between renders.
const layers = buildScene()

function Bubble({
  at,
  said,
  wrap = false,
}: {
  at: { x: number; y: number }
  said: Localized<string> | null
  /** Lets a long line break into two instead of running past the edge. */
  wrap?: boolean
}) {
  const { t } = useLang()
  return (
    <span
      role="status"
      style={{ left: `${at.x}%`, top: `${at.y}%` }}
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-sm bg-bg/85 px-1.5 py-0.5 font-mono text-[0.6875rem] text-fg empty:hidden md:text-caption ${wrap ? 'max-w-[52%] text-center' : 'whitespace-nowrap'}`}
    >
      {said ? t(said) : null}
    </span>
  )
}

export function WorldScene() {
  const { t, ui } = useLang()
  const [selected, setSelected] = useState<WorldRegionId | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  useParallax(stage)
  const cat = useCat()
  const tree = useTree()
  const planet = usePlanet()
  const shelf = useCycle(world.shelf.titles)
  const board = useBubble()
  const current = world.regions.find((region) => region.id === selected)

  return (
    <div
      onKeyDown={(event) => {
        if (event.key === 'Escape') setSelected(null)
      }}
    >
      <div ref={stage} className="relative aspect-[2/1] w-full overflow-hidden rounded-lg border border-line-strong">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={t(world.description)}
          shapeRendering="crispEdges"
          className="block size-full"
        >
          {layers
            .filter((layer) => {
              if (layer.id === 'satellite') return planet.orbiting
              if (layer.id.startsWith('cat-')) return layer.id === `cat-${cat.pose}`
              if (layer.id.startsWith('fruit-')) {
                const index = Number(layer.id.slice('fruit-'.length))
                return index >= TREE_FRUIT.length - tree.hanging
              }
              return true
            })
            .map((layer) => (
            <g key={layer.id} className={`w-layer-${layer.id}`}>
              {layer.paths.map(([fill, d]) => (
                <path key={fill} d={d} className={`w-${fill}`} />
              ))}
            </g>
          ))}
          {tree.fallen.map((fruit) => (
            <rect
              key={fruit.id}
              x={fruit.x}
              y={fruit.y}
              width={2}
              height={2}
              className="w-fruit w-fruit-fall"
              style={
                { '--dx': fruit.drift, '--dy': fruit.drop } as React.CSSProperties
              }
            />
          ))}
        </svg>

        {world.regions.map(({ id, label, area, labelAt }) => {
          const active = id === selected
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              aria-describedby="world-panel"
              onClick={() => setSelected(active ? null : id)}
              style={{
                left: `${area.x}%`,
                top: `${area.y}%`,
                width: `${area.w}%`,
                height: `${area.h}%`,
              }}
              className="group absolute rounded-md outline-offset-2 hover:outline hover:outline-2 hover:outline-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent aria-pressed:outline aria-pressed:outline-2 aria-pressed:outline-accent"
            >
              <span
                style={{
                  left: `${((labelAt.x - area.x) / area.w) * 100}%`,
                  top: `${((labelAt.y - area.y) / area.h) * 100}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-bg/85 px-1.5 py-0.5 font-mono text-[0.6875rem] text-fg group-aria-pressed:bg-accent group-aria-pressed:text-on-accent md:text-caption"
              >
                {t(label)}
              </span>
            </button>
          )
        })}

        <button
          type="button"
          onClick={shelf.next}
          style={{ left: `${world.shelf.at.x}%`, top: `${world.shelf.at.y}%` }}
          className="absolute h-[max(2.75rem,8.3%)] w-[max(2.75rem,4.7%)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="sr-only">{t(world.shelf.label)}</span>
        </button>
        <Bubble at={world.shelf.bubbleAt} said={shelf.said} wrap />

        <button
          type="button"
          onClick={planet.launch}
          style={{ left: `${world.planet.at.x}%`, top: `${world.planet.at.y}%` }}
          className="absolute h-[max(2.75rem,22%)] w-[max(2.75rem,11.5%)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="sr-only">{t(world.planet.label)}</span>
        </button>
        <Bubble at={world.planet.bubbleAt} said={planet.said} />

        <button
          type="button"
          onClick={tree.shake}
          style={{ left: `${world.tree.at.x}%`, top: `${world.tree.at.y}%` }}
          className="absolute h-[max(2.75rem,16.7%)] w-[max(2.75rem,8.3%)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="sr-only">{t(world.tree.label)}</span>
        </button>
        <Bubble at={world.tree.bubbleAt} said={tree.said} />

        <button
          type="button"
          onClick={() => board.say(world.board.say)}
          style={{ left: `${world.board.at.x}%`, top: `${world.board.at.y}%` }}
          className="absolute h-[max(2.75rem,8.3%)] w-[max(2.75rem,4.7%)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="sr-only">{t(world.board.label)}</span>
        </button>
        <Bubble at={{ x: world.board.at.x - 3, y: world.board.at.y - 14 }} said={board.said} />

        {/* Added last, so it sits above the campfire region it overlaps. */}
        <button
          type="button"
          onClick={cat.pet}
          style={{ left: `${world.cat.at.x}%`, top: `${world.cat.at.y}%` }}
          className="absolute size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="sr-only">{t(world.cat.label)}</span>
        </button>
        <Bubble at={{ x: world.cat.at.x, y: world.cat.at.y - 9 }} said={cat.said} />
      </div>

      <p
        id="world-panel"
        aria-live="polite"
        className="mt-4 min-h-[3.5rem] max-w-[60ch] text-reading text-muted"
      >
        {current ? t(current.text) : ui.world.hint}
      </p>
    </div>
  )
}
