import type { World } from '../types/content'

export const world: World = {
  description: {
    en: 'Illustration of a small pixel-art world: a library, a small ringed planet, a workshop and a campfire with a cat beside it.',
    pt: 'Ilustração de um pequeno mundo em pixel art: uma biblioteca, um pequeno planeta com anéis, uma oficina e uma fogueira com um gato ao lado.',
  },
  regions: [
    {
      id: 'library',
      label: { en: 'library', pt: 'biblioteca' },
      labelAt: { x: 17, y: 84 },
    },
    {
      id: 'planet',
      label: { en: 'small planet', pt: 'pequeno planeta' },
      labelAt: { x: 48, y: 45 },
    },
    {
      id: 'workshop',
      label: { en: 'workshop', pt: 'oficina' },
      labelAt: { x: 82, y: 84 },
    },
    {
      id: 'campfire',
      label: { en: 'campfire', pt: 'fogueira' },
      labelAt: { x: 50, y: 91 },
    },
  ],
}
