import React from "react";
import styles from "./about.module.css";

export default function About() {
  return (
    <main className={styles.aboutContainer}>
      <h1 className={styles.aboutHeading}>About this page</h1>
      <p className={styles.aboutText}>
        Hi! I'm your name, and this is my collection of favourites.
      </p>
    </main>
  );
}
