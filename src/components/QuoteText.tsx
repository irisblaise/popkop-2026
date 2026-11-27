import type { Quote } from "@/content/types";
import styles from "./QuoteText.module.css";

/** Quote met grote gele aanhalingstekens direct aan begin en eind van de tekst. */
export function QuoteText({ quote, className }: { quote: Quote; className?: string }) {
  return (
    <figure className={`${styles.figure} ${className ?? ""}`}>
      <blockquote className={styles.text}>
        <span aria-hidden="true" className={`${styles.mark} ${styles.open}`}>“</span>
        {quote.text}
        <span aria-hidden="true" className={`${styles.mark} ${styles.close}`}>”</span>
      </blockquote>
      <figcaption className={styles.author}>— {quote.author}</figcaption>
    </figure>
  );
}
