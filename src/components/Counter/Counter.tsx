import { useState } from "react";
import "./Counter.css";

export const Counter = () => {
    const [count, setCount] = useState(0);
    const [visible, setVisible] = useState<boolean>(false);

    const handleIncrement = () => {
        setCount(count + 1);
    }   
    function handleDecrement() {
        setCount(count - 1);
    }

    const toggleVisible = () => setVisible(v => !v);

    return (
        <div className="counter">
            <h2>Counter</h2>
            <div className="count-value">{count}</div>

            {visible && (
                <p className="description"> You have clicked the button {count} times.</p>
            )}

            <div className="controls">
                <button onClick={handleIncrement}>Increment</button>
                <button onClick={handleDecrement}>Decrement</button>
                <button onClick={toggleVisible}>{visible ? 'Hide' : 'Display'}</button>
            </div>
        </div>
    );
}