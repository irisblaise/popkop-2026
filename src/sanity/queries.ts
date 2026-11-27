import { defineQuery } from "next-sanity";

const gameFields = /* groq */ `
  "slug": slug.current,
  name,
  titleLines,
  tagline,
  tags,
  accent,
  summary,
  body,
  stats[]{label, value, note},
  price,
  cover{..., "alt": coalesce(alt, "")},
  hero{..., "alt": coalesce(alt, "")},
  gallery[]{..., "alt": coalesce(alt, "")},
  order
`;

export const GAMES_QUERY = defineQuery(`*[_type == "game"] | order(order asc){${gameFields}}`);
export const GAME_QUERY = defineQuery(`*[_type == "game" && slug.current == $slug][0]{${gameFields}}`);
export const TESTIMONIALS_QUERY = defineQuery(`*[_type == "testimonial"] | order(_createdAt asc){quote, name, organisation}`);
export const SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  email, instagram, instagramUrl, playersCount,
  homeQuote{text, author}, aboutQuote{text, author}, childQuote{text, author},
  legalRows[]{label, value}, photoCredits
}`);
