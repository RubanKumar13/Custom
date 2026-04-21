import React, { createContext, useContext } from 'react'
import Education from './Education'

  const person = {
    pname:"JOhn",
    page:"25",
    plocation:"Chennai",
    peducation:{
        pcollege:"ABC college",
        pschool:"XYZ School",
    },
    pcontact:{
        pemail:"john@gmail.com",
        pphone:"1234567890"
    }
  }

  export const PersonDetails =  createContext(person)
  
  function UseContext() {
      
  return (
    <>
    <PersonDetails.Provider value={person}>
    <h1>Use Context Hook</h1>
    <h2>Basic Details</h2>
    <p>the Name is  :{person.pname}</p>
    <p>the age is  :{person.page}</p>
    <p>the location is  :{person.plocation}</p>
    <Education  />
    </PersonDetails.Provider>
    </>
  )
}

export default UseContext


// it is used avoid props drilling
// we need to creata Hook
// use the created component at multiple components