import React, { useContext } from 'react'
import Contact from './Contact'
import { PersonDetails } from './UseContext'

function Education() {
    var x= useContext(PersonDetails)
  return (
   <>
   <h1>The Education Details</h1>
   <p>The College name is :{x.peducation.pcollege}</p>
   <p>The school name is :{x.peducation.pschool}</p>
   <Contact  />
   </>
  )
}

export default Education