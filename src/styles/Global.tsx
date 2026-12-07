import { FC } from 'react'
import { Global, css } from '@emotion/react'
import Bitcount from '../fonts/BitcountSingle.woff2'

const GlobalStyles: FC = () => {
  return (
    <Global
      styles={(theme) => css`
        @font-face {
          font-family: '${theme.font}';
          src: url('${Bitcount}') format('woff2');
        }

        body {
          min-height: 100dvh;
          margin: 0;
          font-family: '${theme.font}', sans-serif;
          background-color: ${theme.colors.palette.background};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}
    />
  )
}

export default GlobalStyles
