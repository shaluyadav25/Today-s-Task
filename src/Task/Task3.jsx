import { useState } from "react"

const Task3 = () => {
    const[items,setItems]=useState(["apple","banana","papaya","orange","Guava","lichi"])
    const deleteItems=(index)=>{
        setItems(items.filter((item,i)=> i!==index))
    }
  return (
    <>
    <div>
        <h2>My List</h2>
        {items.map((item,index)=>(
            <div>
                <span>{item} </span>
                <button onClick={()=>deleteItems(index)}>Delete</button>
            </div>
        ))}
    </div>
    </>
  )
}

export default Task3