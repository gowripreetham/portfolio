import styles from "./Projects.module.css";

const RAG_POSITIONS = [
  [10, 20], [50, 10], [85, 25], [20, 55],
  [55, 50], [80, 60], [35, 80], [70, 85],
];

export default function CartridgeScreen({
  type,
}: {
  type: "rag" | "bench" | "geo";
}) {
  if (type === "rag") {
    return (
      <div className={styles.screenRag} aria-hidden="true">
        <div className={styles.nodes}>
          {RAG_POSITIONS.map(([x, y], i) => (
            <div
              key={i}
              className={styles.pixNode}
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </div>
      </div>
    );
  }
  if (type === "bench") {
    return (
      <div className={styles.screenBench} aria-hidden="true">
        <div className={`${styles.bar} ${styles.long}`} />
        <div className={`${styles.bar} ${styles.med}`} />
        <div className={`${styles.bar} ${styles.long}`} />
        <div className={`${styles.bar} ${styles.short}`} />
        <div className={`${styles.bar} ${styles.med}`} />
      </div>
    );
  }
  return (
    <div className={styles.screenGeo} aria-hidden="true">
      <div className={styles.geoGrid} />
      <div className={styles.pin} style={{ top: "30%", left: "25%" }} />
      <div className={styles.pin} style={{ top: "50%", left: "60%" }} />
      <div className={styles.pin} style={{ top: "65%", left: "40%" }} />
      <div className={styles.pin} style={{ top: "40%", left: "75%" }} />
    </div>
  );
}
