import React, { Component } from "react";
import MyCounter from "./Components/ReactState/MyCounter";
import IncreaseDecreaseCount from "./Components/ReactHook/IncreaseDecreaseCount/IncreaseDecreaseCount";
import UseEffectForTitle from "./Components/ReactHook/UseEffectForTitle/UseEffectForTitle";

export default class App extends Component {
  render() {
    return (
      <>
        <MyCounter />
        <IncreaseDecreaseCount />
        <UseEffectForTitle />
      </>
    );
  }
}
