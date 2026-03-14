import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Packages from "./pages/Packages";
import Users from "./pages/Users";
import AddEvent from "./pages/AddEvent";
import AddPackage from "./pages/AddPackage";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import "./App.css"; 

function App() {

  return (

    <BrowserRouter>

      <Navbar />

    <div className="container">

<Sidebar/>

<div className="main">

<Routes>

<Route path="/" element={<Dashboard/>}/>
<Route path="/events" element={<Events/>}/>
<Route path="/packages" element={<Packages/>}/>
<Route path="/users" element={<Users/>}/>
<Route path="/addevent" element={<AddEvent/>}/>
<Route path="/addpackage" element={<AddPackage/>}/>

</Routes>

</div>

</div>
</BrowserRouter>

  );

}

export default App;