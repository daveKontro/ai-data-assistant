import type {
  PropsWithChildren,
  ReactElement,
} from 'react'
import {
  render,
  type RenderOptions,
} from '@testing-library/react'
import { Provider } from 'react-redux'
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
        {children}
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
