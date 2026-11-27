import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Photo } from "@/components/Photo";
import { getGames, getSettings } from "@/content";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Vraag vrijblijvend een boeking aan voor Battle Blocks, Splash Attack, Blow Ball, Nightminton of een custom game.",
};

export default async function ContactPage() {
  const [games, settings] = await Promise.all([getGames(), getSettings()]);
  return (
    <section className="wrap split" style={{ alignItems: "flex-start", paddingTop: 80, paddingBottom: 104 }}>
      <div className="stack" style={{ gap: 24 }}>
        <p className="eyebrow">Contact</p>
        <h1 className="h-xl">Neem contact op</h1>
        <p className="lead">
          Enthousiast geworden en klaar om een boeking aan te vragen? Vermeld dan om welk(e) spel(len) het gaat, de data, de details van het evenement en eventuele andere vragen of opmerkingen. Dan neemt POPKOP snel contact op!
        </p>
        <div className={`stack ${styles.contactLinks}`} style={{ gap: 10 }}>
          <a href={`mailto:${settings.email}`}>
            <span aria-hidden="true" className={styles.iconBox} style={{ background: "var(--yellow)" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            {settings.email}
          </a>
          <a href={settings.instagramUrl}>
            <span aria-hidden="true" className={styles.iconBox} style={{ background: "var(--blue)" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </span>
            Volg ons: {settings.instagram}
          </a>
        </div>
        <Photo img={{ src: "/images/games/battle-blocks-arena.jpg", alt: "Battle Blocks-arena vol gekleurde blokken op een festival" }} ratio="3 / 2" />
      </div>
      <ContactForm games={games.map((g) => g.name)} />
    </section>
  );
}
