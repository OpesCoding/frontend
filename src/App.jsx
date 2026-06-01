import { useState } from 'react';
import './App.css'
import { useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetch('https://backend-8t0k.onrender.com/api/users')
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(error => console.error('Error fetching users:', error));
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('https://backend-8t0k.onrender.com/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email })
    })
      .then(response => response.json())
      .then(newUser => {
        setUsers([...users, newUser.user]);
        alert(newUser.message);
        setName('');
        setEmail('');
      })
      .catch(error => console.error('Error adding user:', error));
  };

  return (
    <>
      <h1>List of users</h1>
      <ul>
        {users.map((user)=> (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>

      <hr />

      <h1>Add new user</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} /> <br /><br />
        <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} /> <br /> <br />
        <button type='submit'>Add User</button>
      </form>
    </>
  )
}

export default App
