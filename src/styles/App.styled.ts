import styled from '@emotion/styled'

const majorSpacing: string = '2.8rem'
export const minorSpacing: string = '0.8rem'

const majorFont: string = '3rem'
export const minorFont: string = '2rem'

export const StyledContainer = styled.div`
  position: relative;
  top: ${majorSpacing};
  display: flex;
  flex-direction: column;
  gap: ${majorSpacing};
  align-items: center;
  justify-content: center;
  font-size: max(1rem, 18px);
  color: ${({ theme }) => theme.colors.palette.primary};
  background-color: ${({ theme }) => theme.colors.palette.background};
  /* min-height: 100vh; */  /* remove: position & top */
`

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${minorSpacing};
  align-items: center;
  justify-content: center;
`

export const StyledTitle = styled.div`
  font-size: ${majorFont};
`

export const StyledSubTitle = styled.div`
  font-size: ${minorFont};
`

export const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${minorSpacing};
  width: 60%;
`

export const StyledLink = styled.a`
  color: ${({ theme }) => theme.colors.link.main};
  transition: 0.3s;

  &:hover {
    color: ${({ theme }) => theme.colors.link.hover};
  }
`
