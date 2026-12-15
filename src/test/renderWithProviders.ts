import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { Providers } from './Providers'

export function renderWithProviders(ui: ReactElement) {
  return render(ui, { wrapper: Providers })
}
