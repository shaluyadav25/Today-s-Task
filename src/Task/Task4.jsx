import { useState } from "react"

const Task4 = () => {
    const [items,setItems]=useState(["Apple","banana","papaya","orange"])
    const[input,setInput]=useState("");
    const addItems=()=>{
        setItems([...items,input]);
        setInput("")
    }
  return (
    <>
    <h3>My List</h3>
    <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Enter items " />
    <button onClick={addItems}>Add</button>
    {items.map((item)=>(
        <p>{item} </p>
    ))}
    </>
  )
}

export default Task4