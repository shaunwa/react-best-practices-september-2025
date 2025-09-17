import { useState, useEffect } from 'react';
import Greeting from './Greeting';

function Counter() {
    const [count, setCount] = useState(0);
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        console.log("useEffect (mount): setting up the timer...");
        const timerID = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => {
            console.log("useEffect cleanup (unmount): clearing timer...");
            clearInterval(timerID);
        }
    }, []);

    useEffect(() => {
        console.log("useEffect (update): count changed");
    }, [count]);

    console.log("Inside function component body, drawing UI");

    return (
        <div>
            <h2>Counter</h2>
            <p>Count: {count}</p>
            <p>Time: {time}</p>
            <button onClick={() => setCount(c => c + 1)}>Increment</button>
            <Greeting user={{ id: '1', name: "Shaun " + count }} />
        </div>
    );
}

export default Counter;