import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import Hello from './Hello.jsx'
import Sample from './Sample.jsx'
import State from './State.jsx'
import Navbar from './Navbar.jsx'
import Navigate from './Navigate.jsx'
import Error from './Error.jsx'
import UseState from './Hooks/UseState.jsx'
import UseEffect from './Hooks/UseEffect.jsx'
import UseContext from './Hooks/UseContext.jsx'
import UseCallBack from './UseCallBack.jsx'
import UseMemo from './UseMemo.jsx'
import UseTransition from './UseTransition.jsx'
import UseReduce from './Hooks/UseReduce.jsx'
import Custom from './Hooks/Custom.jsx'
import CustomWith from './Hooks/CustomWith.jsx'
// import USeCustopm from './Hooks/USeCustopm.Jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Navbar /> */}
    {/* <App /> */}
    {/* <Hello /> */}
    {/* <Sample /> */}
    {/* <State /> */}
    {/* <Navbar /> */}
    {/* <Navigate /> */}
    {/* <Error /> */}
    {/* <UseState /> */}
    {/* <UseEffect /> */}
    {/* <UseContext /> */}
    {/* <USeCustopm /> */}
    {/* <UseCallBack /> */}
    {/* <UseMemo /> */}
    {/* <UseTransition /> */}
    {/* <UseReduce /> */}
    {/* <Custom /> */}
    <CustomWith />
  </StrictMode>,
)

// Component First Letter ALways BE Caps
// .jsx 
  