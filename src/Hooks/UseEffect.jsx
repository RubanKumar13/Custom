import React, { useEffect, useState } from 'react'

export default function UseEffect() {
     var [count,setcount] =   useState(0);
     var [count1,setcount1] =   useState(0);

     useEffect(()=>{
        console.log("hello i am from useefect")
     },[count])

    var add=()=>{
        setcount(count+1);
    }

    var sub=()=>{
        setcount(count-1);
    }
    var reset=()=>{
        setcount(0);
    }
    var add1=()=>{
        setcount1(count1+1);
    }

    var sub1=()=>{
        setcount1(count1-1);
    }
    var reset1=()=>{
        setcount1(0);
    }
  return (
    <>
     <h1>UseEffect hook</h1>

      <h1>COunt Value is : {count}</h1>
    <button className='btn btn-primary' onClick={add}>Click for +</button>
    <button className='btn btn-danger' onClick={sub}>Click for -</button>
    <button className='btn btn-info' onClick={reset}>Click for Reset</button> 
      <h1>COunt1 Value is : {count1}</h1>
    <button className='btn btn-primary' onClick={add1}>Click for +</button>
    <button className='btn btn-danger' onClick={sub1}>Click for -</button>
    <button className='btn btn-info' onClick={reset1}>Click for Reset</button> 
    
    </>
  )
}


// DataBase Fetching 