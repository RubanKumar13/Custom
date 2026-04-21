import React from 'react'

function Props({pname}) {
//  console.log(a);
 
  return (
  <>
  <h1>I am in Prop Component</h1>
  <h2>the person name is :{pname}</h2>
  <button className='btn btn-primary' >click  me</button>
  </>
  )
}

export default Props