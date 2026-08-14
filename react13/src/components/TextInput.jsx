import { useState } from "react";

function TextInput() {
    const [name, setName] = useState("");

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>

            <label>กรุณากรอกชื่อของคุณ:</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />  
            <h3>Hello, {name || 'ผู้เยี่ยมชม'}!</h3>
        </div>
    );
}

export default TextInput;