import { useState } from "react"

const Task1 = () => {
    const[count,setCount]=useState(3)
  return (
    <>
    <h3>Counter: {count} </h3>
    <button onClick={()=>setCount(count+3)}>Increament</button>
    <button onClick={()=>setCount(count-3)}>Increament</button>
    <button onClick={()=>setCount(3)}>Reset</button>
    </>
  )
}

export default Task1