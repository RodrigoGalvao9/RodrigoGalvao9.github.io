import { describe, expect, it } from 'vitest'
import { parseResumeFiles, pickResume, type ResumeFile } from './resume'

const file = (language: 'en' | 'pt', format: 'pdf' | 'docx'): ResumeFile => ({
  language,
  format,
  url: `/assets/${language}.${format}`,
})

describe('parseResumeFiles', () => {
  it('reads language and format from the file name and ignores everything else', () => {
    const files = parseResumeFiles({
      '../assets/resume/resume.en.pdf': '/a/en.pdf',
      '../assets/resume/resume.pt.docx': '/a/pt.docx',
      '../assets/resume/notes.txt': '/a/notes.txt',
    })
    expect(files).toEqual([
      { language: 'en', format: 'pdf', url: '/a/en.pdf' },
      { language: 'pt', format: 'docx', url: '/a/pt.docx' },
    ])
  })

  it('returns nothing for an empty folder', () => {
    expect(parseResumeFiles({})).toEqual([])
  })
})

describe('pickResume', () => {
  it('returns the file in the site language', () => {
    const files = [file('en', 'pdf'), file('pt', 'pdf')]
    expect(pickResume(files, 'pt')).toEqual({ file: file('pt', 'pdf'), fallback: false })
  })

  it('prefers the PDF over a Word file', () => {
    const files = [file('en', 'docx'), file('en', 'pdf')]
    expect(pickResume(files, 'en')?.file.format).toBe('pdf')
  })

  it('uses a Word file when it is the only one', () => {
    expect(pickResume([file('en', 'docx')], 'en')?.file.format).toBe('docx')
  })

  it('falls back to the other language and says so', () => {
    expect(pickResume([file('en', 'pdf')], 'pt')).toEqual({
      file: file('en', 'pdf'),
      fallback: true,
    })
  })

  it('returns null when there are no files', () => {
    expect(pickResume([], 'en')).toBeNull()
  })
})
