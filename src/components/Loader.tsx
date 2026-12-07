import { type FC } from 'react'
import {
  useTheme,
  type Theme,
} from '@emotion/react'
import { useAppSelector } from '../app/hooks'
import { mirage } from 'ldrs'

mirage.register()

const Loader: FC = () => {
  const prompt = useAppSelector(state => state.prompt)

  const theme: Theme = useTheme()

  return (
    <>
      {
        prompt.loading &&
          <l-mirage
            size={theme.loader.size}
            speed={theme.loader.speed}
            color={theme.colors.palette.primary}
          />
      }
    </>
  )
}

export default Loader
