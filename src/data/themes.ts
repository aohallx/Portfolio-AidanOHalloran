export type ThemeId = 'sage' | 'gold' | 'ocean'

export type ThemeOption = {
  id: ThemeId
  label: string
  description: string
}

export const THEME_STORAGE_KEY = 'portfolio-theme'

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ocean',
    label: 'Ocean',
    description: 'Teal ocean (default)',
  },
  {
    id: 'sage',
    label: 'Sage',
    description: 'Soft sage green',
  },
  {
    id: 'gold',
    label: 'Gold',
    description: 'Warm gold gradient',
  },
]

export const DEFAULT_THEME: ThemeId = 'ocean'

export function isThemeId(value: string | null): value is ThemeId {
  return value === 'sage' || value === 'gold' || value === 'ocean'
}
