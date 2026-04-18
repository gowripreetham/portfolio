import styles from "./Contact.module.css";
import { profile } from "@/content/profile";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        position: "relative",
        padding: "120px 28px 100px",
        maxWidth: "1280px",
        margin: "0 auto",
        zIndex: 1,
      }}
    >
      <span className="section-tag">WORLD 5 · END SCREEN</span>
      <h2 className="section-title" style={{ marginBottom: "40px" }}>
        Continue?
      </h2>

      <div className={styles.arcade}>
        <div className={styles.gameover}>— DEMO COMPLETE —</div>
        <h2 className={styles.insertCoin}>
          INSERT COIN
          <br />
          TO CONTINUE
        </h2>
        <div className={styles.highScore}>HIGH SCORE · ALWAYS ANSWERS</div>
        <p className={styles.arcMsg}>
          I&apos;m open to new-grad ML / data engineering roles, summer 2026
          internships, and collaborations on retrieval, evaluation, or
          local-LLM tooling. Drop a coin.
        </p>
        <div className={styles.arcLinks}>
          <a
            href={`mailto:${profile.contact.email}`}
            className="pbtn gold"
          >
            ✉ EMAIL
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="pbtn"
          >
            in LINKEDIN
          </a>
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pbtn green"
          >
            &lt;/&gt; GITHUB
          </a>
        </div>
      </div>
    </section>
  );
}
