import Link from "next/link";
import SubNav from "./SubNav";
import styles from "./DetailPage.module.css";
import type { PContent, Badge, ScoreCard, FlowItem } from "@/content/projects";

interface DetailPageProps {
  breadcrumb: { world: string; cur: string };
  backHash: string;
  eyebrow: string;
  h1: string;
  h1Acc?: string;
  h1AccSuffix?: string;
  tagline: string;
  dates?: string;
  badges: Badge[];
  githubUrl?: string;
  sections: { num: string; title: string; content: PContent[] }[];
  footerMeta: string;
}

export default function DetailPage({
  breadcrumb,
  backHash,
  eyebrow,
  h1,
  h1Acc,
  h1AccSuffix,
  tagline,
  dates,
  badges,
  githubUrl,
  sections,
  footerMeta,
}: DetailPageProps) {
  return (
    <>
      <SubNav
        world={breadcrumb.world}
        cur={breadcrumb.cur}
        backHash={backHash}
      />
      <main className={styles.page}>
        <div className={styles.pageHero}>
          <div className={styles.eyebrow}>{eyebrow}</div>
          <h1>
            {h1}
            {h1Acc && <span className={styles.acc}>{h1Acc}</span>}
            {h1AccSuffix && h1AccSuffix.split("\n").map((part, i) =>
              i === 0 ? part : <br key={i} />
            )}
          </h1>
          <p className={styles.tagline}>{tagline}</p>
          {dates && <p className={styles.dates}>{dates}</p>}
          <div className={styles.badgeRow}>
            {badges.map((b) => (
              <span
                key={b.label}
                className={`${styles.badge} ${b.color && b.color !== "default" ? styles[b.color] : ""}`}
              >
                <span className={styles.dotb} />
                {b.label}
              </span>
            ))}
          </div>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.starBtn}
            >
              <span className={styles.starIco} aria-hidden="true" />
              VIEW ON GITHUB
            </a>
          )}
        </div>

        {sections.map((sec) => (
          <section className={styles.pSection} key={sec.num}>
            <h2>
              <span className={styles.secNum}>{sec.num}</span>
              {sec.title}
            </h2>
            {sec.content.map((c, ci) => (
              <ContentBlock key={ci} block={c} />
            ))}
          </section>
        ))}

        <div className={styles.pFoot}>
          <span className={styles.meta}>{footerMeta}</span>
          <Link
            href={`/#${backHash}`}
            className={styles.warpBack}
            aria-label="Warp back to portfolio"
          >
            <span className={styles.warpLabel}>▲ WARP</span>
            <div className={styles.pipeTop} />
            <div className={styles.pipeBody}>◄◄</div>
          </Link>
        </div>
      </main>
    </>
  );
}

function ContentBlock({ block }: { block: PContent }) {
  if (block.type === "p") {
    return (
      <p
        className={styles.bodyP}
        dangerouslySetInnerHTML={{ __html: block.html }}
      />
    );
  }
  if (block.type === "h3") {
    return <h3 className={styles.bodyH3}>{block.text}</h3>;
  }
  if (block.type === "flow") {
    return (
      <div className={styles.flow}>
        {block.nodes.map((n, i) => {
          if ("arrow" in n) {
            return (
              <span key={i} className={styles.flowArrow}>
                →
              </span>
            );
          }
          const fn = n as { label: string; variant?: string };
          return (
            <div
              key={i}
              className={`${styles.flowNode} ${fn.variant === "hi" ? styles.hi : fn.variant === "re" ? styles.re : ""}`}
            >
              {fn.label}
            </div>
          );
        })}
      </div>
    );
  }
  if (block.type === "scoreboard") {
    return (
      <div className={styles.scoreboard}>
        {block.cards.map((card: ScoreCard, i: number) => (
          <div className={styles.scoreCard} key={i}>
            <div
              className={`${styles.sv} ${card.valueColor === "red" ? styles.red : card.valueColor === "green" ? styles.green : ""}`}
            >
              {card.value}
            </div>
            <div className={styles.sl}>
              {card.label.split("\n").map((line, li) => (
                <span key={li}>
                  {line}
                  {li < card.label.split("\n").length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (block.type === "callout") {
    return (
      <div className={styles.callout}>
        <div className={styles.cLbl}>{block.label}</div>
        <p className={styles.bodyP}>{block.text}</p>
      </div>
    );
  }
  if (block.type === "takes") {
    return (
      <div className={styles.takeList}>
        {block.items.map((item) => (
          <div className={styles.take} key={item.num}>
            <div className={styles.tNum}>{item.num}</div>
            <div className={styles.tBody}>
              <h4>{item.title}</h4>
              <p dangerouslySetInnerHTML={{ __html: item.body }} />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return null;
}
