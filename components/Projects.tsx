import Link from "next/link";
import styles from "./Projects.module.css";
import CartridgeScreen from "./CartridgeScreen";
import { projects } from "@/content/projects";

const COLOR_CLASSES = ["c1", "c2", "c3"] as const;

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        position: "relative",
        padding: "120px 28px 100px",
        maxWidth: "1280px",
        margin: "0 auto",
        zIndex: 1,
      }}
    >
      <span className="section-tag">WORLD 3 · CARTRIDGE LIBRARY</span>
      <h2 className="section-title">
        Select Your <span style={{ color: "var(--gold)" }}>Game</span>
      </h2>
      <p className="section-sub">
        Three shipped systems. Each one solved an actual problem in production.
      </p>

      <div className={styles.cartGrid}>
        {projects.map((p, i) => (
          <article
            key={p.slug}
            className={`${styles.cart} ${styles[COLOR_CLASSES[i]]}`}
          >
            <div className={styles.cartLabel}>
              <div className={styles.holes} aria-hidden="true" />
              <div className={styles.labelText}>
                {p.cartLabel}
                <small>{p.cartSub}</small>
              </div>
            </div>
            <div className={styles.cartScreen}>
              <CartridgeScreen type={p.screenType} />
              <div className={styles.scan} aria-hidden="true" />
              <div className={styles.crtGlow} aria-hidden="true" />
            </div>
            <div className={styles.cartBody}>
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              <div className={styles.cartStats}>
                {p.cardStats.map((s) => (
                  <div className={styles.cartStat} key={s.label}>
                    <span className={styles.v}>{s.value}</span>
                    <span className={styles.l}>{s.label}</span>
                  </div>
                ))}
              </div>
              <div className={styles.cartTags}>
                {p.tags.map((t) => (
                  <span className={styles.tag} key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <Link href={`/projects/${p.slug}`} className={styles.playBtn}>
                PLAY
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
