import {
  configureStore,
  combineReducers,
} from '@reduxjs/toolkit'
import promptReducer from '../features/prompt/promptSlice'

// NOTE 🚨 about immutableCheck and serializableCheck
// ignore methods: do not use, it's NOT ok to ignore
// anything, it's NOT okay to to-do and "come back
// later", fix the issue at the use case not here

const allReducers = {
  // NOTE pls organize alphabetically
  // app: no app reducer... be more granular,
  prompt: promptReducer,
}

const rootReducer = combineReducers(allReducers)
export type RootState = ReturnType<typeof rootReducer>

export const setupStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
      // https://redux-toolkit.js.org/api/getDefaultMiddleware
      // also click "API Reference" (above link, right sidebar)
      thunk: true,
      immutableCheck: {  // see 🚨 above
        warnAfter: 250,
      },
      serializableCheck: {  // see 🚨 above
        warnAfter: 250,
      },
      actionCreatorCheck: true,
    }),
  })
}

const store = setupStore()

export default store
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']
