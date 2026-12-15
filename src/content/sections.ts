/** Page sections in the order they appear, also used as anchors (#about...). */
export const sectionIds = ['about', 'stack', 'projects', 'experience', 'contact'] as const

export type SectionId = (typeof sectionIds)[number]
