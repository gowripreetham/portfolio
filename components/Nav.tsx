"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Nav.module.css";

const SECTIONS = ["about", "experience", "projects", "skills", "contact"];
const NAV_ITEMS = [
  { href: "#about", label: "W1·ABOUT" },
  { href: "#experience", label: "W2·EXP" },
  { href: "#projects", label: "W3·PROJ" },
  { href: "#skills", label: "W4·SKILLS" },
  { href: "#contact", label: "W5·CONTACT" },
];

export default function Nav({ initialCoins }: { initialCoins: number }) {
  const [activeSection, setActiveSection] = useState("about");
  const [coinCount, setCoinCount] = useState(initialCoins);

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id));
    function onScroll() {
      let cur = "about";
      const y = window.scrollY + 200;
      els.forEach((s) => {
        if (s && s.offsetTop <= y) cur = s.id;
      });
      setActiveSection(cur);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onCoin(e: CustomEvent<number>) {
      setCoinCount(e.detail);
    }
    window.addEventListener("coincount" as never, onCoin as EventListener);
    return () =>
      window.removeEventListener("coincount" as never, onCoin as EventListener);
  }, []);

  return (
    <nav className={styles.topnav}>
      <Link href="/" className={styles.brand} aria-label="GPG.SYS home">
        <div className={styles.dot} aria-hidden="true" />
        GPG.SYS
      </Link>
      <ul className={styles.navWorlds}>
        {NAV_ITEMS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={
                activeSection === href.slice(1) ? styles.active : undefined
              }
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.coinCounter} title="Coins collected">
        <div className={styles.coin} aria-hidden="true" />
        <span>x {String(coinCount).padStart(3, "0")}</span>
      </div>
    </nav>
  );
}
