import React, { Fragment } from 'react'
import './Hello.css'
// method 1
// function Hello() {
//   return (
//     <div>
//         <div>Hello</div>
//         <h1>Only one component should be render</h1>

//     </div>
//   )
// }

// method 2
// function Hello() {
//   return (
//     <Fragment >
//         <div>Hello</div>
//         <h1>Only one component should be render</h1>

//     </Fragment>
//   )
// }


// method 3
 function Hello() {
  return (
    <>
        
        <h1 className='two'>Only one component should be render</h1>
        <hr /> 
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid saepe, magni porro rem itaque numquam non distinctio, explicabo optio atque error, eum et consequuntur! Repudiandae quasi reprehenderit ea explicabo sed?</p>
    </>
  )
}
export default Hello

