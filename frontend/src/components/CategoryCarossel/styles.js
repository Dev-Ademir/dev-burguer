import "react-multi-carousel/lib/styles.css";
import  styled  from "styled-components";


export const Container = styled.div`
    .caroussel-item{
        padding-right: 10px;
    }
    padding-left: 10px;
`;

export const Title = styled.h2`
    font-size: 32px;
    font-weight: bold;
    color: green;
    padding-bottom: 12px;
    position: relative;
    text-align: center;
    margin-bottom: 40px;
    border-radius: 20px;

    &::after {
        content: "";
        position: absolute;
        bottom: 0;
        width: 56px;
        height: 4px;
        background-color: dark;
        left: calc(50% - 28px);
    }
`;

export const ContainerItems = styled.div`
    background: url("${(props) =>props.imageUrl}") no-repeat center / cover;
    display: flex;
    align-items: flex-start;    
    justify-content: center;
    padding: 10px 20px;
    width: 100%;
    height: 250px;
    border-radius: 20px;

p {
    color: #611708;
    background-color: #ED846F;
    padding: 5px 10px;
    border-radius: 30px;
    font-size: 16px;
    font-weight: bold;
}
`;