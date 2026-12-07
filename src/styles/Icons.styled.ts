import styled from '@emotion/styled'
import {
  LuEraser,
  LuSendHorizontal,
} from 'react-icons/lu'

export const StyledSendHorizontal = styled(LuSendHorizontal)`
  color: ${({ theme }) => theme.colors.palette.primary};
`

export const StyledEraser = styled(LuEraser)`
  color: ${({ theme }) => theme.colors.palette.primary};
`
