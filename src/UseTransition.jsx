import React, { useState, useTransition } from 'react'

function UseTransition() {
    const [input,setinput] = useState("");
    const [list,setlist] = useState([]);
   const [ispending,settrasnition] = useTransition()
    const LIST_SIZE = 10;

    function handlechange(e){
        settrasnition(()=>{

            setinput(e.target.value)
            const l=[];
            for(let i=0;i<LIST_SIZE;i++){
                l.push(e.target.value);
            }
            setlist(l);
        })
    }
  return (
    <>
    <h1>Use Transition hook</h1>
      <input type="text" value={input} onChange={handlechange} />

      {ispending ? "loading" : list.map((item,index)=>{
        return <div key={index} >  {item}</div>
      })}
    </>
  )
}

export default UseTransition