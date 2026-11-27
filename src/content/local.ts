import type { Game, LegalInfo, Quote, SiteSettings, Testimonial } from "./types";

/**
 * Lokale content: wordt gebruikt zolang er geen Sanity-project is gekoppeld
 * (zie .env.example). Teksten komen van de huidige popkop.nl.
 */

const g = (file: string, alt: string) => ({ src: `/images/games/${file}`, alt });

export const games: Game[] = [
  {
    slug: "battle-blocks",
    name: "Battle Blocks",
    titleLines: ["Battle", "Blocks"],
    tagline: "Bouw in 2 minuten de hoogste toren.",
    tags: "Teamwork · Snelheid · Strategie",
    accent: "yellow",
    summary:
      "Een fysiek en strategisch spel waarin teams levensgrote Tetrisblokken stapelen om in 2 minuten de hoogste toren te bouwen. Teamwork, snelheid en slimme keuzes bepalen de winnaar!",
    body: [
      "Een fysiek en strategisch spel waarin teams in een arena meer dan 130 levensgrote tetrisblokken van schuimrubber stapelen om in 2 minuten de hoogste toren te bouwen.",
      "Teamwork, snelheid en slimme keuzes bepalen de winnaar. Gegarandeerd spektakel!",
    ],
    stats: [
      { label: "Spelers per spel", value: "1vs1 tot 3vs3" },
      { label: "Spelers per uur", value: "50 – 150" },
      { label: "Speeloppervlak", value: "6 × 9 meter" },
      { label: "Spelduur", value: "2 minuten" },
    ],
    price: "Prijs op aanvraag",
    cover: g("battle-blocks.jpg", "Spelers bouwen samen een toren van gekleurde reuzenblokken"),
    hero: g("battle-blocks-hero.jpg", "Twee hoge torens van Battle Blocks op een festival"),
    gallery: [
      g("battle-blocks-1.jpg", "Spelers stapelen blokken aan het water"),
      g("battle-blocks-2.jpg", "Torens van gekleurde blokken in de arena"),
      g("battle-blocks-3.jpg", "Een speler juicht na het plaatsen van een blok"),
      g("battle-blocks-arena.jpg", "De Battle Blocks-arena vol blokken"),
    ],
    order: 1,
  },
  {
    slug: "splash-attack",
    name: "Splash Attack",
    titleLines: ["Splash", "Attack"],
    tagline: "Paintball, maar dan met water.",
    tags: "Zomer · Festivals · Water",
    accent: "blue",
    summary:
      "Een paintball-achtig spel met water! Teams proberen met krachtige waterpistolen de doelen van de tegenstanders te raken. Uniek en perfect voor zomerse evenementen en festivals!",
    body: [
      "Teams nemen het tegen elkaar op en proberen met krachtige elektrische waterpistolen de targets van de tegenstanders te raken.",
      "Elke speler krijgt een target (leven) met een hoofdband waar crêpepapier in is gespannen. Scheurt dit door schoten van de tegenstander? Dan verlaat de speler het veld.",
      "In de arena staan emmers water waarin spelers hun waterpistolen in 10 seconden kunnen bijvullen. Uniek en perfect voor zomerse evenementen en festivals!",
    ],
    stats: [
      { label: "Spelers per spel", value: "3vs3 tot 10vs10" },
      { label: "Spelers per uur", value: "60 – 160" },
      { label: "Speeloppervlak", value: "20 × 10 meter", note: "Afhankelijk van de locatie kan hiervan worden afgeweken." },
      { label: "Spelduur", value: "5 – 10 minuten" },
    ],
    price: "Prijs op aanvraag",
    cover: g("splash-attack.jpg", "Drie spelers met waterpistolen en targets op hun hoofd"),
    hero: g("splash-attack-hero.jpg", "Een groep spelers met waterpistolen poseert aan het water"),
    gallery: [
      g("splash-attack-1.jpg", "Teams schieten op elkaar vanachter schermen"),
      g("splash-attack-2.jpg", "Twee spelers in actie op het veld"),
      g("splash-attack-3.jpg", "Een speler rent met haar waterpistool"),
      g("splash-attack-4.jpg", "Spelers duiken weg achter een geel scherm"),
    ],
    order: 2,
  },
  {
    slug: "blow-ball",
    name: "Blow Ball",
    titleLines: ["Blow", "Ball"],
    tagline: "Blaas je team naar de overwinning!",
    tags: "Hilarisch · Snel · Fanatiek",
    accent: "skin",
    summary:
      "Steek je hoofd door het speelveld en beland letterlijk midden in de actie! Blaas de bal vooruit en scoor terwijl je zelf onderdeel van het spel bent.",
    body: [
      "Blow Ball is een hilarisch en actief spel waarbij je midden in het spel zit! Steek je hoofd door het speelveld en houd met teamwork, snelheid en een flinke dosis longinhoud de bal in beweging, richting het doel van de tegenstander.",
      "Simpel uit te leggen, snel te spelen en gegarandeerd goed voor lachende gezichten en fanatieke momenten. Perfect voor festivals, bedrijfsuitjes en teambuildingactiviteiten.",
    ],
    stats: [
      { label: "Spelers per spel", value: "2vs2", note: "Op aanvraag meer" },
      { label: "Spelers per uur", value: "60" },
      { label: "Speeloppervlak", value: "2 × 2 meter" },
      { label: "Spelduur", value: "2 – 4 minuten" },
    ],
    price: "Vanaf €350,- per dag",
    cover: g("blow-ball.jpg", "Spelers steken hun hoofd door een groen speelveld met lichtjes"),
    hero: g("blow-ball-hero.jpg", "Bovenaanzicht van het Blow Ball-veld met spelers"),
    gallery: [
      g("blow-ball-1.jpg", "Twee spelers lachen boven het speelveld"),
      g("blow-ball-2.jpg", "Spelers blazen de bal over het veld"),
      g("blow-ball-3.jpg", "Een speler kijkt door het gat in het veld"),
    ],
    order: 3,
  },
  {
    slug: "nightminton",
    name: "Nightminton",
    tagline: "Badminton in het donker.",
    tags: "Nightgames · LED · Avondactiviteit",
    accent: "blue",
    summary:
      "Badminton in het donker! Met lichtgevende LED-shuttles en een verlicht speelveld wordt dit klassieke spel een unieke beleving die je móét spelen (en zien).",
    body: [
      "De unieke nachtvariant van badminton die je nergens anders beleeft! Met LED-shuttles, een LED-speelveld van officiële afmetingen, een verlicht net en een energieke sfeer wordt badminton een compleet nieuwe ervaring.",
      "Nightminton combineert sport, fun en spektakel: iedereen kan meedoen, of je nu een sportieve speler bent of gewoon zin hebt in een onvergetelijke ervaring. In overleg kunnen er meerdere velden naast elkaar geplaatst worden.",
      "Ideaal als avondactiviteit of highlight van een festival, en combineerbaar met andere POPKOP Nightgames voor een compleet nachtelijk aanbod.",
    ],
    stats: [
      { label: "Spelers per spel", value: "1vs1 tot 2vs2", note: "In overleg meer" },
      { label: "Spelers per uur", value: "Vrije inloop" },
      { label: "Speeloppervlak", value: "14 × 7 meter" },
      { label: "Spelduur", value: "Flexibel" },
    ],
    price: "Vanaf €375,- per dag",
    cover: g("nightminton.png", "Badminton in het donker met lichtgevende shuttles en een verlichte baan"),
    hero: g("nightminton.png", "Nightminton op een verlicht veld in het donker"),
    gallery: [
      g("nightminton-1.jpg", "Lichtgevende rackets boven het verlichte net"),
      g("nightminton-2.jpg", "Het verlichte Nightminton-veld bij nacht"),
    ],
    order: 4,
  },
];

export const testimonials: Testimonial[] = [
  { quote: "Wat een fantastische toevoeging aan onze teambuilding dag!", name: "Dirk", organisation: "Crew Collective" },
  { quote: "Zonder jullie was het nooit zo'n succes geweest!", name: "Romy", organisation: "SOLAR festival" },
];

export const quotes = {
  home: { text: "Je ontdekt meer over een persoon in een uur spel dan in een jaar conversatie.", author: "Plato" },
  about: { text: "Spelen is een bezigheid die men niet ernstig genoeg kan nemen.", author: "Jacques-Yves Cousteau" },
  child: { text: "In ieder mens zit een kind verborgen dat wil spelen.", author: "Friedrich Nietzsche" },
} satisfies Record<string, Quote>;

export const settings: SiteSettings = {
  email: "info@popkop.nl",
  instagram: "@popkop_games",
  instagramUrl: "https://www.instagram.com/popkop_games",
  playersCount: "7.500",
};

export const legal: LegalInfo = {
  rows: [
    { label: "Naam van het bedrijf", value: "[BEDRIJFSNAAM]" },
    { label: "Geregistreerd kantoor", value: "[VESTIGINGSADRES]" },
    { label: "Contactgegevens", value: "info@popkop.nl" },
    { label: "KvK-nummer", value: "[KVK-NUMMER]" },
    { label: "Btw-nummer", value: "[BTW-NUMMER]" },
    { label: "Toezichthoudende autoriteit", value: "[TOEZICHTHOUDER]" },
  ],
  photoCredits: [
    "Matthew Ye", "Javier Távara", "Maxim Tolchinskiy", "Pankaj Shah", "Jared Muller", "Norikio Yamamoto",
    "Bruce A", "Glen Carrie", "Adrian Infernus", "AH Morgan", "Ona Creative", "Richard Burlton", "Kaur Kristjan",
    "Pelargoniums for Europe", "Shalev Cohen", "OPPO Find X5 Pro", "Erik Mclean", "Delia Giandeini",
    "Walter Martin", "Vadim Kaipov", "Hannah Schmude", "Crystal Jo", "Robin Wersich",
  ],
};
