import React, { Component } from "react";
import CounterDisplayer from "./CounterDisplayer";
import EvenCounterDisplayer from "./EvenCounterDisplayer";
import style from "./MyCounter.module.css";

class MyCounter extends Component {
  constructor() {
    super();
    // Initialize state for both total and even counters
    this.state = {
      clickCount: 0, // Tracks total button clicks
      evenCount: 0, // Tracks only even click counts
    };
  }
  // Function that handles each button click
  allClicksCounter = () => {
    this.setState((prevState) => {
      const newClickCount = prevState.clickCount + 1; // Increment total count
      // Check if new count is even. if so, update evenCount
      const newEvenCount =
        newClickCount % 2 === 0 ? newClickCount : prevState.evenCount;
      // Return the updated state
      return {
        clickCount: newClickCount,
        evenCount: newEvenCount,
      };
    });
  };

  render() {
    return (
      <div className={style.componentWrapper}>
        <button onClick={this.allClicksCounter}> Click Here </button>
        {/* Child components receive data via props */}
        <CounterDisplayer clickCount={this.state.clickCount} />
        <EvenCounterDisplayer evenCount={this.state.evenCount} />
      </div>
    );
  }
}
export default MyCounter;
