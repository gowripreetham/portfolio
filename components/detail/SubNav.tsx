import Link from "next/link";
import styles from "./SubNav.module.css";

interface SubNavProps {
  world: string;
  cur: string;
  backHash: string;
}

export default function SubNav({ world, cur, backHash }: SubNavProps) {
  return (
    <nav className={styles.subnav}>
      <Link href="/" className={styles.brand} aria-label="GPG.SYS home">
        <span className={styles.dot} aria-hidden="true" />
        GPG.SYS
      </Link>
      <div className={styles.breadcrumb}>
        {world} <span className={styles.sep}>›</span>{" "}
        <span className={styles.cur}>{cur}</span>
      </div>
      <Link
        href={`/#${backHash}`}
        className={styles.warpBack}
        title="Back to portfolio"
        aria-label="Warp back to portfolio"
      >
        <span className={styles.warpLabel}>▲ WARP</span>
        <div className={styles.pipeTop} />
        <div className={styles.pipeBody}>◄◄</div>
      </Link>
    </nav>
  );
}
