import {
  type FC,
  type PropsWithChildren,
} from 'react'
import {
  ErrorBoundary as ReactErrorBoundary,
  getErrorMessage,
} from 'react-error-boundary'

const ErrorBoundary: FC<PropsWithChildren> = ({
  children,
}) => {
  return (
    <ReactErrorBoundary
      fallbackRender={({
        error,
        // resetErrorBoundary,
      }) => (
        <div role={'alert'}>
          <p>Something went wrong:</p>
          <pre>{getErrorMessage(error)}</pre>
          {/* <button onClick={resetErrorBoundary}>Try again</button> */}
        </div>
      )}
      onError={(error, info) => {
        console.error({
          err: `${error}`,
          info,
        })
      }}
      // onReset={() => {
      //   // reset any state that may have caused the error
      // }}
    >
      {children}
    </ReactErrorBoundary>
  )
}

export default ErrorBoundary
