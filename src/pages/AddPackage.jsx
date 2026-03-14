import React, { useState } from "react";

function AddPackage() {

  const [name,setName] = useState("");
  const [price,setPrice] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if(price === "" || price <= 0){
      alert("Please enter valid positive price");
      return;
    }

    const data = {
      name,
      price
    };

    console.log(data);

    alert("Package Added Successfully");

    setName("");
    setPrice("");
  };

  return (

    <div>

      <h2>Add Package</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Package Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          min="1"
          step="1"
          onChange={(e)=>setPrice(e.target.value)}
          required
        />

        <button className="btn">Add Package</button>

      </form>

    </div>

  );
}

export default AddPackage;