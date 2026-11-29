import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Photo } from "@/components/Photo";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Custom games",
  description: "Een spel op maat voor jouw evenement, met jouw logo of huisstijl. POPKOP ontwerpt en bouwt custom games.",
};

const WHY = [
  "Uniek en volledig afgestemd op jouw evenement",
  "Mogelijkheid tot branding & logo-integratie",
  "Creatief, verrassend en interactief",
  "Een ervaring die deelnemers nog lang bijblijft",
];
const COLORS = ["var(--yellow)", "var(--blue)", "var(--skin)", "var(--white)"];

export default function CustomGamesPage() {
  return (
    <>
      <section className="wrap split" style={{ paddingTop: 80, paddingBottom: 72 }}>
        <div className="stack" style={{ gap: 22 }}>
          <p className="eyebrow">Custom &amp; nieuw</p>
          <h1 className="h-xl" style={{ fontSize: "clamp(38px, 5.4vw, 78px)" }}>
            Een spel op maat voor jouw evenement.
          </h1>
          <p className="lead">
            Soms wil je nét dat beetje extra. Een spel dat helemaal aansluit bij jouw evenement, thema of doelgroep. Met Custom Games maakt POPKOP spellen op maat, speciaal ontworpen om jouw publiek te verrassen, activeren en samen te brengen.
          </p>
          <Link href="/contact" className="btn btn--dark">
            Bespreek je idee
          </Link>
        </div>
        <Photo img={{ src: "/images/over/studio.jpg", alt: "Ontwerper werkt aan een spelprototype in de studio" }} ratio="4 / 3" priority />
      </section>

      <section className="wrap stack" style={{ gap: 36, paddingTop: 24, paddingBottom: 96 }}>
        <h2 className="h-lg">Waarom een Custom Game?</h2>
        <div className="grid-auto" style={{ gap: 24 }}>
          {WHY.map((text, i) => (
            <div key={text} className={`${styles.tile}`} style={{ background: COLORS[i] }}>
              <span aria-hidden="true" className={styles.tileNum}>
                0{i + 1}
              </span>
              <span className={styles.tileText}>{text}</span>
            </div>
          ))}
        </div>
        <p className="lead" style={{ maxWidth: 780 }}>
          Heb jij een idee of wil je je merk in de spotlight zetten met een branded game? Neem contact op en laat POPKOP jouw Custom Game ontwikkelen!
        </p>
      </section>

      <section className="band" style={{ background: "var(--skin)" }}>
        <div className="wrap section split">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}>
            <Photo img={{ src: "/images/over/prototype.jpg", alt: "Witte prototypehand met schuifblokjes" }} ratio="3 / 4" />
            <div style={{ marginTop: 48 }}>
              <Photo img={{ src: "/images/over/speelgoed.jpg", alt: "Kleurrijk speelgoed netjes gerangschikt" }} ratio="3 / 4" />
            </div>
          </div>
          <div className="stack" style={{ gap: 32 }}>
            <div className="stack" style={{ gap: 14 }}>
              <h2 className="h-md">Jouw idee, onze creativiteit</h2>
              <p className="lead">
                Of je nu een festival organiseert, een bedrijfsuitje plant of een originele publieksactiviteit zoekt: wij vertalen jouw wensen naar een uniek spelconcept dat perfect past bij de sfeer van jouw evenement.
              </p>
            </div>
            <div className="stack" style={{ gap: 14 }}>
              <h2 className="h-md">Jouw logo in het spel</h2>
              <p className="lead">
                Wil je jouw logo of huisstijl verwerken? Geen probleem! We personaliseren bestaande POPKOP-games of volledig nieuwe spellen met jouw branding. Zo wordt het spel niet alleen een belevenis, maar ook een krachtige manier om je merk te laten zien.
              </p>
            </div>
          </div>
        </div>
      </section>


      <div style={{ paddingTop: 56 }}>
        <CtaBand />
      </div>
    </>
  );
}
