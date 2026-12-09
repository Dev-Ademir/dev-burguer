import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const CardWrapper = styled.div`
  position: relative;
  background: #3A0F06;
  border-radius: 16px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.45);
  overflow: hidden;
  isolation: isolate;

  &::before {
    content: "";
    position: absolute;
    z-index: -2;
    inset: -150%;
    background: conic-gradient(
      from 0deg,
      transparent 0deg 230deg,
      rgba(185, 28, 28, 0.25) 270deg,
      #991B1B 315deg,
      rgba(185, 28, 28, 0.25) 350deg,
      transparent 360deg
    );
    animation: ${spin} 6s linear infinite;
  }

  &::after {
    content: "";
    position: absolute;
    z-index: -1;
    inset: 2px;
    border-radius: 14px;
    background: #3A0F06;
  }
`;