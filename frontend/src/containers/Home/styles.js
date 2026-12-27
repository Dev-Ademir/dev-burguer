import styled  from "styled-components";
import LunnarLogo from "../../assets/lunnarlogo.webp";
import Background2 from "../../assets/background2.webp";

export const Banner = styled.div`
    background-image: url(${LunnarLogo});
    background-size: cover;
    background-position: center;
    height: 480px;

    h1 {
        font-family: "Merriweather", serif;
        font-size: 80px;
        color: #314F0E;  
        position: absolute;
        left: 8%;
        top: 4%;
        text-shadow:
        2px 2px 0 #90E82A,
        -2px 2px 0 #90E82A,
        2px -2px 0 #90E82A,
        -2px -2px 0 #90E82A;
    }
`;

export const Container = styled.section`
    background-image: linear-gradient(
    rgba(128, 33, 14, 0.6),
    rgba(128, 33, 14, 0.5)
    ),
    url(${Background2});
    background-size: cover;
    background-position: center;
    min-height: 100vh;
`;

export const Content = styled.div`
  color: green;
`;
