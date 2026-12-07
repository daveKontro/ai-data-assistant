import { type FC } from 'react'
import { ThemeProvider } from '@emotion/react'
import {
  ApolloProvider,
} from '@apollo/client/react'
import GlobalStyles from '../styles/Global'
import theme from '../styles/theme'
import ErrorBoundary from './ErrorBoundary'
import * as app from '../styles/App.styled'
import client from '../utilities/apolloClient'
import Link from './Link'
import Prompt from '../features/prompt/Prompt'

const App: FC = () => {
  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        <ErrorBoundary>
          <GlobalStyles />
          <app.StyledContainer>
            <app.StyledHeader>
              <app.StyledTitle>AI Data Assistant (ADA)</app.StyledTitle>
              <app.StyledSubTitle>Talk directly to any API</app.StyledSubTitle>
              <app.StyledSubTitle>Ask ADA a question below</app.StyledSubTitle>
              <app.StyledSubTitle>
                <>(Demo of ADA + </>
                <Link url={'https://anilist.co/graphiql'}>
                  <>anilist.co/graphiql</>
                </Link>
                <>)</>
              </app.StyledSubTitle>
            </app.StyledHeader>
            <app.StyledSection>
              <Prompt />
            </app.StyledSection>
          </app.StyledContainer>
        </ErrorBoundary>
      </ThemeProvider>
    </ApolloProvider>
  )
}

export default App
