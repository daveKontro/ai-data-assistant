import type {
  PropsWithChildren,
  ReactElement,
} from 'react'
import {
  render,
  type RenderOptions,
} from '@testing-library/react'
import { Provider } from 'react-redux'
import { ThemeProvider } from '@emotion/react'
import theme from '../styles/theme'
import {
  setupStore,
  type AppStore,
  type RootState,
} from '../app/store'

interface ExtendedRenderOptions extends Omit<
  RenderOptions,
  'queries'
> {
  preloadedState?: Partial<RootState>
  store?: AppStore
}

export const renderWithProviders = (
  ui: ReactElement,
  {
    preloadedState = {},
    store = setupStore(preloadedState),
    ...renderOptions
  }: ExtendedRenderOptions = {}
) => {
  const Wrapper = ({
    children,
  }: PropsWithChildren) => {
    return (
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          {children}
        </ThemeProvider>
      </Provider>
    )
  }

  return {
    store,
    ...render(ui, {
      wrapper: Wrapper,
      ...renderOptions,
    }),
  }
}
