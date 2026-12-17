import type { World } from '../types/content'

export const world: World = {
  description: {
    en: 'Illustration of a small pixel-art world: a library, a small ringed planet, a workshop and a campfire with a cat beside it.',
    pt: 'Ilustração de um pequeno mundo em pixel art: uma biblioteca, um pequeno planeta com anéis, uma oficina e uma fogueira com um gato ao lado.',
  },
  board: {
    label: { en: 'Look at the circuit board', pt: 'Olhar a placa de circuito' },
    at: { x: 92.5, y: 68.8 },
    say: { en: '.-. --. = RG', pt: '.-. --. = RG' },
  },
  tree: {
    label: { en: 'Shake the tree', pt: 'Sacudir a árvore' },
    at: { x: 38.5, y: 57.3 },
    bubbleAt: { x: 22, y: 30 },
    first: { en: 'g ≈ 9.8 m/s²', pt: 'g ≈ 9,8 m/s²' },
    count: { en: 'fruit: {n}', pt: 'frutas: {n}' },
    again: { en: 'again!', pt: 'de novo!' },
  },
  shelf: {
    label: { en: 'Read a book title', pt: 'Ler o título de um livro' },
    at: { x: 26.3, y: 69.3 },
    bubbleAt: { x: 27, y: 17 },
    // Books the author is fond of. Titles only, nothing quoted from them.
    titles: [
      { en: 'Fahrenheit 451', pt: 'Fahrenheit 451' },
      { en: 'The Book Thief', pt: 'A Menina que Roubava Livros' },
      { en: 'Twilight of the Idols', pt: 'Crepúsculo dos Ídolos' },
      { en: 'The Antichrist', pt: 'O Anticristo' },
      { en: 'The Gay Science', pt: 'A Gaia Ciência' },
      { en: 'The World as Will and Representation', pt: 'O Mundo como Vontade e Representação' },
      { en: 'The Little Prince', pt: 'O Pequeno Príncipe' },
      { en: 'White Nights', pt: 'Noites Brancas' },
      { en: 'Crime and Punishment', pt: 'Crime e Castigo' },
      { en: 'Notes from Underground', pt: 'Memórias do Subsolo' },
      { en: 'Don Quixote', pt: 'Dom Quixote' },
    ],
  },
  planet: {
    label: { en: 'Launch a satellite', pt: 'Lançar um satélite' },
    at: { x: 47.9, y: 28.1 },
    bubbleAt: { x: 48, y: 6 },
    // Gravity falls with the square of the distance.
    facts: [
      { en: '2× the distance: 1/4 of the gravity', pt: 'O dobro da distância: 1/4 da gravidade' },
      { en: '3× the distance: 1/9 of the gravity', pt: 'O triplo da distância: 1/9 da gravidade' },
      { en: '4× the distance: 1/16 of the gravity', pt: 'O quádruplo da distância: 1/16 da gravidade' },
    ],
  },
  cat: {
    label: { en: 'Pet the cat', pt: 'Fazer carinho no gato' },
    at: { x: 56.25, y: 70.8 },
    steps: [
      { pose: 'sit', say: { en: 'meow', pt: 'miau' } },
      { pose: 'sleep', say: { en: 'zzz', pt: 'zzz' } },
      { pose: 'sit', say: { en: 'purr', pt: 'ron-ron' } },
    ],
  },
  regions: [
    {
      id: 'library',
      label: { en: 'library', pt: 'biblioteca' },
      labelAt: { x: 17, y: 84 },
      area: { x: 5, y: 37, w: 27, h: 43 },
      text: {
        en: 'Books, slowly. More questions than answers.',
        pt: 'Livros, aos poucos. Mais perguntas do que respostas.',
      },
    },
    {
      id: 'planet',
      label: { en: 'small planet', pt: 'pequeno planeta' },
      labelAt: { x: 48, y: 45 },
      area: { x: 37, y: 8, w: 21, h: 34 },
      text: {
        en: 'Physics, history and sociology: trying to understand how things work, people included.',
        pt: 'Física, história e sociologia: tentar entender como as coisas funcionam, inclusive as pessoas.',
      },
    },
    {
      id: 'workshop',
      label: { en: 'workshop', pt: 'oficina' },
      labelAt: { x: 82, y: 84 },
      area: { x: 65, y: 41, w: 30, h: 34 },
      text: {
        en: 'Code, hardware and ideas in progress.',
        pt: 'Código, hardware e ideias em andamento.',
      },
    },
    {
      id: 'campfire',
      label: { en: 'campfire', pt: 'fogueira' },
      labelAt: { x: 50, y: 91 },
      area: { x: 43, y: 58, w: 16, h: 27 },
      text: {
        en: 'Animals, fruit and wild adventures.',
        pt: 'Animais, frutas e aventuras doidas.',
      },
    },
  ],
}
