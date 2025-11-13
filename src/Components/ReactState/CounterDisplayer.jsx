import React, { Component } from "react";
import style from "./MyCounter.module.css";

class CounterDisplayer extends Component {
  render() {
    return (
      <div className={style.componentDisplay}>
        All Clicks Counter : {this.props.clickCount}
      </div>
    );
  }
}

export default CounterDisplayer;
