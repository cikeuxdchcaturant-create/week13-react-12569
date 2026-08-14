import { useState } from "react";
function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(setUsers); // ย่อมากจาก .then(data => setUsers(data))
    },[]);

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" , marginTop: "20"}}>
            <ul style={{ maxwidth: 400, padding: 0, listStyle: "none", fontFamily: "sans-serif" }}>
                {users.map(user => (
                    <li key={user.id} style={{ padding: "10px", margin: "5px 0", background: "#f3f4f6", borderRadius: 8 }}>
                        <strong>{user.name}</strong> <span style={{ color: "#666", fontSize: "0.9em" }}>({user.email})</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}