import { useState } from "react";

function DigitalClock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(timerID); //ล้าง interval
    }, []);

    return <h2>เวลาปัจจุบัน: {time}</h2>
}