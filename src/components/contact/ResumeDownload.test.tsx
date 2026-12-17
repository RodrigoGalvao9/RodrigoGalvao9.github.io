import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { mockBrowserLanguages } from '../../test/browserLanguages'
import { Providers } from '../../test/Providers'
import type { ResumeFile } from '../../lib/resume'
import { ResumeDownload } from './ResumeDownload'

const en: ResumeFile = { language: 'en', format: 'pdf', url: '/x/en.pdf' }
const pt: ResumeFile = { language: 'pt', format: 'docx', url: '/x/pt.docx' }

beforeEach(() => {
  window.localStorage.clear()
})

function renderWith(files: ResumeFile[], browser: string) {
  mockBrowserLanguages([browser])
  return render(<ResumeDownload files={files} />, { wrapper: Providers })
}

describe('ResumeDownload', () => {
  it('renders nothing without files', () => {
    const { container } = renderWith([], 'en-US')
    expect(container).toBeEmptyDOMElement()
  })

  it('links the English file with a clear download name in English', () => {
    renderWith([en, pt], 'en-US')
    const link = screen.getByRole('link', { name: 'Download résumé (PDF)' })
    expect(link).toHaveAttribute('href', '/x/en.pdf')
    expect(link).toHaveAttribute('download', 'Rodrigo_Galvao_Resume_EN.pdf')
    expect(screen.queryByText(/only/i)).not.toBeInTheDocument()
  })

  it('links the Portuguese file in Portuguese', () => {
    renderWith([en, pt], 'pt-BR')
    const link = screen.getByRole('link', { name: 'Baixar currículo (DOCX)' })
    expect(link).toHaveAttribute('href', '/x/pt.docx')
    expect(link).toHaveAttribute('download', 'Rodrigo_Galvao_Curriculo_PT.docx')
  })

  it('offers the other language, and says so, when this one is missing', () => {
    renderWith([en], 'pt-BR')
    expect(screen.getByRole('link', { name: 'Baixar currículo (PDF)' })).toHaveAttribute(
      'href',
      '/x/en.pdf',
    )
    expect(screen.getByText('Disponível apenas em inglês.')).toBeInTheDocument()
  })
})
