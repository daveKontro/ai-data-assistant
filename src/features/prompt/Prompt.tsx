import {
  type FC,
} from 'react'
import {
  useForm,
  useWatch,
} from 'react-hook-form'
import {
  zodResolver,
} from '@hookform/resolvers/zod'
import * as styledPrompt
  from '../../styles/Prompt.styled'
import * as icons
  from '../../styles/Icons.styled'
import Loader from '../../components/Loader'
import useError from '../../hooks/useError'
import {
  useAppSelector,
  useAppDispatch,
} from '../../app/hooks'
import {
  schema,
  type FormValues,
} from './prompt.schema'
import {
  rootNames,
  initialState,
  getText,
  asked,
  clearQuestion,
  clearResponse,
} from './promptSlice'

const Prompt: FC = () => {
  const dispatch = useAppDispatch()

  const prompt = useAppSelector(state => state.prompt)

  const responseErr = useError()

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: {
      errors,
    },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      question: initialState.question,
    },
  })

  const watchQuestion = useWatch({
    control,
    name: rootNames.question,
  })

  const isQuestionInputBlank = (!watchQuestion.trim())

  const isQuestionCurrent = (
    prompt.question === watchQuestion
  )

  const isThereAnError = (errors?.question)

  const willShowResponse =(
    !isQuestionInputBlank &&
    isQuestionCurrent &&
    !isThereAnError
  )

  const onSubmit = (data: FormValues) => {
    dispatch(clearResponse())

    dispatch(asked({
      question: data.question,
    }))

    dispatch(getText({
      question: data.question,
    }))
  }

  const handleReset = () => {
    dispatch(clearQuestion())
    dispatch(clearResponse())

    reset({
      question: initialState.question,
    }, {
      keepFieldsRef: true,
    })
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <styledPrompt.StyledFormContainer>
          <styledPrompt.StyledQuestion
            id={rootNames.question}
            placeholder={'Ask about anime...'}
            title={watchQuestion}
            {...register(rootNames.question)}
          />
          <styledPrompt.StyledButton
            type={'submit'}
            title={'submit question'}
          >
            <icons.StyledSendHorizontal />
          </styledPrompt.StyledButton>
          <styledPrompt.StyledButton
            type={'button'}
            title={'clear question'}
            onClick={() => handleReset()}
          >
            <icons.StyledEraser />
          </styledPrompt.StyledButton>
        </styledPrompt.StyledFormContainer>
        {
          errors.question &&
            <styledPrompt.StyledError>
              {errors.question.message}
            </styledPrompt.StyledError>
        }
        {
          !responseErr.success &&
            <styledPrompt.StyledError>
              {responseErr.msg}
            </styledPrompt.StyledError>
        }
      </form>
      <styledPrompt.StyledResponse>
        <Loader />
        {willShowResponse && prompt.response}
      </styledPrompt.StyledResponse>
    </>
  )
}

export default Prompt
