import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { GameCard } from "@/components/GameCards";
import { Photo } from "@/components/Photo";
import { getGame, getGames } from "@/content";
import styles from "../../pages.module.css";

type Props = { params: Promise<{ slug: string }> };

const accentVar = { yellow: "var(--yellow)", blue: "var(--blue)", skin: "var(--skin)" } as const;

export async function generateStaticParams() {
  const games = await getGames();
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = await getGame((await params).slug);
  if (!game) return {};
  return {
    title: game.name,
    description: game.summary,
    openGraph: { images: [game.hero.src] },
  };
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const [game, games] = await Promise.all([getGame(slug), getGames()]);
  if (!game) notFound();

  const others = games.filter((g) => g.slug !== game.slug).slice(0, 3);
  const title = game.titleLines?.length ? game.titleLines : [game.name];

  return (
    <>
      <section className="band" style={{ borderTop: 0 }}>
        <div className={`wrap ${styles.gameHero}`}>
          <nav aria-label="Kruimelpad" className={styles.crumbs}>
            <Link href="/games">Games</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{game.name}</span>
          </nav>
          <div className="split">
            <div className="stack" style={{ gap: 24 }}>
              <span className={`chip chip--${game.accent}`}>{game.tags}</span>
              <h1 className={styles.gameTitle}>
                {title.map((line, i) => (
                  <span key={line} style={{ display: "block" }}>
                    {line}
                    {i < title.length - 1 && " "}
                  </span>
                ))}
              </h1>
              <p className={styles.gameTagline}>{game.tagline}</p>
              <div className={styles.priceRow}>
                <Link href="/contact" className="btn btn--yellow">
                  Boek {game.name}
                </Link>
                <span>{game.price}</span>
              </div>
            </div>
            <Photo img={game.hero} ratio="5 / 4" priority />
          </div>
        </div>
      </section>

      <section className="wrap section split" style={{ alignItems: "flex-start" }}>
        <div className="stack">
          <p className="eyebrow">Over het spel</p>
          <h2 className="h-md">Zo werkt het</h2>
          {game.body.map((p) => (
            <p key={p.slice(0, 40)} className="lead">
              {p}
            </p>
          ))}
        </div>
        <div className="stack" style={{ gap: 16 }}>
          <p className="eyebrow">In het kort</p>
          <dl className={styles.stats} style={{ margin: 0 }}>
            {game.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.statLabel}>{s.label}</dt>
                <dd className={styles.statValue} style={{ margin: 0 }}>
                  {s.value}
                </dd>
                {s.note && <dd className={styles.statNote} style={{ margin: 0 }}>{s.note}</dd>}
              </div>
            ))}
          </dl>
          <div className={styles.priceBox} style={{ background: accentVar[game.accent] }}>
            <strong>{game.price}</strong>
            <Link href="/contact" style={{ fontWeight: 700, padding: "8px 0" }}>
              Vraag beschikbaarheid aan →
            </Link>
          </div>
        </div>
      </section>

      {game.gallery.length > 0 && (
        <section className="wrap stack" style={{ gap: 28, paddingBottom: 64 }}>
          <p className="eyebrow">Foto&apos;s</p>
          <div className={styles.gallery}>
            {game.gallery.map((img) => (
              <Photo key={img.src} img={img} sizes="(max-width: 800px) 100vw, 25vw" />
            ))}
          </div>
        </section>
      )}

      <section className="wrap stack" style={{ gap: 28, paddingTop: 48, paddingBottom: 40 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
          <h2 className="h-md">Combineer met</h2>
          <Link href="/games" style={{ fontWeight: 700, padding: "8px 0" }}>
            Alle games →
          </Link>
        </div>
        <div className="grid-auto">
          {others.map((g) => (
            <GameCard key={g.slug} game={g} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
