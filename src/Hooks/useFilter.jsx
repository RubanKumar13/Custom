import React, { useState } from 'react'

function useFilter(Names) {
    const [search,setsearch] = useState("");
    
    const filterdata = Names.filter((names)=>{
           return names.toLowerCase().includes(search.toLowerCase())
    });
  return {
      filterdata,
      search,
      setsearch
  }
}

export default useFilter