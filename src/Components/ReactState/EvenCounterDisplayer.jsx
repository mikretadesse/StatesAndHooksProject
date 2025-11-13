import React, { Component } from "react";
import style from "./MyCounter.module.css";

class EvenCounterDisplayer extends Component {
  render() {
    return (
      <div className={style.componentDisplay}>
        Even Click Counter : {this.props.evenCount}
      </div>
    );
  }
}
export default EvenCounterDisplayer;
