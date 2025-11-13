import React, { useState, useEffect } from "react";
import styles from "./UseEffectForTitle.module.css";

function UseEffectForTitle() {
  const [count, setCount] = useState(0); // Declare state variable for count

  const handleIncrease = () => {
    setCount(count + 1); // Function to increase count
  };

  // useEffect to show alert when the component is mounted
  useEffect(() => {
    alert("Component is mounted");
  }, []); // Empty dependency array → runs once only

  // 4️. useEffect to update document title whenever count changes
  useEffect(() => {
    document.title = `Click count: ${count}`;
  }, [count]); // Runs every time count updates

  return (
    <div className={styles.componentWrapper}>
      <button onClick={handleIncrease}>Click here</button>
      <h2 className={styles.componentDisplay}> Count displayer: {count}</h2>
    </div>
  );
}

export default UseEffectForTitle;
