import '@emotion/react'

declare module '@emotion/react' {
  export interface Theme {
    font: string,
    colors: {
      palette: {
        background: string,
        primary: string,
      },
      link: {
        main: string,
        hover: string,
      },
      button: {
        background: string,
        hover: {
          background: string,
        },
      },
      error: {
        main: string,
      },
    },
    loader: {
      size: string,
      speed: string,
    },
  }
}
