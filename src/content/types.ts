export type Accent = "yellow" | "blue" | "skin";

export type Img = {
  src: string;
  alt: string;
};

export type GameStat = {
  label: string;
  value: string;
  note?: string;
};

export type Game = {
  slug: string;
  name: string;
  /** Titel verdeeld over regels, bv. ["Blow", "Ball"]. Leeg = op één regel. */
  titleLines?: string[];
  tagline: string;
  tags: string;
  accent: Accent;
  /** Korte tekst voor kaarten en het overzicht */
  summary: string;
  /** Lange tekst op de gamepagina, één string per alinea */
  body: string[];
  stats: GameStat[];
  price: string;
  cover: Img;
  hero: Img;
  gallery: Img[];
  order: number;
};

export type Testimonial = {
  quote: string;
  name: string;
  organisation: string;
};

export type Quote = {
  text: string;
  author: string;
};

export type SiteSettings = {
  email: string;
  instagram: string;
  instagramUrl: string;
  playersCount: string;
};

export type LegalInfo = {
  rows: { label: string; value: string }[];
  photoCredits: string[];
};
