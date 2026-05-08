import { useState } from 'react';

const Home = () => {
    const [sector, setSector] = useState("");
    const [users, setUsers] = useState([]);

    const addUser = () => {
        const name = document.getElementById('nameInput').value;
        const lastName = document.getElementById('lastNameInput').value;
        const position = document.getElementById('positionInput').value;

        if (name && lastName && position) {
            const newUser = {
                id: Date.now(),
                name: name,
                lastName: lastName,
                position: position
            };
            setUsers([...users, newUser]);
            document.getElementById('nameInput').value = "";
            document.getElementById('lastNameInput').value = "";
            document.getElementById('positionInput').value = "";
        }
    };

    const deleteUser = (id) => {
        const updatedUsers = users.filter(user => user.id !== id);
        setUsers(updatedUsers);
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1 style={{ lineHeight: '1.2' }}>
                Generation Thailand<br />
                {sector === "user" ? "Home - User Section" : sector === "admin" ? "Home - Admin Section" : "React - Assessment"}
            </h1>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
                <button onClick={() => setSector("user")}>User Home Section</button>
                <button onClick={() => setSector("admin")}>Admin Home Section</button>
            </div>
            
            {sector === "user" && (
                <div style={{ marginTop: '50px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <table style={{ width: '80%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f2f2f2', borderBottom: '2px solid #ddd' }}>
                                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Name</th>
                                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Last Name</th>
                                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Position</th>
                            </tr>
                        </thead>                       
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.name}</td>
                                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.lastName}</td>
                                    <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.position}</td>
                                </tr>
                            ))}

                            {users.length === 0 && (
                                <>
                                    <tr><td style={{ padding: '12px', border: '1px solid #ddd', height: '30px' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td></tr>
                                    <tr><td style={{ padding: '12px', border: '1px solid #ddd', height: '30px' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td></tr>
                                    <tr><td style={{ padding: '12px', border: '1px solid #ddd', height: '30px' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td></tr>
                                </>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {sector === "admin" && (
                <div style={{ marginTop: '50px' }}>
                    <h3>Create User Here</h3>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
                        <input type="text" placeholder="Name" id="nameInput" />
                        <input type="text" placeholder="Last Name" id="lastNameInput" />
                        <input type="text" placeholder="Position" id="positionInput" />
                        <button onClick={addUser} style={{ backgroundColor: '#5D5DFF', color: 'white', padding: '5px 15px' }}>Save</button>
                    </div>

                    <table style={{ width: '80%', margin: '0 auto', borderCollapse: 'collapse', backgroundColor: 'white' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f2f2f2' }}>
                                <th style={{ border: '1px solid #ddd', padding: '12px' }}>Name</th>
                                <th style={{ border: '1px solid #ddd', padding: '12px' }}>Last Name</th>
                                <th style={{ border: '1px solid #ddd', padding: '12px' }}>Position</th>
                                <th style={{ border: '1px solid #ddd', padding: '12px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td style={{ border: '1px solid #ddd', padding: '12px' }}>{user.name}</td>
                                    <td style={{ border: '1px solid #ddd', padding: '12px' }}>{user.lastName}</td>
                                    <td style={{ border: '1px solid #ddd', padding: '12px' }}>{user.position}</td>
                                    <td style={{ border: '1px solid #ddd', padding: '12px' }}>
                                        <button
                                            onClick={() => deleteUser(user.id)}
                                            style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {users.length === 0 && (
                                <>
                                    <tr><td style={{ padding: '12px', border: '1px solid #ddd', height: '30px' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td></tr>
                                    <tr><td style={{ padding: '12px', border: '1px solid #ddd', height: '30px' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td></tr>
                                    <tr><td style={{ padding: '12px', border: '1px solid #ddd', height: '30px' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td><td style={{ border: '1px solid #ddd' }}></td></tr>
                                </>
                            )}
                        </tbody>
                    </table>
                </div>        
            )}
        </div>
    );
};

export default Home;