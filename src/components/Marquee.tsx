import styles from "./Marquee.module.css";

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className={styles.strip} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.group}>
            {row.map((item, i) => (
              <span key={`${copy}-${i}`} className={styles.item}>
                {item}
                <span className={i % 2 ? styles.dot : styles.square} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
