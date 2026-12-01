import { useState, type KeyboardEvent } from 'react'
import { T, useLang } from '../../i18n'
import { ChevronLeft, ChevronRight } from '../ui/icons'

export interface GalleryShot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

/** Galeria de interfaces: uma tela inteira por vez, com legenda, pontos, setas e teclado. */
export function ScreenGallery({ label, shots }: { label: string; shots: GalleryShot[] }) {
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  const last = shots.length - 1
  const go = (next: number) => setIndex(Math.min(last, Math.max(0, next)))

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') go(index - 1)
    else if (e.key === 'ArrowRight') go(index + 1)
  }

  return (
    <div
      className="sol-carousel pb-14"
      role="group"
      aria-roledescription="carrossel"
      aria-label={t(label)}
      onKeyDown={onKeyDown}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-[460ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
          aria-live="polite"
        >
          {shots.map((shot, i) => {
            const active = i === index
            return (
              <div
                key={shot.src}
                className="min-w-0 flex-[0_0_100%]"
                role="group"
                aria-roledescription="slide"
                aria-label={t(`${i + 1} de ${shots.length}`)}
                aria-hidden={!active}
                inert={!active}
              >
                <figure className="m-0">
                  <div
                    className="onda-media"
                    tabIndex={active ? 0 : -1}
                    role="group"
                    aria-label={t('Imagem com rolagem horizontal')}
                  >
                    <img
                      src={shot.src}
                      alt={t(shot.alt)}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      className="block h-auto w-full rounded-card border border-line bg-white"
                    />
                  </div>
                  <p className="sol-hint" aria-hidden="true">
                    <T>Deslize para ver a tela completa →</T>
                  </p>
                  <figcaption className="mt-3 mb-0 text-sm leading-5 text-graphite-muted">
                    <T>{shot.caption}</T>
                  </figcaption>
                </figure>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center" role="group" aria-label={t('Escolher interface')}>
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              className="inline-flex h-11 cursor-pointer items-center border-0 bg-transparent px-2"
              aria-label={t(`Ir para: Interface ${i + 1}`)}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            >
              <span
                className="block h-2 rounded-full transition-[width,background-color] duration-300"
                style={{
                  width: i === index ? 32 : 8,
                  background: i === index ? 'var(--color-clay)' : 'var(--color-line-strong)',
                }}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="min-w-12 text-right text-sm leading-5 font-medium text-graphite-muted tabular-nums"
          >
            {`${index + 1} / ${shots.length}`}
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label={t('Interface anterior')}
            aria-disabled={index === 0}
            style={{ opacity: index === 0 ? 0.4 : 1 }}
            onClick={() => go(index - 1)}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label={t('Próxima interface')}
            aria-disabled={index === last}
            style={{ opacity: index === last ? 0.4 : 1 }}
            onClick={() => go(index + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}
