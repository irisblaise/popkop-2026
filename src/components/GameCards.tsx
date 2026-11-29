import Link from "next/link";
import type { Game } from "@/content/types";
import { Photo } from "./Photo";
import styles from "./GameCards.module.css";

const chipClass = (accent: Game["accent"]) => `chip chip--${accent}`;

/** Kleine kaart: homepage-grid en "Combineer met". */
export function GameCard({ game }: { game: Game }) {
  return (
    <article className={`card clickable ${styles.card}`}>
      <Photo img={game.cover} ratio="4 / 3" framed={false} className={styles.cardImg} sizes="(max-width: 800px) 100vw, 33vw" />
      <div className={styles.cardBody}>
        <span className={chipClass(game.accent)}>{game.tags.split("·")[0].trim()}</span>
        <h3 className={styles.cardTitle}>{game.name}</h3>
        <p className={styles.cardText}>{game.summary}</p>
        <Link href={`/games/${game.slug}`} className={`stretched ${styles.more}`}>
          Meer informatie <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

/** Grote uitgelichte kaart (Battle Blocks op de homepage). */
export function GameFeature({ game }: { game: Game }) {
  return (
    <article className={`clickable ${styles.feature}`}>
      <Photo img={game.cover} ratio="auto" framed={false} className={styles.featureImg} sizes="(max-width: 800px) 100vw, 50vw" />
      <div className={styles.featureBody}>
        <span className={styles.featureTag}>{game.tags}</span>
        <h3 className="h-lg">{game.name}</h3>
        <p className="lead">{game.summary}</p>
        <Link href={`/games/${game.slug}`} className="btn stretched">
          Meer over {game.name}
        </Link>
      </div>
    </article>
  );
}

/** Rij op het games-overzicht, beeld en tekst om en om. */
export function GameRow({ game, flip }: { game: Game; flip?: boolean }) {
  const chips = [game.stats[0], game.stats[2]].filter(Boolean);
  return (
    <article className={`card clickable ${styles.row} ${flip ? styles.flip : ""}`}>
      <Photo img={game.cover} ratio="auto" framed={false} className={styles.rowImg} sizes="(max-width: 800px) 100vw, 50vw" />
      <div className={styles.rowBody}>
        <span className={chipClass(game.accent)}>{game.tags}</span>
        <h2 className={styles.rowTitle}>{game.name}</h2>
        <p>{game.summary}</p>
        <div className={styles.statChips}>
          {chips.map((s) => (
            <span key={s.label}>
              {s.label}: {s.value}
            </span>
          ))}
        </div>
        <div className={styles.rowActions}>
          <Link href={`/games/${game.slug}`} className="btn btn--yellow btn--sm stretched">
            Meer informatie
          </Link>
          <strong>{game.price}</strong>
        </div>
      </div>
    </article>
  );
}
