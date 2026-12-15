import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renderiza o nome e o título profissional', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Rodrigo Galvão' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Software Engineer / AI Engineer')).toBeInTheDocument()
  })
})
