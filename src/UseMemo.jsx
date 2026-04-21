import React, { useMemo, useState } from 'react'

function UseMemo() {
    const [item,setitem]=useState([34,56,2,78,4,15,9,24]);
    const [sort,setsort] = useState("asc");

    //  without UseMemo
    // const sortitem = item.sort((a,b)=>{
    //     console.log("sorting the number");
    //      return sort === "asc" ? a-b : b-a;        
    // })
    
    // withusememo
    const sortitem = useMemo(()=>{
        console.log("sorting the number");
     return item.sort((a,b)=>{
         return sort === "asc" ? a-b : b-a;        
    })
     },[item,sort])   
    return (
    <>
    <h1>Use Memo Hook</h1>
    {sortitem.map((x)=>{
       return( 
        <>
          <ul>
            <li>{x}</li>
          </ul>
        </>
       )
    })}
    <button onClick={()=>setsort(sort === "asc" ? "desc":"asc")} >Click to toggle</button>
    </>

  )
}

export default UseMemo