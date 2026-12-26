import {createGlobalStyle} from "styled-components";

const globalStyles = createGlobalStyle `
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        outline: none;
    }

    html, body, #root {
        width: 100%;
        height: 100%;
        overflow: hidden;   
    }
    
    button {
        cursor: pointer;
    }
    h1 {
    background-color: lime
    }
`
export default globalStyles;