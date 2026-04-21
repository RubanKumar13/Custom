import React from 'react'
import a from '/Images/ironman.png'
import b from './assets/hero.png'
function Sample() {
  return (
    <>
    <h1 style={{color:"yellow",backgroundColor:"black"}} >i am from Sample Component</h1>
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quidem illo animi odit sed eius eligendi dolore assumenda quas aliquid voluptatem, numquam ad vel ex vero odio laborum esse magnam commodi?</p>
    {/* first Method */}
    {/* <img src="/Images/ironman.png" width="500" height="500"  alt="image" /> */}
    {/* second */}
    <img src={a} width="500" height="500"  alt="image" />
    <img src={b} width="500" height="500"  alt="image" />
    </>
  )
}

export default Sample