import React, { useCallback, useEffect, useState } from 'react'

function UseCallBack() {
    const [count,setcount] = useState(0)
    const [count1,setcount1] = useState(0)

    // without using callback function
    // const add=()=>{
    //        setcount(count +1);
    // }

    // with Callback ()
    const add=useCallback(()=>{
           setcount(count +1);
    },[count])


    const add1=()=>{
           setcount1(count1 +1);
    }

    useEffect(()=>{
        console.log("I am excuted at count value is increased");
        
    },[add])
  return (
    <>
    <h1>USe CAllback hook</h1>
    <h4>The count value is {count}</h4>
    <button onClick={add} >Add</button>
    <h4>The count1 value is {count1}</h4>
    <button onClick={add1} >Add</button>
    </>
  )
}

export default UseCallBack