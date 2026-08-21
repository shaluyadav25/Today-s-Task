import { useState } from "react"

const Task5 = () => {
    const[profile,setProfile]=useState({name:"Shalu yadav",address:"Bijnor",city:"Kanpur",pin:"226002"})
    const updateCity=()=>{
        setProfile(
            {...profile,
                city:"Lucknow"
            }
        )
    }
  return (
    <>
    <h3>My profile</h3>
    <p>Name:{profile.name} </p>
    <p>Address:{profile.address} </p>
    <p>City:{profile.city} </p>
    <p>Pin:{profile.pin} </p>

    <button onClick={updateCity}>Update city</button>
    </>
  )
}

export default Task5