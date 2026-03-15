import React, { useState, useEffect } from "react";

function UserList() {

  const [users,setUsers] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });

  }, []);

  if (loading) return <p>Loading API users...</p>;
  if (error) return <p>Error loading data</p>;

  return (
    <div>
      <h2>Users API</h2>

      {users.map(user => (
        <div key={user.id}>
          <p><b>{user.name}</b></p>
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <hr/>
        </div>
      ))}
    </div>
  );
}

export default UserList;