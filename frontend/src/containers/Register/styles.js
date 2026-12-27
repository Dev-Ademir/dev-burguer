import { styled } from "styled-components";
import Background from "../../assets/background.webp";
import Background2 from "../../assets/background2.webp";

export const Container = styled.div`
background-image: url('${Background}');
display: flex;
height: 100vh;
width: 100vw;`

export const LeftContainer = styled.div`
background-size: cover;
background-position: center;
height: 100%;
width: 100%;
display: flex;
align-items: center;
justify-content: center;
img {
    width: 100%;
    height: 100%;
}
`
export const RightContainer = styled.div`
background-image: url('${Background2}');
background-repeat: no-repeat; 
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
height: 100%;
width: 100%;
p{
    color: green;
    font-family: "Merriweather", serif;
    font-size: 18px;
    font-weight: 800;
    a{
    text-decoration: underline;
    color: white;
    cursor: pointer;
    &:hover {
    color: black;           
    text-decoration: none;
    opacity: 0.8;};
    }
}`

export const Title = styled.h1`
font-family: "Righteous", sans-serif;
font-weight: 400;
font-style: normal;
background: transparent;
color: green;
span {
    color: #E47D31;
    font-size: 2.5rem;
}`

export const Form = styled.form`
display: flex;
flex-direction: column;
gap: 20px;
padding: 20px;
width: 100%;
max-width: 400px;
`
export const ButtonContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;

  input {
    width: 100%;
    padding: 0 16px;
    border: none;
    height: 52px;
    border-radius: 5px;
    color: white;
    background: #A32C14;

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus,
    &:-webkit-autofill:active,
    &:autofill,
    &:autofill:hover,
    &:autofill:focus,
    &:autofill:active {
      -webkit-box-shadow: 0 0 0 30px #A32C14 inset !important;
      -webkit-text-fill-color: white !important;
      caret-color: white !important;
      transition: background-color 5000s ease-in-out 0s;
    }
  }
label{
    font-family: "Merriweather", serif;
    font-size: 18px;
    font-weight: 800;
    color: green;
}
span {
    color: #ff6b6b;
    font-size: 12px;
    margin-top: 4px;
    font-weight: 500;
  }`