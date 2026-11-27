import Link from "next/link";
import { Mascot } from "./Mascot";
import styles from "./CtaBand.module.css";

export function CtaBand() {
  return (
    <section className="wrap" style={{ paddingTop: 40, paddingBottom: 104 }}>
      <div className={styles.band}>
        <div className={styles.left}>
          <div className={styles.mascot}>
            <Mascot size={120} />
          </div>
          <div className="stack" style={{ gap: 10 }}>
            <h2 className="h-md">Zin om te spelen?</h2>
            <p className="lead">Vertel ons over je evenement en we sturen je een voorstel op maat.</p>
          </div>
        </div>
        <Link href="/contact" className="btn btn--dark">
          Boek nu
        </Link>
      </div>
    </section>
  );
}
