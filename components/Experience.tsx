import Link from "next/link";
import styles from "./Experience.module.css";
import { experiences } from "@/content/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        position: "relative",
        padding: "120px 28px 100px",
        maxWidth: "1280px",
        margin: "0 auto",
        zIndex: 1,
      }}
    >
      <span className="section-tag">WORLD 2 · LEVEL HISTORY</span>
      <h2 className="section-title">
        Stages <span style={{ color: "var(--green)" }}>Cleared</span>
      </h2>
      <p className="section-sub">
        Two concurrent research assistantships at San Jose State University.
      </p>

      <div className={styles.levelList}>
        {experiences.map((exp, idx) => (
          <div className={styles.levelCard} key={exp.slug}>
            <div
              className={`${styles.levelThumb} ${
                exp.sceneType === "sky" ? styles.sceneSky : styles.sceneCave
              }`}
            >
              <div className={styles.lvlTag}>{exp.stageLabel}</div>
              {exp.sceneType === "sky" && (
                <>
                  <div className={styles.sceneClouds} aria-hidden="true" />
                  <svg
                    className={styles.lvlIcon}
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    style={{ bottom: "70px" }}
                  >
                    <rect x="6" y="20" width="20" height="2" fill="#0D0D1A" />
                    <rect x="14" y="6" width="4" height="14" fill="#E52521" />
                    <rect x="10" y="10" width="12" height="2" fill="#FBD000" />
                    <rect x="8" y="14" width="16" height="2" fill="#FBD000" />
                    <circle cx="16" cy="4" r="2" fill="#43B047" />
                  </svg>
                  <div className={styles.scenePipes} aria-hidden="true" />
                </>
              )}
              {exp.sceneType === "cave" && (
                <>
                  <div className={styles.sceneStars} aria-hidden="true" />
                  <svg
                    className={styles.lvlIcon}
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    style={{ bottom: "70px" }}
                  >
                    <rect
                      x="4"
                      y="6"
                      width="24"
                      height="20"
                      fill="#1f1f3a"
                      stroke="#FBD000"
                      strokeWidth="2"
                    />
                    <rect x="8" y="10" width="16" height="2" fill="#43B047" />
                    <rect x="8" y="14" width="12" height="2" fill="#F0F0F0" />
                    <rect x="8" y="18" width="14" height="2" fill="#F0F0F0" />
                    <rect x="8" y="22" width="8" height="2" fill="#E52521" />
                  </svg>
                </>
              )}
            </div>

            <div className={styles.levelBody}>
              <div className={styles.org}>{exp.org}</div>
              <h4>{exp.title}</h4>
              <div className={styles.dates}>{exp.dates}</div>
              <p>{exp.summary}</p>
              <ul>
                {exp.bullets.map((b, bi) => (
                  <li key={bi}>{b}</li>
                ))}
              </ul>
            </div>

            <Link
              className={styles.levelSide}
              href={`/experience/${exp.slug}`}
            >
              <div className={styles.score}>
                SCORE
                <span className={styles.scoreNum}>{exp.scoreLabel}</span>
              </div>
              <div
                style={{
                  fontFamily: "var(--pixel)",
                  fontSize: "9px",
                  color: "var(--green)",
                  letterSpacing: "2px",
                  marginTop: "8px",
                }}
              >
                ► ENTER
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
