import React, { useState } from 'react'

function Custom() {
    const Names = ["alice","bob","charlie","John"];
    const [search,setsearch] = useState("");

    const filterdata = Names.filter((names)=>{
       return names.toLowerCase().includes(search.toLowerCase())
    });
    console.log(filterdata);
    
  return (
    <>
    <h1>Custom Hook</h1>
     <input type="text" placeholder='Search Names' value={search} onChange={(e)=>setsearch(e.target.value)} />

     <h2>Filtered names</h2>
     <div>
        {filterdata.map((names,index)=>{
            return <p key={index}>{names}</p>
        })}
     </div>
    </>
  )
}

export default Custom