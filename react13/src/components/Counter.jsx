import  { useState } from 'react';

function Counter() {    
    const [count, setCount] = useState(0);

    const buttonStyle = {
        padding: '8px 16px',
        fontSize: '16px',
        borderRadius: '6px',
        border: 'none',
        color: 'white',
        cursor: 'pointer',
        fontWeight: 'bold',
    }
    

    return (
        <div style={{ textAlign: 'center', padding: '20px'   }}>
            <h1>จำนวนปัจจุบัน: {count}</h1>
            <button onClick={() => setCount(count - 1)}
            style = {{
                padding: '8px 16px',
                fontSize: '16px',
                borderRadius: '6px',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: '#dc3545', //สีที่เพิ่มเข้ามาสำหรับปุ่มนี้
                 }}
                >ลดลง(-) </button>
            
            <button onClick={() => setCount(0)} 
            style={{
                marginLeft: '10px',
                padding: '8px 16px',
                fontSize: '16px',
                borderRadius: '6px',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: '#ffc107', //สีที่เพิ่มเข้ามาสำหรับปุ่มนี้
            }}
            >รีเซ็ต</button>
            
           
            <button onClick={() => setCount(count + 1)} 
            style= {{
                padding: '8px 16px',
                fontSize: '16px',
                borderRadius: '6px',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: '#28a745', //สีที่เพิ่มเข้ามาสำหรับปุ่มนี้
                marginLeft: '10px',
                 }}
                >เพิ่มขึ้น(+)</button>
        </div>
    );
}

export default Counter;