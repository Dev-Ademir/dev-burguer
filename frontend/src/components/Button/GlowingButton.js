import styled, { keyframes } from 'styled-components';

const faultyFlicker = keyframes`
  0%, 2% { opacity: 0.1; }
  4%, 19% { opacity: 0.5; }
  21% { opacity: 0.1; }
  23%, 80% { opacity: 1; }
  83% { opacity: 0.4; }
  87%, 100% { opacity: 1; }
`;

const textFlicker = keyframes`
  0% { opacity: 0.1; }
  2% { opacity: 1; }
  8% { opacity: 0.1; }
  9% { opacity: 1; }
  12% { opacity: 0.1; }
  20% { opacity: 1; }
  25% { opacity: 0.3; }
  30%, 70% { opacity: 1; }
  72% { opacity: 0.2; }
  77%, 100% { opacity: 0.9; }
`;

const borderFlicker = keyframes`
  0% { opacity: 0.1; }
  2% { opacity: 1; }
  4% { opacity: 0.1; }
  8% { opacity: 1; }
  70% { opacity: 0.7; }
  100% { opacity: 1; }
`;

const GLOW = '#00ff88';

export const GlowingButton = styled.button`
  position: relative;
  color: ${GLOW};
  cursor: pointer;
  padding: 0.35em 1em;
  border: 0.15em solid ${GLOW};
  border-radius: 0.45em;
  background: none;
  perspective: 2em;
  font-family: "Raleway", sans-serif;
  font-size: 2em;
  font-weight: 900;
  box-shadow:
    inset 0px 0px 0.5em 0px ${GLOW},
    0px 0px 0.5em 0px ${GLOW};
  animation: ${borderFlicker} 2s linear infinite;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  letter-spacing: 0.2em;
  padding: 0.35em 1.4em;  

  &:hover {
    color: black;
    text-shadow: none;
    animation: none;

    &::before {
      filter: blur(1.5em);
      opacity: 1;
    }
    &::after {
      opacity: 1;
    }
  }

  @media only screen and (max-width: 600px) {
    font-size: 1em;
  }
`;

export const GlowingText = styled.span`
  float: left;
  margin-right: -0.8em;
  text-shadow:
    0 0 0.125em hsl(0 0% 100% / 0.3),
    0 0 0.45em ${GLOW};
  animation: ${textFlicker} 3s linear infinite;

  ${GlowingButton}:hover & {
    animation: none;
  }
`;

export const FaultyLetter = styled.span`
  opacity: 0.5;
  animation: ${faultyFlicker} 2s linear infinite;

  ${GlowingButton}:hover & {
    animation: none;
    opacity: 1;
  }
`;