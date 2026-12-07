import { screen } from '@testing-library/react'
import {
  renderWithProviders,
} from '../utilities/test'
import App from './App'

test('renders title', () => {
  renderWithProviders(<App />,  {
    preloadedState: {
      prompt: {
        loading: false,
        response: '',
        error: '',
        question: '',
      },
    },
  })

  const text = 'AI Data Assistant (ADA)'

  expect(screen).toMatchSnapshot()
  expect(screen.getByText(text)).toBeInTheDocument()
})
