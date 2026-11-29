import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { GameRow } from "@/components/GameCards";
import { Mascot } from "@/components/Mascot";
import { Photo } from "@/components/Photo";
import { getGames, getSettings, getTestimonials } from "@/content";
import type { Testimonial } from "@/content/types";
import styles from "../pages.module.css";
import rowStyles from "@/components/GameCards.module.css";

export const metadata: Metadata = {
  title: "Games",
  description: "Bekijk alle Life Size Action Games van POPKOP: Battle Blocks, Splash Attack, Blow Ball, Nightminton en custom games.",
};

export default async function GamesPage() {
  const [games, testimonials, settings] = await Promise.all([getGames(), getTestimonials(), getSettings()]);

  return (
    <>
      <section className={`wrap ${styles.pageHero}`}>
        <p className="eyebrow">Games</p>
        <h1 className="h-xl">Boek jouw unieke game!</h1>
        <p className="lead">
          Voor elk evenement verhuurt POPKOP unieke spellen die je nergens anders vindt. Onze Life Size Action Games zijn echte eye-catchers: vrolijk, fysiek en spectaculair om te zien.
        </p>
        <p style={{ color: "var(--muted)" }}>
          Niet alleen een geweldige ervaring voor de spelers, maar ook voor de toeschouwers die worden meegezogen in de energie. Of het nu gaat om een festival, teambuilding of ander event: onze games zorgen voor beweging, samenwerking en een flinke dosis fun.
        </p>
      </section>

      <section className="wrap stack" style={{ gap: 40, paddingTop: 24 }}>
        {games.map((game, i) => (
          <GameRow key={game.slug} game={game} flip={i % 2 === 1} />
        ))}

        <article className={`clickable ${rowStyles.row}`} style={{ position: "relative", background: "var(--skin)", border: "3px dashed var(--ink)" }}>
          <Photo img={{ src: "/images/over/prototype.jpg", alt: "Prototype van een nieuwe game" }} ratio="auto" framed={false} className={rowStyles.rowImg} sizes="(max-width: 800px) 100vw, 40vw" />
          <div className={rowStyles.rowBody} style={{ borderLeft: 0 }}>
            <span className="chip">Custom &amp; nieuw</span>
            <h2 className={rowStyles.rowTitle}>Custom Game?</h2>
            <p>POPKOP is constant bezig met het maken, ontwerpen en testen van nieuwe games en prototypes. Interesse in een custom game met branding en/of logo?</p>
            <Link href="/custom-games" className="btn stretched">
              Bekijk custom games
            </Link>
          </div>
        </article>
      </section>

      <section className="band" style={{ background: "var(--blue)", marginTop: 96 }}>
        <div className={`wrap section ${styles.proof}`}>
          <p className={styles.proofTitle}>
            Meer dan <span className={styles.proofNumber}>{settings.playersCount}</span> spelers!
          </p>
          <div className={styles.bubbles}>
            {testimonials[0] && <Bubble t={testimonials[0]} side="left" />}
            <Mascot size={240} label="De POPKOP-poppenkop" />
            {testimonials[1] && <Bubble t={testimonials[1]} side="right" />}
          </div>
        </div>
      </section>

      <div style={{ paddingTop: 64 }}>
        <CtaBand />
      </div>
    </>
  );
}

function Bubble({ t, side }: { t: Testimonial; side: "left" | "right" }) {
  return (
    <figure className={`${styles.bubble} ${side === "left" ? styles.bubbleLeft : styles.bubbleRight}`}>
      <blockquote>“{t.quote}”</blockquote>
      <figcaption>
        <strong>{t.name}</strong> — {t.organisation}
      </figcaption>
    </figure>
  );
}
