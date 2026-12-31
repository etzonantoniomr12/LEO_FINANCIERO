import { useRef } from 'react'
import { EntityIcon } from './EntityIcon'

const groups = [
  { name: 'Fondos e ingresos', icons: ['🏦', '💳', '💵', '👛', '/icons/logo_bcp.png', '/icons/logo_interbank.png', '/icons/logo_yape.png', '/icons/logo_bbva.png', '/icons/logo_afp_integra.jpg', '💼', '✨'] },
  { name: 'Música, video y streaming', icons: ['/icons/logo_spotify.svg', '/icons/logo_youtube.svg', '/icons/logo_apple_music.jpg', '/icons/logo_crunchyroll.svg', '/icons/logo_disneyplus.png', '▶️'] },
  { name: 'Telefonía', icons: ['/icons/logo_claro.png', '/icons/logo_bitel.png', '/icons/logo_movistar.png', '📱'] },
  { name: 'IA, software y tecnología', icons: ['/icons/logo_chatgpt.jpg', '/icons/logo_claude.svg', '/icons/logo_googlegemini.svg', '/icons/logo_civil3d.png', '/icons/logo_apple.png', '🎧'] },
  { name: 'Comida y bebidas', icons: ['🍽️', '🥐', '🍛', '🌙', '🍪', '🍬', '☕'] },
  { name: 'Compras, regalos y hogar', icons: ['👕', '/icons/perfume.svg', '🎁', '🏠', '🎉'] },
  { name: 'Transporte', icons: ['🚆', '✈️', '🚗', '🛻', '🚕'] },
]

const iconNumbers = new Map(groups.flatMap(({ icons }) => icons).map((icon, index) => [icon, index + 1]))

export function IconPicker({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const details = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)

  const close = () => {
    if (details.current) details.current.open = false
    trigger.current?.focus()
  }
  const selected = iconNumbers.get(value)

  return (
    <details ref={details} className="icon-picker" onKeyDown={(event) => {
      if (event.key === 'Escape' && details.current?.open) {
        event.preventDefault()
        close()
      }
    }}>
      <summary ref={trigger} aria-label={label}>
        <EntityIcon icon={value} name="" />
        <span>{label}<small>{selected ? `Icono ${selected}` : 'Icono actual'}</small></span>
      </summary>
      <div className="icon-picker-panel">
        {groups.map(({ name, icons }) => (
          <div role="group" aria-label={name} className="icon-picker-group" key={name}>
            <span>{name}</span>
            <div className="icon-picker-grid">
              {icons.map((icon) => (
                <button key={icon} type="button" aria-pressed={icon === value} onClick={() => {
                  onChange(icon)
                  close()
                }}>
                  <EntityIcon icon={icon} name="" className="icon-picker-preview" loading="lazy" />
                  <span>Icono {iconNumbers.get(icon)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </details>
  )
}
