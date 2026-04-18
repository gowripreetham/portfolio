"use client";

import { useState } from "react";
import styles from "./Hero.module.css";

const CRATE_REWARDS = ["coin", "star", "coin", "gem", "coin", "bolt"];

export default function Hero({
  initialCoins,
  onCoinChange,
}: {
  initialCoins: number;
  onCoinChange: (n: number) => void;
}) {
  const [hitCrates, setHitCrates] = useState<Set<number>>(new Set());
  const [coins, setCoins] = useState(initialCoins);

  function hitCrate(i: number) {
    if (hitCrates.has(i)) return;
    const newHit = new Set(hitCrates).add(i);
    const newCoins = coins + 1;
    setHitCrates(newHit);
    setCoins(newCoins);
    onCoinChange(newCoins);
    window.dispatchEvent(
      new CustomEvent("coincount", { detail: newCoins })
    );
  }

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.heroEyebrow}>PRESS START · PORTFOLIO v2.6</div>
      <h1 className={styles.heroH1}>
        GOWRI <span className={styles.accentR}>PREETAM</span>
        <br />
        <span className={styles.accentG}>GUNI</span>
        <span className={styles.accentY}>SETTY</span>
      </h1>
      <div className={styles.heroSub}>
        <strong>MS Software Engineering</strong>
        <span className={styles.pipe}>||</span>
        <strong>SJSU</strong>
        <span className={styles.pipe}>||</span>
        <strong>AI &amp; ML Engineer</strong>
      </div>
      <p className={styles.heroTagline}>
        Research assistant building production-grade RAG systems, geospatial
        data pipelines, and locally-run LLM tooling. I like shipping retrieval
        that actually works at 0.95 faithfulness — and benchmarks that are
        reproducible.
      </p>
      <div className={styles.heroCtas}>
        <a href="#projects" className="pbtn">
          ▶ VIEW PROJECTS
        </a>
        <a href="#contact" className="pbtn gold">
          ✉ CONTACT ME
        </a>
      </div>

      <div className={styles.crates}>
        {CRATE_REWARDS.map((reward, i) => (
          <div
            key={i}
            className={`${styles.crate} ${hitCrates.has(i) ? styles.hit : ""}`}
            style={{ animationDelay: `${i * 0.3}s` }}
            role="button"
            tabIndex={0}
            aria-label={`Mystery crate ${i + 1}`}
            onClick={() => hitCrate(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") hitCrate(i);
            }}
            data-reward={reward}
          >
            ?
          </div>
        ))}
      </div>

      <div className={styles.ground} aria-hidden="true">
        <div className={styles.runner}>
          <svg
            viewBox="0 0 12 14"
            width="48"
            height="56"
            style={{ position: "absolute", top: 0, left: 0, imageRendering: "pixelated" }}
            aria-hidden="true"
          >
            <rect x="3" y="0" width="6" height="2" fill="#E52521" />
            <rect x="2" y="1" width="8" height="1" fill="#E52521" />
            <rect x="3" y="2" width="6" height="3" fill="#FFD9B3" />
            <rect x="6" y="3" width="2" height="1" fill="#222" />
            <rect x="2" y="5" width="8" height="3" fill="#4a90e2" />
            <rect x="4" y="6" width="4" height="1" fill="#FBD000" />
            <rect x="0" y="6" width="2" height="2" fill="#FFD9B3" />
            <rect x="10" y="6" width="2" height="2" fill="#FFD9B3" />
          </svg>
          <div className={styles.legs}>
            <svg
              viewBox="0 0 12 4"
              width="48"
              height="16"
              style={{ imageRendering: "pixelated" }}
              aria-hidden="true"
            >
              <rect x="3" y="0" width="2" height="3" fill="#222" />
              <rect x="7" y="1" width="2" height="3" fill="#222" />
              <rect x="2" y="3" width="3" height="1" fill="#43B047" />
              <rect x="7" y="3" width="3" height="1" fill="#43B047" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
