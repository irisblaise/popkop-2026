import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { GameCard, GameFeature } from "@/components/GameCards";
import { Marquee } from "@/components/Marquee";
import { Mascot } from "@/components/Mascot";
import { Photo } from "@/components/Photo";
import { QuoteText } from "@/components/QuoteText";
import { getGames, getSettings } from "@/content";
import styles from "./home.module.css";

const AUDIENCES = ["Binnen & buiten", "Bedrijfsuitjes", "Festivals", "Straatfeesten", "Teambuilding"];

export default async function HomePage() {
  const [games, settings] = await Promise.all([getGames(), getSettings()]);
  const [featured, ...rest] = games;

  return (
    <>
      {/* HERO */}
      <section className={`wrap ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={styles.badge}>
            <span aria-hidden="true" className={styles.badgeDot} />
            Life Size Action Games
          </p>
          <h1 className={styles.heroTitle}>
            Spelen op <span className={styles.highlight}>ware grootte</span> voor jouw evenement.
          </h1>
          <p className="lead" style={{ maxWidth: 560 }}>
            Energieke games voor binnen en buiten die mensen in beweging brengen, laten samenwerken en vooral heel veel lol bezorgen. Voor straatfeesten, bedrijfsuitjes en grote festivals.
          </p>
          <div className={styles.actions}>
            <Link href="/games" className="btn btn--dark">
              Bekijk onze games
            </Link>
            <Link href="/contact" className="btn">
              Plan een spel
            </Link>
          </div>
          <ul className={styles.audiences}>
            {AUDIENCES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>

        <div className={styles.heroArt}>
          <div aria-hidden="true" className={styles.circle} />
          <div className={styles.heroMascot}>
            <Mascot size={340} label="De POPKOP-poppenkop" />
          </div>
          {games[0] && (
            <figure className={`${styles.polaroid} ${styles.polaroidLeft}`}>
              <Photo img={games[0].cover} ratio="5 / 4" framed={false} sizes="200px" />
              <figcaption>{games[0].name}</figcaption>
            </figure>
          )}
          {games[1] && (
            <figure className={`${styles.polaroid} ${styles.polaroidRight}`}>
              <Photo img={games[1].cover} ratio="5 / 4" framed={false} sizes="200px" />
              <figcaption>{games[1].name}</figcaption>
            </figure>
          )}
          <div className={styles.sticker}>
            Ook op
            <br />
            maat!
          </div>
        </div>
      </section>

      <Marquee items={[...games.map((g) => g.name), "Custom Games"]} />

      {/* GAMES */}
      <section id="games" className="wrap section stack" style={{ gap: 48 }}>
        <div className={styles.sectionHead}>
          <div className="stack" style={{ gap: 14, maxWidth: 680 }}>
            <p className="eyebrow">Onze games</p>
            <h2 className="h-lg">Kies je spel. Of combineer ze allemaal.</h2>
          </div>
          <p style={{ maxWidth: 400 }}>Meerdere games zijn te combineren tot één aanbod op maat van jouw evenement.</p>
        </div>
        {featured && <GameFeature game={featured} />}
        <div className="grid-auto">
          {rest.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <section className="wrap" style={{ paddingBottom: 64 }}>
        <div className={`${styles.quoteCard}`}>
          <QuoteText quote={settings.quotes.home} className={styles.quoteText} />
        </div>
      </section>

      {/* CUSTOM */}
      <section className="wrap section split">
        <div className="stack">
          <p className="eyebrow">Custom &amp; nieuw</p>
          <h2 className="h-lg">Een game met jouw logo erop?</h2>
          <p className="lead">
            POPKOP ontwerpt, bouwt en test continu nieuwe games en prototypes. Op aanvraag maken we een game op maat, met jouw branding of logo.
          </p>
          <Link href="/custom-games" className="btn btn--dark" style={{ marginTop: 8 }}>
            Bekijk custom games
          </Link>
        </div>
        <div className={styles.duo}>
          <Photo img={{ src: "/images/over/prototype.jpg", alt: "Witte prototypehand met schuifblokjes" }} ratio="3 / 4" className={styles.tiltLeft} />
          <Photo img={{ src: "/images/over/speelgoed.jpg", alt: "Kleurrijk speelgoed netjes gerangschikt" }} ratio="3 / 4" className={styles.tiltRight} />
        </div>
      </section>

      {/* ABOUT */}
      <section className="band" style={{ background: "var(--skin)" }}>
        <div className="wrap section split">
          <div className={styles.arch}>
            <Photo img={{ src: "/images/over/roderick.png", alt: "Roderick van Dijken in een harig kostuum" }} ratio="1 / 1.9" framed={false} sizes="300px" className={styles.archImg} />
          </div>
          <div className="stack" style={{ flexGrow: 2 }}>
            <p className="eyebrow" style={{ color: "#6b3f22" }}>
              Over POPKOP
            </p>
            <h2 className="h-lg">Even geen serieuze volwassene zijn.</h2>
            <p className="lead">
              POPKOP is opgericht door Roderick van Dijken. Tijdens zijn studie productontwerp aan ArtEZ raakte hij gefascineerd door hoe design en spel mensen kunnen verrassen, activeren en samenbrengen.
            </p>
            <p className="lead">Het doel: simpele, toegankelijke games die je tóch uitdagen. Een pauze van het serieuze volwassen leven.</p>
            <p className={styles.smallQuote}>
              “{settings.quotes.child.text}”
              <span className={styles.smallQuoteAuthor}>— {settings.quotes.child.author} —</span>
            </p>
            <Link href="/over" className="btn">
              Meer over ons
            </Link>
          </div>
        </div>
      </section>

      <div style={{ paddingTop: 64 }}>
        <CtaBand />
      </div>
    </>
  );
}
