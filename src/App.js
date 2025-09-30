import React from "react";
import TaxCalculator from "./components/TaxCalculator.js";

const App = () => {
  return (
    <div className="app-container">
      <h1>Corporation Tax Bill Calculator</h1>
      <TaxCalculator />
    </div>
  );
};

export default App;
