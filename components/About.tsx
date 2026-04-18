import styles from "./About.module.css";
import { profile } from "@/content/profile";

export default function About() {
  return (
    <section id="about" style={{ position: "relative", padding: "120px 28px 100px", maxWidth: "1280px", margin: "0 auto", zIndex: 1 }}>
      <span className="section-tag">WORLD 1-1 · ABOUT</span>
      <h2 className="section-title">
        Player <span style={{ color: "var(--red)" }}>One</span>
      </h2>
      <p className="section-sub">
        Engineer-researcher hybrid. Half of my week is spent fine-tuning
        retrieval pipelines, the other half is spent benchmarking what we built.
      </p>

      <div className={styles.aboutGrid}>
        <div className={styles.characterCard}>
          <div className={styles.ccHeader}>
            <span>PLAYER 1</span>
            <span>HP 100</span>
          </div>
          <div className={styles.ccPortrait}>
            <svg
              className={styles.avatarPixel}
              viewBox="0 0 16 16"
              aria-hidden="true"
              style={{ imageRendering: "pixelated" }}
            >
              <rect x="4" y="1" width="8" height="2" fill="#1a0a0a" />
              <rect x="3" y="2" width="10" height="3" fill="#2a1a14" />
              <rect x="4" y="4" width="8" height="4" fill="#FFD9B3" />
              <rect x="6" y="5" width="1" height="1" fill="#222" />
              <rect x="9" y="5" width="1" height="1" fill="#222" />
              <rect x="7" y="7" width="2" height="1" fill="#a05030" />
              <rect x="3" y="8" width="10" height="6" fill="#43B047" />
              <rect x="5" y="9" width="6" height="1" fill="#FBD000" />
              <rect x="7" y="10" width="2" height="3" fill="#FBD000" />
              <rect x="2" y="9" width="1" height="4" fill="#FFD9B3" />
              <rect x="13" y="9" width="1" height="4" fill="#FFD9B3" />
              <rect x="3" y="14" width="4" height="2" fill="#222" />
              <rect x="9" y="14" width="4" height="2" fill="#222" />
            </svg>
          </div>
          <div className={styles.ccStats}>
            {profile.stats.map(({ key, value }) => (
              <div className={styles.statRow} key={key}>
                <span className={styles.k}>{key}</span>
                <span className={styles.v}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.aboutBio}>
          <h3>► HELLO_WORLD.EXE</h3>
          <p>
            <span className={styles.hi}>Hey,</span> {profile.bio[0].replace("Hey, ", "")}
          </p>
          <p>{profile.bio[1]}</p>
          <div className={styles.quickFacts}>
            {profile.quickFacts.map(({ num, label }) => (
              <div className={styles.qf} key={label}>
                <div className={styles.qfNum}>{num}</div>
                <div className={styles.qfLbl}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
