import type { Metadata } from "next";
import { getSettings } from "@/content";
import styles from "../pages.module.css";

export const metadata: Metadata = { title: "Juridische verklaring" };

export default async function LegalPage() {
  const { legal } = await getSettings();
  return (
    <section className="wrap stack" style={{ gap: 40, maxWidth: 960, paddingTop: 80, paddingBottom: 96 }}>
      <div className="stack" style={{ gap: 16 }}>
        <p className="eyebrow">Juridisch</p>
        <h1 className="h-page">Juridische verklaring</h1>
      </div>
      <dl className={styles.legal}>
        {legal.rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="stack" style={{ gap: 16 }}>
        <h2 style={{ fontSize: 28 }}>Foto&apos;s van Unsplash</h2>
        <ul className={styles.credits}>
          {legal.photoCredits.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
