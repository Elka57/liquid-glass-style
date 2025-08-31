import React from "react";
import styles from "/styles/LiquidGlassStyle.module.scss";

const LiquidGlassStyle = ({
  children,
  className = "",
  type = "transparent",
}) => {
  const allowed = ["shine", "blur", "transparent"];
  const safeType = allowed.includes(type) ? type : "transparent";
  const rootClass = [styles.card, styles[safeType], className]
    .filter(Boolean)
    .join(" ");
  const showSheen = safeType === "shine";

  return (
    <div className={rootClass}>
      {/* Преломление по краям — универсальный слой */}
      <div className={styles.edgeRing} aria-hidden="true" />

      {/* Рябь поверхности (можно тоже ограничить к краям, см. SCSS) */}
      <div className={styles.refract} aria-hidden="true" />

      {/* Оптика */}
      <div className={styles.tint} aria-hidden="true" />
      <div className={styles.specular} aria-hidden="true" />
      {showSheen && <div className={styles.sheen} aria-hidden="true" />}

      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default LiquidGlassStyle;
