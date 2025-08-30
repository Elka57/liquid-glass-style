import React from "react";
import ReactDOM from "react-dom/client";
import LiquidGlass from "./LiquidGlass";

const App = () => (
  <LiquidGlass className="demo-box">
    <h2 style={{ margin: 0 }}>Привет, стекло!</h2>
  </LiquidGlass>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
