import { render, screen } from '@testing-library/react'
import App from './App'
import { ThemeProvider } from './theme/ThemeProvider'

describe('App', () => {
  it('renders the name and the professional title', () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    )
    expect(
      screen.getByRole('heading', { level: 1, name: 'Rodrigo Galvão' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Software Engineer / AI Engineer')).toBeInTheDocument()
  })

  it('exposes an accessible theme toggle', () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    )
    expect(screen.getByRole('button', { name: /switch to .* theme/i })).toBeInTheDocument()
  })
})
