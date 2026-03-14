import React, {useState} from "react";

function AddEvent(){

const [title,setTitle] = useState("")
const [location,setLocation] = useState("")

const handleSubmit = (e)=>{
e.preventDefault()

alert("Event Added")

}

return(

<div>

<h2>Add Event</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
placeholder="Event Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
type="text"
placeholder="Location"
value={location}
onChange={(e)=>setLocation(e.target.value)}
/>

<button className="btn">Add Event</button>

</form>

</div>

)

}

export default AddEvent