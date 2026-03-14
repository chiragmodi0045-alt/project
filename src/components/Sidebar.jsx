import React from "react";
import { Link } from "react-router-dom";

function Sidebar(){

return(

<div className="sidebar">

<h3>Admin Menu</h3>

<ul>

<li>
<Link to="/" className="menu-item">
📊 Dashboard
</Link>
</li>

<li>
<Link to="/events" className="menu-item">
🎉 Events
</Link>
</li>

<li>
<Link to="/addevent" className="menu-item">
➕ Add Event
</Link>
</li>

<li>
<Link to="/packages" className="menu-item">
📦 Packages
</Link>
</li>

<li>
<Link to="/addpackage" className="menu-item">
➕ Add Package
</Link>
</li>

<li>
<Link to="/users" className="menu-item">
👥 Users
</Link>
</li>


</ul>

</div>

)

}

export default Sidebar