import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import {
  minorSpacing,
  minorFont,
} from './App.styled'

const fadeIn = keyframes`
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
`

export const StyledFormContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: ${minorSpacing};
  align-items: center;
  justify-content: start;
`

export const StyledQuestion = styled.input`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem 0.2rem 0.2rem 1rem;
  margin: 1px;
  font-family: ${({ theme }) => theme.font};
  font-size: ${minorFont};
  color: ${({ theme }) => theme.colors.palette.primary};
  background-color: ${({ theme }) => theme.colors.palette.background};
  border: 1px solid ${({ theme }) => theme.colors.palette.primary};
  border-radius: 0.4rem;

  &:hover {
    outline: none;
    box-shadow: none;
  }

  &:focus {
    margin: 0;
    outline: none;
    border: 2px solid ${({ theme }) => theme.colors.palette.primary};
  }
`

export const StyledButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.2rem;
  height: 2.2rem;
  padding: 0.2rem 0.4rem;
  font-family: ${({ theme }) => theme.font};
  font-size: ${minorFont};
  color: ${({ theme }) => theme.colors.palette.primary};
  background-color:
    ${({ theme }) => theme.colors.button.background};
  border: none;
  border-radius: 0.4rem;
  transition: transform 0.1s ease-in-out;

  &:active {
    transform: scale(0.90);
  }

  &:hover {
    background-color: 
      ${({ theme }) => theme.colors.button.hover.background};
  }
`

export const StyledError = styled.div`
  font-size: ${minorFont};
  color: ${({ theme }) => theme.colors.error.main};
`

export const StyledResponse = styled.div`
  font-size: ${minorFont};
  white-space: pre-wrap;
  animation: 3s ${fadeIn} ease;
`
