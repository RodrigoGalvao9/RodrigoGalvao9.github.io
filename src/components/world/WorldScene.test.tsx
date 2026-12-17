import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { world } from '../../content/world'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { renderWithProviders } from '../../test/renderWithProviders'
import { WorldScene } from './WorldScene'

beforeEach(() => {
  window.localStorage.clear()
})

/** Everything currently said in the scene's speech bubbles. */
function said() {
  return screen
    .getAllByRole('status')
    .map((bubble) => bubble.textContent)
    .filter(Boolean)
}

function region(id: string) {
  const found = world.regions.find((r) => r.id === id)
  if (!found) throw new Error(`Missing region ${id}`)
  return found
}

describe('WorldScene', () => {
  it.each([
    ['en-US', 'en'],
    ['pt-BR', 'pt'],
  ] as const)('describes the scene and labels the regions in %s', (browser, lang) => {
    mockBrowserLanguages([browser])
    renderWithProviders(<WorldScene />)
    expect(screen.getByRole('img', { name: world.description[lang] })).toBeInTheDocument()
    for (const region of world.regions) {
      expect(screen.getByRole('button', { name: region.label[lang] })).toBeInTheDocument()
    }
  })

  it('shows a region text on press, toggles it off and closes with Escape', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    const library = region('library')
    const button = screen.getByRole('button', { name: library.label.en })

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(library.text.en)).toBeInTheDocument()

    await user.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.queryByText(library.text.en)).not.toBeInTheDocument()

    await user.click(button)
    await user.keyboard('{Escape}')
    expect(screen.queryByText(library.text.en)).not.toBeInTheDocument()
  })

  it('is reachable and operable with the keyboard', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    await user.tab()
    expect(screen.getByRole('button', { name: region('library').label.en })).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(screen.getByText(region('library').text.en)).toBeInTheDocument()
  })
})

describe('the cat', () => {
  const pose = () => (document.querySelector('.w-layer-cat-sleep') ? 'sleep' : 'sit')

  it('sits at first and answers each press, then sleeps, wakes and repeats', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    const cat = screen.getByRole('button', { name: 'Pet the cat' })
    expect(pose()).toBe('sit')
    expect(document.querySelectorAll('[class*="w-layer-cat-"]')).toHaveLength(1)

    await user.click(cat)
    expect(said()).toEqual(['meow'])
    expect(pose()).toBe('sit')

    await user.click(cat)
    expect(said()).toEqual(['zzz'])
    expect(pose()).toBe('sleep')

    await user.click(cat)
    expect(said()).toEqual(['purr'])
    expect(pose()).toBe('sit')

    await user.click(cat)
    expect(said()).toEqual(['meow'])
  })

  it('speaks Portuguese and can be pressed with the keyboard', async () => {
    mockBrowserLanguages(['pt-BR'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    screen.getByRole('button', { name: 'Fazer carinho no gato' }).focus()
    await user.keyboard('{Enter}')
    expect(said()).toEqual(['miau'])
  })

  it('lets the bubble fade after a moment', async () => {
    mockBrowserLanguages(['en-US'])
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime })
    renderWithProviders(<WorldScene />)
    await user.click(screen.getByRole('button', { name: 'Pet the cat' }))
    expect(said()).toEqual(['meow'])
    await act(async () => {
      vi.advanceTimersByTime(3000)
    })
    expect(said()).toEqual([])
    vi.useRealTimers()
  })
})

describe('the fruit tree', () => {
  const hanging = () => document.querySelectorAll('[class*="w-layer-fruit-"]').length
  const fallen = () => document.querySelectorAll('.w-fruit-fall').length

  it('drops one fruit per shake, counts them, and grows them back when bare', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    const tree = screen.getByRole('button', { name: 'Shake the tree' })
    expect(hanging()).toBe(4)
    expect(fallen()).toBe(0)

    await user.click(tree)
    expect(hanging()).toBe(3)
    expect(fallen()).toBe(1)
    expect(said()).toEqual(['g ≈ 9.8 m/s²'])

    await user.click(tree)
    expect(said()).toEqual(['fruit: 2'])
    await user.click(tree)
    await user.click(tree)
    expect(hanging()).toBe(0)
    expect(fallen()).toBe(4)
    expect(said()).toEqual(['fruit: 4'])

    await user.click(tree)
    expect(hanging()).toBe(4)
    expect(fallen()).toBe(0)
    expect(said()).toEqual(['again!'])
  })

  it('speaks Portuguese and works with the keyboard', async () => {
    mockBrowserLanguages(['pt-BR'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    screen.getByRole('button', { name: 'Sacudir a árvore' }).focus()
    await user.keyboard(' ')
    expect(said()).toEqual(['g ≈ 9,8 m/s²'])
  })
})

describe('the circuit board', () => {
  it('spells out what its LED blinks when looked at', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    expect(document.querySelector('.w-layer-led')).not.toBeNull()
    await user.click(screen.getByRole('button', { name: 'Look at the circuit board' }))
    expect(said()).toEqual(['.-. --. = RG'])
  })

  it('is named in Portuguese and works with the keyboard', async () => {
    mockBrowserLanguages(['pt-BR'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    screen.getByRole('button', { name: 'Olhar a placa de circuito' }).focus()
    await user.keyboard('{Enter}')
    expect(said()).toEqual(['.-. --. = RG'])
  })
})

describe('the planet', () => {
  const satellite = () => document.querySelector('.w-layer-satellite')

  it('has no satellite until pressed, then launches one and says each line in turn', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    expect(satellite()).toBeNull()
    const launch = screen.getByRole('button', { name: 'Launch a satellite' })
    await user.click(launch)
    expect(satellite()).not.toBeNull()
    expect(said()).toEqual(['2× the distance: 1/4 of the gravity'])
    await user.click(launch)
    expect(said()).toEqual(['3× the distance: 1/9 of the gravity'])
    await user.click(launch)
    expect(said()).toEqual(['4× the distance: 1/16 of the gravity'])
    await user.click(launch)
    expect(said()).toEqual(['2× the distance: 1/4 of the gravity'])
    expect(document.querySelectorAll('.w-layer-satellite')).toHaveLength(1)
  })

  it('is named in Portuguese and works with the keyboard', async () => {
    mockBrowserLanguages(['pt-BR'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    screen.getByRole('button', { name: 'Lançar um satélite' }).focus()
    await user.keyboard('{Enter}')
    expect(said()).toEqual(['O dobro da distância: 1/4 da gravidade'])
    expect(satellite()).not.toBeNull()
  })

  it('tells the inverse-square law truthfully', () => {
    const ratios = [4, 9, 16]
    world.planet.facts.forEach((fact, index) => {
      expect(fact.en).toContain(`1/${ratios[index]}`)
      expect(fact.pt).toContain(`1/${ratios[index]}`)
      expect(fact.en).toContain(`${index + 2}×`)
    })
  })
})

describe('the bookshelf', () => {
  it('names one book per press, in order, and starts over after the last', async () => {
    mockBrowserLanguages(['en-US'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    const shelf = screen.getByRole('button', { name: 'Read a book title' })
    for (const title of world.shelf.titles) {
      await user.click(shelf)
      expect(said()).toEqual([title.en])
    }
    await user.click(shelf)
    expect(said()).toEqual([world.shelf.titles[0]?.en])
  })

  it('speaks Portuguese and works with the keyboard', async () => {
    mockBrowserLanguages(['pt-BR'])
    const user = userEvent.setup()
    renderWithProviders(<WorldScene />)
    screen.getByRole('button', { name: 'Ler o título de um livro' }).focus()
    await user.keyboard('{Enter}')
    expect(said()).toEqual(['Fahrenheit 451'])
    await user.keyboard('{Enter}')
    expect(said()).toEqual(['A Menina que Roubava Livros'])
  })

  it('has only titles: short, one line each, with no repeats', () => {
    const titles = world.shelf.titles.map((title) => title.en)
    expect(new Set(titles).size).toBe(titles.length)
    for (const { en, pt } of world.shelf.titles) {
      expect(en.length).toBeLessThanOrEqual(40)
      expect(pt.length).toBeLessThanOrEqual(40)
      expect(`${en}${pt}`).not.toMatch(/[\n"“”]/)
    }
  })
})
