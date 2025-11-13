import React, { useState } from "react";
import styles from "./IncreaseDecreaseCount.module.css";

function IncreaseDecreaseCount() {
  // Declare state variable 'count' with initial value of 0
  const [count, setCount] = useState(0);
  // Function to reset, increase and decrease the count
  const reset = () => setCount(0);
  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);

  return (
    <div className={styles.componentWrapper}>
      <h2 className={styles.componentDisplay}>Initial click count: {count}</h2>

      <div className={styles.buttonContainer}>
        <button onClick={reset}>Reset count</button>
        <button onClick={increase}>Increase count</button>
        <button onClick={decrease}>Decrease count</button>
      </div>
    </div>
  );
}

export default IncreaseDecreaseCount;
