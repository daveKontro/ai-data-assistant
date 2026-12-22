import { type FC } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useAppSelector } from '../app/hooks'
import {
  initialState,
} from '../features/prompt/promptSlice'
import {
  renderWithProviders,
} from '../utilities/test'
import ErrorBoundary from './ErrorBoundary'

const badState = {
  prompt: {
    ...initialState,
    question: 'some question',
    response: 'bad response',
  },
}

// throws for as long as the store holds a response
const Child: FC = () => {
  const { response } = useAppSelector(state => state.prompt)

  if (response) {  // reminder: '' is falsy
    throw new Error(response)
  }

  return <p>everything is fine</p>
}

const ThrowsNonError: FC = () => {
  const notAnError: unknown = undefined

  throw notAnError
}

describe('ErrorBoundary', () => {
  let consoleError: jest.SpyInstance

  beforeEach(() => {
    // caught errors are logged,
    // keeps test output clean
    consoleError = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {})
  })

  afterEach(() => {
    consoleError.mockRestore()
  })

  test('renders children when nothing throws', () => {
    renderWithProviders(
      <ErrorBoundary><Child /></ErrorBoundary>
    )

    expect(screen.getByText('everything is fine')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('displays fallback and logs when a child throws', () => {
    renderWithProviders(
      <ErrorBoundary><Child /></ErrorBoundary>,
      { preloadedState: badState }
    )

    expect(screen.getByRole('alert')).toHaveTextContent('bad response')
    expect(screen.queryByText('everything is fine')).not.toBeInTheDocument()
    expect(consoleError).toHaveBeenCalledWith(
      '[ErrorBoundary]',
      expect.objectContaining({ message: 'bad response' }),
      expect.stringContaining('Child')
    )
  })

  test('displays default message when there is no error message', () => {
    renderWithProviders(
      <ErrorBoundary><ThrowsNonError /></ErrorBoundary>
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Unknown error')
  })

  test('clears prompt state and recovers on try again', async () => {
    const user = userEvent.setup()

    const { store } = renderWithProviders(
      <ErrorBoundary><Child /></ErrorBoundary>,
      { preloadedState: badState }
    )

    await user.click(
      screen.getByRole('button', { name: 'Try again' })
    )

    expect(screen.getByText('everything is fine')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(store.getState().prompt).toEqual(initialState)
  })
})
