import {
  type FC,
  type PropsWithChildren,
} from 'react'
import {
  ErrorBoundary as ReactErrorBoundary,
  getErrorMessage,
} from 'react-error-boundary'
import { StyledWrapper } from '../styles/ErrorBoundary.styled'
import { useAppDispatch } from '../app/hooks'
import {
  clearQuestion,
  clearResponse,
} from '../features/prompt/promptSlice'

// catches errors thrown while rendering its child 
// components (including in their effects) and 
// displays a fallback...does not catch errors in 
// event handlers or async code

const ErrorBoundary: FC<PropsWithChildren> = ({
  children,
}) => {
  const dispatch = useAppDispatch()

  return (
    <ReactErrorBoundary
      onReset={() => {
        dispatch(clearQuestion())
        dispatch(clearResponse())
      }}
      fallbackRender={({ error, resetErrorBoundary }) => (
        <StyledWrapper
          role={'alert'}
        >
          <p>Something went wrong:</p>
          <pre>{getErrorMessage(error) ?? 'Unknown error'}</pre>
          <button type={'button'} onClick={resetErrorBoundary}>
            Try again
          </button>
        </StyledWrapper>
      )}
      onError={(error, info) => {
        console.error(
          '[ErrorBoundary]',
          error,
          info.componentStack
        )
      }}
    >
      {children}
    </ReactErrorBoundary>
  )
}

export default ErrorBoundary
