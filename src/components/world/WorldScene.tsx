import { useRef, useState } from 'react'
import { world } from '../../content/world'
import { useParallax } from '../../hooks/useParallax'
import { useLang } from '../../i18n/useLang'
import type { WorldRegionId } from '../../types/content'
import { buildScene } from './scene'
import { useCat } from './useCat'
import { HEIGHT, WIDTH } from './pixels'

// Painted once at load; the scene never changes between renders.
const layers = buildScene()

export function WorldScene() {
  const { t, ui } = useLang()
  const [selected, setSelected] = useState<WorldRegionId | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  useParallax(stage)
  const cat = useCat()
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
            .filter((layer) => !layer.id.startsWith('cat-') || layer.id === `cat-${cat.pose}`)
            .map((layer) => (
            <g key={layer.id} className={`w-layer-${layer.id}`}>
              {layer.paths.map(([fill, d]) => (
                <path key={fill} d={d} className={`w-${fill}`} />
              ))}
            </g>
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

        {/* Added last, so it sits above the campfire region it overlaps. */}
        <button
          type="button"
          onClick={cat.pet}
          style={{ left: `${world.cat.at.x}%`, top: `${world.cat.at.y}%` }}
          className="absolute size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-md outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <span className="sr-only">{t(world.cat.label)}</span>
        </button>
        <span
          role="status"
          style={{ left: `${world.cat.at.x}%`, top: `${world.cat.at.y - 9}%` }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-bg/85 px-1.5 py-0.5 font-mono text-[0.6875rem] text-fg empty:hidden md:text-caption"
        >
          {cat.said ? t(cat.said) : null}
        </span>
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
