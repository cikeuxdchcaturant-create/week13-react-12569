import { useState } from "react";

function RegisterForm() {
    const [email, setEmail] = useState("");
    
    const handleRegister = (e) => {
      e.preventDefault();
      alert(`ลงทะเบียนสำเร็จด้วยอีเมล: ${email}`);
    };

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <form onSubmit={handleRegister}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <button type="submit">ยืนยันการลงทะเบียน</button>
            </form>
        </div>
    );
}

export default RegisterForm;