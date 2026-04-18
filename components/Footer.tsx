import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footRow}>
        © 2026 GOWRI PREETAM GUNISETTY ·{" "}
        <span className={styles.grn}>THANK YOU FOR PLAYING</span> · BUILT WITH
        HTML, CSS &amp; ☕
      </div>
    </footer>
  );
}
