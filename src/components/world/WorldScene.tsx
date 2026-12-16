import { world } from '../../content/world'
import { useLang } from '../../i18n/useLang'
import { buildScene } from './scene'
import { HEIGHT, WIDTH } from './pixels'

// Painted once at load; the scene never changes between renders.
const layers = buildScene()

export function WorldScene() {
  const { t } = useLang()

  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-lg border border-line-strong">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={t(world.description)}
        shapeRendering="crispEdges"
        className="block size-full"
      >
        {layers.map((layer) => (
          <g key={layer.id} className={`w-layer-${layer.id}`}>
            {layer.paths.map(([fill, d]) => (
              <path key={fill} d={d} className={`w-${fill}`} />
            ))}
          </g>
        ))}
      </svg>

      {world.regions.map((region) => (
        <span
          key={region.id}
          aria-hidden="true"
          style={{ left: `${region.labelAt.x}%`, top: `${region.labelAt.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-bg/85 px-1.5 py-0.5 font-mono text-[0.6875rem] text-fg md:text-caption"
        >
          {t(region.label)}
        </span>
      ))}
    </div>
  )
}
