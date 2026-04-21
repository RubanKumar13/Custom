import React from 'react'
import useFilter from './useFilter';

function CustomWith() {
    const Names = ["alice","bob","charlie","John"];

    const{filterdata,search,setsearch} = useFilter(Names)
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

export default CustomWith