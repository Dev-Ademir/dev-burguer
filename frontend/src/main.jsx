import  React  from "react"
import  ReactDOM  from "react-dom/client"
import  { Login }  from "./containers/Login"
import GlobalStyles from "./styles/globalStyled.js"
import { ToastContainer } from 'react-toastify';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Login />
    <ToastContainer 
    position="top-right"
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="colored" />

    <GlobalStyles />
  </React.StrictMode>,
)
