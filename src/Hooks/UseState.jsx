import React, { useState } from 'react'

function UseState() {

    var product=[
        {id:1,pname:"Apple",pprice:"50000"},
        {id:2,pname:"Samsung",pprice:"75000"},
        {id:3,pname:"Redmi",pprice:"25000"},
        {id:4,pname:"Oppo",pprice:"15000"},
        {id:5,pname:"Motorla",pprice:"25000"},
        {id:6,pname:"Infinix",pprice:"40000"},
    ]

    var [products,setproducts]=useState(product);
    var [size,setsize]=useState(product.length);
    
    console.log(products);

    var eraseall=()=>{
        setsize(0);
        setproducts([])
    }
    var erase=(id)=>{
        var v = products.filter((x)=> x.id !== id);
        setproducts(v);
        setsize(v.length);
    }
    // var [count,setcount] =   useState(0);
    // var add=()=>{
    //     setcount(count+1);
    // }

    // var sub=()=>{
    //     setcount(count-1);
    // }
    // var reset=()=>{
    //     setcount(0);
    // }
    // console.log("hello i am rerender every time");
       
  return (
    <>
    <h1>UseState Hook</h1>
    <h2>Total No of Product is :{size}</h2>
    {products.map((v,id)=>(
        <>
           <div className="card m-3 p-3" >
                <p>{v.pname}</p>
                <p>{v.pprice}</p>
                <button className='btn btn-danger w-25' onClick={()=>erase(v.id)}>Delete</button>
            </div>        
        </>
    ))}
    <button className='btn btn-danger' onClick={eraseall}>Delete All</button>
     {/* <h1>COunt Value is : {count}</h1>
    <button className='btn btn-primary' onClick={add}>Click for +</button>
    <button className='btn btn-danger' onClick={sub}>Click for -</button>
    <button className='btn btn-info' onClick={reset}>Click for Reset</button> */}
    </>
  )
}

export default UseState


// it is a build in react Hook that allow you to add state variables to functional components .it is used to track data that changes over time such as form inputs ,counters,and api response data and automatically triggers the re-render of the component when the data is updated.

// State value 
// function - we can use this function for changing the state value

