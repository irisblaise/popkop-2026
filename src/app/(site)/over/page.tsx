import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Photo } from "@/components/Photo";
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

const BLOCKS = [
  <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round"><rect x="2" y="2" width="11" height="11" rx="1.5" /><rect x="2" y="13" width="11" height="11" rx="1.5" /><rect x="2" y="24" width="11" height="11" rx="1.5" /><rect x="13" y="24" width="11" height="11" rx="1.5" /></svg>,
  <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round"><rect x="2" y="2" width="11" height="11" rx="1.5" /><rect x="13" y="2" width="11" height="11" rx="1.5" /><rect x="24" y="2" width="11" height="11" rx="1.5" /><rect x="13" y="13" width="11" height="11" rx="1.5" /></svg>,
  <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round"><rect x="13" y="2" width="11" height="11" rx="1.5" /><rect x="24" y="2" width="11" height="11" rx="1.5" /><rect x="2" y="13" width="11" height="11" rx="1.5" /><rect x="13" y="13" width="11" height="11" rx="1.5" /></svg>,
];

export default function OverPage() {
  return (
    <>
      <section className="wrap section split">
        <div className={home.arch}>
          <Photo img={{ src: "/images/over/roderick.png", alt: "Roderick van Dijken in een harig kostuum" }} ratio="1 / 1.9" framed={false} sizes="300px" className={home.archImg} />
        </div>
        <div className="stack" style={{ flexGrow: 2 }}>
          <p className="eyebrow">Over POPKOP</p>
          <h1 className="h-page">Van zelfverzonnen spelletjes tot POPKOP.</h1>
          <p className="lead">Spelen heeft Roderick van Dijken altijd gefascineerd. Al sinds zijn jeugd verzon hij zijn eigen spellen, van eenvoudige bordspellen tot creatieve prototypes.</p>
          <p className="lead">
            Tijdens zijn studie Product Design aan de kunstacademie ArtEZ ontdekte hij hoe je met vormgeving en spelbeleving mensen kunt <strong>verrassen, activeren en samenbrengen</strong>. Wat begon als een persoonlijke hobby groeide langzaam uit tot POPKOP.
          </p>
        </div>
      </section>

      <div className="band" style={{ background: "var(--blue)" }}>
        <section className="wrap stack" style={{ gap: 32, paddingTop: 96, paddingBottom: 72 }}>
          <div className="stack" style={{ maxWidth: 820 }}>
            <p className="eyebrow" style={{ color: "var(--ink)" }}>
              Onze visie
            </p>
            <h2 className="h-lg">Even weer kind zijn.</h2>
            <p className="lead">
              In een wereld die vaak serieus en volwassen is, kan spelen een krachtige tegenhanger bieden. Spelen betekent even vrijheid ervaren, je laten meeslepen door het moment en simpelweg plezier maken. Daarom ontwerpt POPKOP grote &amp; fysieke live action games die:
            </p>
          </div>
          <ul className={styles.checkList}>
            {VISION.map((text, i) => (
              <li key={text}>
                {BLOCKS[i % BLOCKS.length]}
                {text}
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap split" style={{ paddingTop: 32, paddingBottom: 104 }}>
          <div style={{ maxWidth: 520 }}>
            <Photo img={{ src: "/images/over/blokken.jpg", alt: "Iemand ligt ontspannen tussen de Battle Blocks" }} ratio="1 / 1" />
          </div>
          <div className="stack">
            <p className="eyebrow" style={{ color: "var(--ink)" }}>
              Onze missie
            </p>
            <h2 className="h-lg">Samen lachen, samen spelen.</h2>
            <p className="lead">
              Met POPKOP willen we evenementen, festivals en bedrijfsuitjes een extra dimensie geven. Onze spellen draaien niet om winnen of verliezen, maar om de ervaring: samen herinneringen maken.
            </p>
            <p className="lead">We willen een sfeer creëren die je herinnert aan de zorgeloze zomers van je kindertijd, waar plezier en energie voorop staan.</p>
          </div>
        </section>
      </div>

      <section>
        <div className="wrap section split">
          <div className="stack">
            <p className="eyebrow">
              Waarom POPKOP anders is
            </p>
            <h2 className="h-lg">Geen schermen. Geen knoppen. Puur spelen.</h2>
            <p className="lead">
              De spellen van POPKOP zijn fysiek, vrolijk en uniek. Vaak zijn ze geïnspireerd op digitale of kleinere spellen, maar door ze levensgroot en tastbaar te maken ontstaat er een totaal andere beleving, vaak veel leuker dan het origineel.
            </p>
            <p className="lead">We kiezen heel bewust voor spellen zonder digitale elementen: puur bewegen, verbeelden en ervaren. Dat maakt onze spellen niet alleen leuk om te doen, maar ook leuk om te zien.</p>
          </div>
          <div>
            <Photo img={{ src: "/images/over/schets.jpg", alt: "Schetsen van levensgrote spelblokken" }} ratio="3 / 2" />
          </div>
        </div>
      </section>


      <div style={{ paddingTop: 56 }}>
        <CtaBand />
      </div>
    </>
  );
}
