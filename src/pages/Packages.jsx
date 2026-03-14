import React from "react";

function Packages() {

  const packages = [
    {id:1,name:"Wedding Package",price:150000},
    {id:2,name:"Birthday Package",price:50000}
  ];

  return (
    <div>

      <h2>Packages</h2>

      {packages.map(p => (

        <div key={p.id} style={{border:"1px solid #ccc",padding:"10px",margin:"10px"}}>

          <h3>{p.name}</h3>
          <p>Price : ₹{p.price}</p>

        </div>

      ))}

    </div>
  );
}

export default Packages;