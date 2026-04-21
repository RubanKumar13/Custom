import React, { useContext } from 'react'
import { PersonDetails } from './UseContext'

function Contact() {
    var y= useContext(PersonDetails)
  return (
    <>
     <h1>The Contact Detaials</h1>
     <p>The Phone no is :{y.pcontact.pphone}</p>
     <p>The Email no is :{y.pcontact.pemail}</p>
    </>
  )
}

export default Contact