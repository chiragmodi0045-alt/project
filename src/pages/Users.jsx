import React from "react";

function Users() {

  const users = [
    {id:1,name:"Mihir",email:"mihir@gmail.com"},
    {id:2,name:"Chirag",email:"chirag@gmail.com"}
  ];

  return (
    <div>

      <h2>Users</h2>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>

          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Users;