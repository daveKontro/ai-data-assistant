import { initialState } from '../features/prompt/promptSlice'
import { useAppSelector } from '../app/hooks'

const useError = () => {
  const {
    error,
  } = useAppSelector(state => state.prompt)

  const responseErr = {
    success: (error === initialState.error),
    msg: error,
  }

  return responseErr
}

export default useError
