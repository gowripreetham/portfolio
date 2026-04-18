import styles from "./Skills.module.css";
import { skills } from "@/content/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        position: "relative",
        padding: "120px 28px 100px",
        maxWidth: "1280px",
        margin: "0 auto",
        zIndex: 1,
      }}
    >
      <span className="section-tag">WORLD 4 · INVENTORY</span>
      <h2 className="section-title">
        Power-<span style={{ color: "var(--gold)" }}>Ups</span>
      </h2>
      <p className="section-sub">The kit. Hover any item to flex.</p>

      <div className={styles.powerupGrid}>
        {skills.map((cat) => (
          <div className={styles.pucat} key={cat.title}>
            <h4>{cat.title}</h4>
            <div className={styles.pulist}>
              {cat.items.map((item) => (
                <div className={styles.pu} key={item.name}>
                  <div className={styles.puIcon}>
                    <div className={`icon-${item.icon}`} aria-hidden="true" />
                  </div>
                  <div className={styles.puName}>{item.name}</div>
                  <div className={styles.puLvl}>{item.level}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
