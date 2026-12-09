import styled, { css } from 'styled-components';

export const ToggleWrapper = styled.div`
  display: inline-flex;
  width: 100%;
  align-items: center;
  background: #801904;
  border-radius: 999px;
  padding: 4px;
  position: relative;
  max-width: 320px;
  margin: 0 auto;
`;

export const ToggleButton = styled.button`
  flex: 1 1 0;
  border: none;
  background: transparent;
  padding: 8px 18px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: normal;
  cursor: pointer;
  color: black;
  transition: all 0.2s ease;
  white-space: nowrap;

  ${({ $active }) =>
    $active &&
    css`
      background: #6E1705;
      color: green;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    `}
`;