import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Service from './Service'
import Navbar from './Navbar'
import Footer from './Footer'
import Error from './Error'

function Navigate() {
  return (
    <>
    <BrowserRouter >
           <Navbar />
        <Routes >
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/Services' element={<Service  />} />


            <Route path='*' element={<Error />} />
        </Routes>
        <Footer />
    </BrowserRouter>
    </>
  )
}

export default Navigate