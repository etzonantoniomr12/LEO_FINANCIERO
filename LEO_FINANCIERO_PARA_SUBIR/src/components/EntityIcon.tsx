import type { CategoryKind } from '../domain/models'

export function EntityIcon({ icon, name, kind, className = '', loading }: { icon?: string; name: string; kind?: CategoryKind | 'fund' | 'transfer'; className?: string; loading?: 'lazy' }) {
  const resolved = icon || inferIcon(name, kind)
  return <span className={`entity-icon ${className}`} aria-hidden="true">{resolved.startsWith('/') ? <img src={publicAsset(resolved)} alt="" loading={loading} /> : resolved}</span>
}

export function publicAsset(path: string) {
  return path.startsWith('/') ? `${import.meta.env.BASE_URL}${path.slice(1)}` : path
}

export function inferIcon(name: string, kind?: CategoryKind | 'fund' | 'transfer') {
  const normalized = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')
  const brands: Array<[string, string]> = [
    ['interbank', '/icons/logo_interbank.png'], ['bcp', '/icons/logo_bcp.png'], ['yape', '/icons/logo_yape.png'], ['bbva', '/icons/logo_bbva.png'],
    ['bitel', '/icons/logo_bitel.png'], ['movistar', '/icons/logo_movistar.png'], ['claro', '/icons/logo_claro.png'], ['chatgpt', '/icons/logo_chatgpt.jpg'],
    ['apple music', '/icons/logo_apple_music.jpg'], ['apple', '/icons/logo_apple.png'], ['afp integra', '/icons/logo_afp_integra.jpg'],
  ]
  const brand = brands.find(([term]) => normalized.includes(term))
  if (brand) return brand[1]
  if (normalized.includes('desayuno')) return '🥐'
  if (normalized.includes('almuerzo')) return '🍛'
  if (normalized.includes('cena')) return '🌙'
  if (normalized.includes('alimenta') || normalized.includes('comida')) return '🍽️'
  if (normalized.includes('salida')) return '🎉'
  if (normalized.includes('electron') || normalized.includes('audifono')) return '🎧'
  if (normalized.includes('sueldo') || normalized.includes('salario')) return '💼'
  if (kind === 'transfer') return '↔'
  if (kind === 'income') return '↓'
  if (kind === 'expense') return '↑'
  return kind === 'fund' ? '🏦' : '◇'
}
