import { useState } from "react";

function ColorPicker() {
    const [bgColor, setBgColor] = useState("white");
     
    return (
        <div style={{ backgroundColor: bgColor, padding: '10px', borderRadius: '10px' }}>
            <h3>เลือกสีพื้นหลังที่ชอบ:</h3>
            <button onClick={() => setBgColor('#fee2e2')}>สีแดงอ่ออน</button>
            <button onClick={() => setBgColor('#d1fae5')} style={{ margin: '0 10px' }}>สีเขียวอ่อน</button>
            <button onClick={() => setBgColor('#e0f2fe')}>สีฟ้าอ่อน</button>
        </div>
    );
}
export default ColorPicker;