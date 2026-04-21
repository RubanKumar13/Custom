import React from 'react'
import Props from './Props'

// props is nothing but send data to one component to another component

function State() {

  const person = {
    pname:"JOhn",
    page:"25",
    plocation:"Chennai",
  }

  return (
    <>
    <h1>States and Props</h1>
    <p>the name is :{person.pname}</p>
    <p>the age is :{person.page}</p>
    <p>the location is :{person.plocation}</p>
    {/* <Props  
    nam={person.pname}
    age ={person.page}    /> */}

    <Props {...person} />
    </>
  )
}

export default State