import React from "react";
import ReactDOM from "react-dom/client";
import LiquidGlassStyle from "../LiquidGlassStyle";
import styles from "./Demo.module.scss";
import img3 from "./image-3.png";

const App = () => (
  <div className={styles.page}>
    <h1 className={styles.title}>💧 LiquidGlass Demo</h1>

    <div className={styles.fixedPicture}>
      <img src={img3} />
    </div>

    <h3>Прокрутите страницу вниз</h3>

    <LiquidGlassStyle className={styles.exampleBox} type="shine">
      <h2>Блок с эффектом "shine"</h2>
    </LiquidGlassStyle>

    <LiquidGlassStyle className={styles.exampleBox} type="transparent">
      <h2>Блок с эффектом "transparent"</h2>
    </LiquidGlassStyle>

    <LiquidGlassStyle className={styles.exampleBox} type="blur">
      <h2>Блок с эффектом "blur"</h2>
    </LiquidGlassStyle>

  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
