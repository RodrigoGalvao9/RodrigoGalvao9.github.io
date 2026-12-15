import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the name and the professional title', () => {
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Rodrigo Galvão' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Software Engineer / AI Engineer')).toBeInTheDocument()
  })
})
