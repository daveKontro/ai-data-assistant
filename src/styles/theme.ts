import { type Theme } from '@emotion/react'
import {
  lighten,
  transparentize,
} from 'polished'

const palette: Theme['colors']['palette'] = {
  background: '#2b323f',  // grey blue
  primary: '#efede3',  // paper
}

const theme: Theme = {
  font: 'bitcount',
  colors: {
    palette,
    link: {
      main: transparentize(0.4, palette.primary),
      hover: transparentize(0.6, palette.primary),
    },
    button: {
      background: lighten(0.1, palette.background),
      hover: {
        background: lighten(0.2, palette.background),
      },
    },
    error: {
      main: lighten(0.12, 'red'),
    },
  },
  loader: {
    size: '120',
    speed: '2.5',
  },
}

export default theme

