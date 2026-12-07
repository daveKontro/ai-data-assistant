import {
  type FC,
  type PropsWithChildren,
} from 'react'
import * as app from '../styles/App.styled'

const Link: FC<
  PropsWithChildren<{
    url: string,
  }>
> = ({
  url,
  children,
}) => {
  return (
    <app.StyledLink
      href={url}
      rel={'noopener noreferrer'}
      target={'_blank'}
    >
      {children}
    </app.StyledLink>
  )
}

export default Link
