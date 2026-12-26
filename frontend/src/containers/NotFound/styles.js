import { styled } from "styled-components";

export const Container = styled.div`
  position: relative;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: #1f1f1f;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const Button = styled.button`
  position: absolute;
  bottom: 32px;
  right: 32px;
  padding: 12px 32px;
  background-color: #E47D31;
  color: white;
  font-family: "Merriweather", serif;
  font-size: 1rem;
  font-weight: 800;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: #A32C14;
    color: green;
  }
`;