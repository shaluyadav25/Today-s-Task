import { useState } from "react"

const Task2 = () => {
    const[count,setCount]=useState(0)
    const Increament=()=>{
        setCount(count+1)
        setCount(count+1)
        setCount(count+1)     //Nothing do if we write three times

    }
    const Decreament=()=>{
        setCount(count-1)
    }
  return (
    <>
    <h2>Counter : {count} </h2>
    <button onClick={()=>setCount(Increament)}>Increament</button>
    <button onClick={()=>setCount(Decreament)}>Decreament</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    </>
  )
}

export default Task2