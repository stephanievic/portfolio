import { useLang } from '../../i18n'

interface MarqueeProps {
  items: string[]
  label: string
  className?: string
  /** Faixa clara decorativa: só visual, escondida de leitores de tela, rola no sentido contrário. */
  decorative?: boolean
}

/** Faixa em loop. A lista é repetida só visualmente (a cópia fica oculta para leitores de tela). */
export function Marquee({ items, label, className = '', decorative = false }: MarqueeProps) {
  const { t } = useLang()
  const light = decorative

  const list = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`t-label m-0 flex list-none items-center p-0 font-medium whitespace-nowrap ${
        light ? 'text-clay' : 'text-paper'
      }`}
    >
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-6 pr-6">
          {t(item)}
          <span
            aria-hidden="true"
            className={`text-sm leading-4 ${light ? 'text-[#c98a74]' : 'text-clay-light'}`}
          >
            ✱
          </span>
        </li>
      ))}
    </ul>
  )

  const track = (
    <div className={`marquee-track ${light ? 'marquee-track-rev' : ''}`}>
      {list(decorative)}
      {list(true)}
    </div>
  )

  if (decorative) {
    return (
      <div aria-hidden="true" className="areas-light">
        {track}
      </div>
    )
  }

  return (
    <div role="region" aria-label={t(label)} className={`marquee ${className}`}>
      {track}
    </div>
  )
}
