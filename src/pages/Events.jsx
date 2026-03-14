import React, { useState } from "react";

function Events() {

  const [events, setEvents] = useState([
    { id: 1, title: "Music Night", location: "Surat" },
    { id: 2, title: "Wedding Event", location: "Ahmedabad" }
  ]);

  const [editId, setEditId] = useState(null);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");

  // Delete Event
  const deleteEvent = (id) => {
    const updatedEvents = events.filter((e) => e.id !== id);
    setEvents(updatedEvents);
  };

  // Edit Button Click
  const editEvent = (event) => {
    setEditId(event.id);
    setTitle(event.title);
    setLocation(event.location);
  };

  // Update Event
  const updateEvent = (e) => {
    e.preventDefault();

    const updatedEvents = events.map((e) =>
      e.id === editId ? { ...e, title, location } : e
    );

    setEvents(updatedEvents);

    setEditId(null);
    setTitle("");
    setLocation("");
  };

  return (
    <div>

      <h2>Events</h2>

      {/* Edit Form */}

      {editId && (
        <form onSubmit={updateEvent} style={{marginBottom:"20px"}}>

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

          <button className="btn">Update Event</button>

        </form>
      )}

      <table>

        <thead>
          <tr>
            <th>Title</th>
            <th>Location</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {events.map((event) => (
            <tr key={event.id}>

              <td>{event.title}</td>
              <td>{event.location}</td>

              <td>

                <button
                  className="btn"
                  onClick={() => editEvent(event)}
                >
                  Edit
                </button>

                <button
                  className="btn"
                  style={{marginLeft:"10px",background:"red"}}
                  onClick={() => deleteEvent(event.id)}
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Events;