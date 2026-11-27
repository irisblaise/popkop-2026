import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Mascot } from "@/components/Mascot";
import { Photo } from "@/components/Photo";
import { QuoteText } from "@/components/QuoteText";
import { getSettings } from "@/content";
import home from "../home.module.css";
import styles from "../pages.module.css";

export const metadata: Metadata = {
  title: "Over",
  description: "POPKOP is opgericht door Roderick van Dijken. Grote, fysieke live action games zonder schermen: puur spelen.",
};

const VISION = [
  "eenvoudig te begrijpen zijn, maar tóch uitdagen",
  "samenwerking en sociaal contact stimuleren",
  "bovenal zorgen voor lachende gezichten en onvergetelijke momenten",
];
const COLORS = ["var(--yellow)", "var(--blue)", "var(--skin)"];

export default async function OverPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="band" style={{ background: "var(--blue)", borderTop: 0 }}>
        <div className="wrap section" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 48 }}>
          <div style={{ flex: "2 1 520px", minWidth: 0 }}>
            <QuoteText quote={settings.quotes.about} className={styles.aboutHero} />
          </div>
          <div style={{ flex: "0 1 280px", display: "flex", justifyContent: "center", transform: "rotate(8deg)" }}>
            <Mascot size={260} />
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <div className={home.arch}>
          <Photo img={{ src: "/images/over/roderick.png", alt: "Roderick van Dijken in een harig kostuum" }} ratio="1 / 1.9" framed={false} sizes="300px" className={home.archImg} />
        </div>
        <div className="stack" style={{ flexGrow: 2 }}>
          <p className="eyebrow">Over POPKOP</p>
          <h1 className="h-lg">Van zelfverzonnen spelletjes tot POPKOP.</h1>
          <p className="lead">Spelen heeft Roderick van Dijken altijd gefascineerd. Al sinds zijn jeugd verzon hij zijn eigen spellen, van eenvoudige bordspellen tot creatieve prototypes.</p>
          <p className="lead">
            Tijdens zijn studie Product Design aan de kunstacademie ArtEZ ontdekte hij hoe je met vormgeving en spelbeleving mensen kunt <strong>verrassen, activeren en samenbrengen</strong>. Wat begon als een persoonlijke hobby groeide langzaam uit tot POPKOP.
          </p>
        </div>
      </section>

      <section className="wrap stack" style={{ gap: 32, paddingBottom: 96 }}>
        <div className="stack" style={{ maxWidth: 820 }}>
          <p className="eyebrow">Onze visie</p>
          <h2 className="h-lg">Even weer kind zijn.</h2>
          <p className="lead">
            In een wereld die vaak serieus en volwassen is, kan spelen een krachtige tegenhanger bieden. Spelen betekent even vrijheid ervaren, je laten meeslepen door het moment en simpelweg plezier maken. Daarom ontwerpt POPKOP grote &amp; fysieke live action games die:
          </p>
        </div>
        <ul className="grid-auto" style={{ listStyle: "none", margin: 0, padding: 0, gap: 24 }}>
          {VISION.map((text, i) => (
            <li key={text} className={`drop ${styles.tile}`} style={{ background: COLORS[i] }}>
              <span aria-hidden="true" className={styles.check}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </span>
              <span className={styles.tileText}>{text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`band ${styles.dark}`}>
        <div className="wrap section split">
          <div className="stack">
            <p className="eyebrow" style={{ color: "var(--yellow)" }}>
              Waarom POPKOP anders is
            </p>
            <h2 className="h-lg">Geen schermen. Geen knoppen. Puur spelen.</h2>
            <p className="lead">
              De spellen van POPKOP zijn fysiek, vrolijk en uniek. Vaak zijn ze geïnspireerd op digitale of kleinere spellen, maar door ze levensgroot en tastbaar te maken ontstaat er een totaal andere beleving, vaak veel leuker dan het origineel.
            </p>
            <p className="lead">We kiezen heel bewust voor spellen zonder digitale elementen: puur bewegen, verbeelden en ervaren. Dat maakt onze spellen niet alleen leuk om te doen, maar ook leuk om te zien.</p>
          </div>
          <div style={{ transform: "rotate(-1.5deg)" }}>
            <Photo img={{ src: "/images/over/schets.jpg", alt: "Schetsen van levensgrote spelblokken" }} ratio="3 / 2" className={styles.sketch} />
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <div style={{ maxWidth: 520 }}>
          <Photo img={{ src: "/images/over/blokken.jpg", alt: "Iemand ligt ontspannen tussen de Battle Blocks" }} ratio="1 / 1" />
        </div>
        <div className="stack">
          <p className="eyebrow">Onze missie</p>
          <h2 className="h-lg">Samen lachen, samen spelen.</h2>
          <p className="lead">
            Met POPKOP willen we evenementen, festivals en bedrijfsuitjes een extra dimensie geven. Onze spellen draaien niet om winnen of verliezen, maar om de ervaring: samen herinneringen maken.
          </p>
          <p className="lead">We willen een sfeer creëren die je herinnert aan de zorgeloze zomers van je kindertijd, waar plezier en energie voorop staan.</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
