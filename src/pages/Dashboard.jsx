import React from "react";
import { Bar } from "react-chartjs-2";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function Dashboard(){

const data = {
labels:["Jan","Feb","Mar","Apr","May","Jun"],
datasets:[
{
label:"Events",
data:[3,5,2,6,4,7],
backgroundColor:"#22c55e"
}
]
};

return(

<div>

<h1 className="dashboard-title">Admin Dashboard</h1>

{/* Cards */}

<div className="cards">

<div className="card">
<div className="card-icon">🎉</div>
<h3>Total Events</h3>
<p>12</p>
</div>

<div className="card">
<div className="card-icon">📦</div>
<h3>Total Packages</h3>
<p>6</p>
</div>

<div className="card">
<div className="card-icon">👥</div>
<h3>Total Users</h3>
<p>24</p>
</div>

<div className="card">
<div className="card-icon">💰</div>
<h3>Total Revenue</h3>
<p>₹50,000</p>
</div>

</div>

{/* Graph */}

<div style={{marginTop:"40px",background:"white",padding:"20px",borderRadius:"10px"}}>
<h2>Event Statistics</h2>
<Bar data={data} />
</div>

{/* Recent Bookings */}

<div style={{marginTop:"40px"}}>

<h2>Recent Bookings</h2>

<table>

<thead>
<tr>
<th>User</th>
<th>Event</th>
<th>Date</th>
<th>Status</th>
</tr>
</thead>

<tbody>

<tr>
<td>Rahul</td>
<td>Wedding</td>
<td>12 May</td>
<td>Confirmed</td>
</tr>

<tr>
<td>Priya</td>
<td>Birthday</td>
<td>18 May</td>
<td>Pending</td>
</tr>

<tr>
<td>Amit</td>
<td>Corporate</td>
<td>22 May</td>
<td>Confirmed</td>
</tr>

</tbody>

</table>

</div>

{/* Event Gallery */}

<div style={{marginTop:"40px"}}>

<h2>Event Gallery</h2>

<div className="gallery">

<img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622" alt="event"/>
<img src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce" alt="event"/>
<img src="https://images.unsplash.com/photo-1505236858219-8359eb29e329" alt="event"/>

</div>

</div>

</div>

)

}

export default Dashboard