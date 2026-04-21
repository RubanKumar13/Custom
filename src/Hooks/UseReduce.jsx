import React, { useReducer } from 'react'
 function reducerfn(state,action){
    console.log(state);
    console.log(action)
    switch(action.type){
        case "increment":
            return state+1;
        case "decrement":
             return state-1;
        case  "reset":
            return state*0;
         default:
            return state;      
    }
}
function UseReduce() {
      //  State,Dispatch
   const [count,setcount] = useReducer(reducerfn,10)
  return (
  <>
  <h1>Use Reduce Hook</h1>
  <p>{count}</p>
  <button className='btn btn-primary' onClick={()=>setcount({type:"increment"})} >Click for Increment</button>
  <button className='btn btn-danger' onClick={()=>setcount({type:"decrement"})}>Click for Decrement</button>
  <button className='btn btn-warning' onClick={()=>setcount({type:"reset"})}>Click for Reset</button>
  </>
  )
}

export default UseReduce