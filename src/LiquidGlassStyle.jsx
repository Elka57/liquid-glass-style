import React from "react";
import styles from "./LiquidGlass.module.scss";

const LiquidGlassStyle = ({ children, className }) => (
  <div className={`${styles.lgWrapper} ${className || ""}`}>{children}</div>
);

export default LiquidGlassStyle;
