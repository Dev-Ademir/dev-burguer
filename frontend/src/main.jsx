import  React  from "react"
import  ReactDOM  from "react-dom/client"
import  { RouterProvider } from "react-router-dom"
import GlobalStyles from "./styles/globalStyled.js"
import { ToastContainer } from 'react-toastify';
import { router } from './routes/index.jsx'



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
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
