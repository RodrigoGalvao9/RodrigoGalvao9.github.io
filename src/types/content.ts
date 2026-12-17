export type Language = 'pt' | 'en'

export const LANGUAGES: readonly Language[] = ['pt', 'en']

/**
 * A value that exists in every supported language. Content files use it so a
 * missing translation is a compile-time error, not a blank spot on the page.
 */
export type Localized<T> = Record<Language, T>

// ---------------------------------------------------------------------------
// Content shapes. The data lives in src/content/*.ts; components only render it.
// ---------------------------------------------------------------------------

export interface Profile {
  name: string
  title: Localized<string>
  location: Localized<string>
  hero: {
    tagline: Localized<string>
    /** A line of the author's own, shown under the illustrated world. */
    quote: Localized<string>
    summary: Localized<string>
  }
  /** One entry per paragraph. */
  about: Localized<string[]>
  contact: {
    pitch: Localized<string>
  }
  links: {
    github: string
    linkedin: string
    /** Optional: remove it to hide the address from the site. */
    email?: string
  }
}

export interface StackGroup {
  id: string
  title: Localized<string>
  items: readonly string[]
}

export interface ProjectLink {
  /** Short name of the repository, e.g. "API" or "Frontend". */
  label: string
  url: string
}

export interface ProjectFacet {
  label: string
  text: string
}

export interface ProjectImage {
  /** Path inside public/ or an imported asset URL. */
  src: string
  alt: Localized<string>
}

export interface Project {
  id: string
  name: string
  /** Featured projects get the large editorial treatment. */
  featured: boolean
  status?: Localized<string>
  summary: Localized<string>
  tech: readonly string[]
  facets: Localized<ProjectFacet[]>
  repositories: readonly ProjectLink[]
  /** Live demo, when one is published. */
  demo?: string
  /** Screenshot; the UI shows a neutral frame while it is missing. */
  image?: ProjectImage
}

/** 'YYYY-MM' or 'YYYY'. A null end means the period is still going. */
export interface Period {
  start: string
  end: string | null
}

export interface ExperienceEntry {
  id: string
  organization: string
  role: Localized<string>
  period: Period
  highlights: Localized<string[]>
}

export interface EducationEntry {
  id: string
  institution: Localized<string>
  degree: Localized<string>
  period: Period
  /** For a degree in progress, the period's end is the expected conclusion. */
  inProgress: boolean
}

export interface Certification {
  id: string
  name: Localized<string>
  description?: Localized<string>
}

export interface SpokenLanguage {
  id: string
  name: Localized<string>
  level: Localized<string>
}

export type WorldRegionId = 'library' | 'planet' | 'workshop' | 'campfire'

export interface WorldRegion {
  id: WorldRegionId
  label: Localized<string>
  /** Where the label sits, in percent of the scene box. */
  labelAt: { x: number; y: number }
  /** Clickable box, in percent of the scene box. */
  area: { x: number; y: number; w: number; h: number }
  text: Localized<string>
}

export type CatPose = 'sit' | 'sleep'

export interface CatStep {
  pose: CatPose
  say: Localized<string>
}

export interface World {
  board: {
    label: Localized<string>
    /** Where the circuit board is, in percent of the scene box. */
    at: { x: number; y: number }
    /** What the blinking LED says, written out. */
    say: Localized<string>
  }
  tree: {
    label: Localized<string>
    /** Where the crown is, in percent of the scene box. */
    at: { x: number; y: number }
    /** Where its speech bubble sits: the sky beside it, clear of the labels. */
    bubbleAt: { x: number; y: number }
    /** Said when the first fruit of a round falls. */
    first: Localized<string>
    /** Said for the other fruit; `{n}` becomes the number on the ground. */
    count: Localized<string>
    /** Said when the tree is bare and grows its fruit back. */
    again: Localized<string>
  }
  shelf: {
    label: Localized<string>
    /** Where the stack of books is, in percent of the scene box. */
    at: { x: number; y: number }
    /** Where the title appears: the sky above the library. */
    bubbleAt: { x: number; y: number }
    /** Titles only, one per press, in order and repeating. */
    titles: readonly Localized<string>[]
  }
  planet: {
    label: Localized<string>
    /** Where the planet is, in percent of the scene box. */
    at: { x: number; y: number }
    /** Where the speech bubble sits: the sky above it. */
    bubbleAt: { x: number; y: number }
    /** One true line per press, repeating; the satellite appears on the first. */
    facts: readonly Localized<string>[]
  }
  cat: {
    /** Names the button, so it says what pressing it does. */
    label: Localized<string>
    /** Where the cat is, in percent of the scene box. */
    at: { x: number; y: number }
    /** One step per press, repeating. */
    steps: readonly CatStep[]
  }
  /** Describes the whole illustration for assistive technology. */
  description: Localized<string>
  regions: readonly WorldRegion[]
}
