import { profile } from './profile'
import type { Localized } from '../types/content'

/** Public address of the site; must match the canonical link in index.html. */
export const SITE_URL = 'https://rodrigogalvao9.github.io/'

export const siteTitle: Localized<string> = {
  en: `${profile.name} · ${profile.title.en}`,
  pt: `${profile.name} · ${profile.title.pt}`,
}

export const siteDescription: Localized<string> = profile.hero.summary
