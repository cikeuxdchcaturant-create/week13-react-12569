import { useState } from "react";

function Toggle(){ 
    const [invisible, setInvisible] = useState(false);
  return (
    <div>
      <button onClick={() => setInvisible(!invisible)}>
        {invisible ? 'ซ่อนเนิ้อหา' : 'แสดงเนื้อหา'}
        Toggle
      </button>
      {!invisible && <p>ยินดีต้อนรับ สู่บทเรียน React!</p>}
    </div>
  );
 }

 export default Toggle;