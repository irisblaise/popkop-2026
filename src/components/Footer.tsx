import Link from "next/link";
import styles from "./Footer.module.css";

export function Footer({ instagramUrl }: { instagramUrl: string }) {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.word}>
            <span style={{ color: "var(--yellow)" }}>POP</span>
            <span style={{ color: "var(--blue)" }}>KOP</span>
          </span>
          <span className={styles.tag}>Life Size Action Games</span>
        </div>
        <nav aria-label="Footer" className={styles.nav}>
          <Link href="/games">Games</Link>
          <Link href="/over">Over</Link>
          <Link href="/contact">Contact</Link>
          <a href={instagramUrl}>Instagram</a>
          <Link href="/juridische-verklaring">Juridische verklaring</Link>
        </nav>
      </div>
    </footer>
  );
}
