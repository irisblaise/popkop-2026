import "server-only";
import { client, imageUrl } from "@/sanity/client";
import { isSanityConfigured } from "@/sanity/env";
import { GAME_QUERY, GAMES_QUERY, SETTINGS_QUERY, TESTIMONIALS_QUERY } from "@/sanity/queries";
import * as local from "./local";
import type { Game, Img, LegalInfo, Quote, SiteSettings, Testimonial } from "./types";

/**
 * Eén plek waar de pagina's hun content ophalen.
 * Zonder Sanity-project: lokale content. Met Sanity: content uit het CMS,
 * met de lokale content als vangnet voor velden die nog leeg zijn.
 */

const REVALIDATE = { next: { revalidate: 60 } };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SanityImage = any;

function toImg(image: SanityImage, fallback: Img): Img {
  if (!image?.asset) return fallback;
  return { src: imageUrl(image), alt: image.alt || fallback.alt };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toGame(doc: any): Game {
  const base = local.games.find((g) => g.slug === doc.slug) ?? local.games[0];
  return {
    slug: doc.slug,
    name: doc.name,
    titleLines: doc.titleLines?.length ? doc.titleLines : undefined,
    tagline: doc.tagline ?? "",
    tags: doc.tags ?? "",
    accent: doc.accent ?? "yellow",
    summary: doc.summary ?? "",
    body: doc.body ?? [],
    stats: doc.stats ?? [],
    price: doc.price ?? "Prijs op aanvraag",
    cover: toImg(doc.cover, base.cover),
    hero: toImg(doc.hero, base.hero),
    gallery: (doc.gallery ?? []).map((img: SanityImage, i: number) =>
      toImg(img, base.gallery[i] ?? { src: base.cover.src, alt: doc.name }),
    ),
    order: doc.order ?? 10,
  };
}

export async function getGames(): Promise<Game[]> {
  if (!isSanityConfigured) return [...local.games].sort((a, b) => a.order - b.order);
  const docs = await client.fetch(GAMES_QUERY, {}, REVALIDATE);
  return docs?.length ? docs.map(toGame) : local.games;
}

export async function getGame(slug: string): Promise<Game | undefined> {
  if (!isSanityConfigured) return local.games.find((g) => g.slug === slug);
  const doc = await client.fetch(GAME_QUERY, { slug }, REVALIDATE);
  return doc ? toGame(doc) : undefined;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSanityConfigured) return local.testimonials;
  const docs = await client.fetch(TESTIMONIALS_QUERY, {}, REVALIDATE);
  return docs?.length ? docs : local.testimonials;
}

type Settings = SiteSettings & { quotes: typeof local.quotes; legal: LegalInfo };

export async function getSettings(): Promise<Settings> {
  const fallback: Settings = { ...local.settings, quotes: local.quotes, legal: local.legal };
  if (!isSanityConfigured) return fallback;
  const doc = await client.fetch(SETTINGS_QUERY, {}, REVALIDATE);
  if (!doc) return fallback;
  const q = (v: Partial<Quote> | null | undefined, f: Quote): Quote => (v?.text ? { text: v.text, author: v.author ?? "" } : f);
  return {
    email: doc.email || fallback.email,
    instagram: doc.instagram || fallback.instagram,
    instagramUrl: doc.instagramUrl || fallback.instagramUrl,
    playersCount: doc.playersCount || fallback.playersCount,
    quotes: {
      home: q(doc.homeQuote, local.quotes.home),
      about: q(doc.aboutQuote, local.quotes.about),
      child: q(doc.childQuote, local.quotes.child),
    },
    legal: {
      rows: doc.legalRows?.length ? doc.legalRows : local.legal.rows,
      photoCredits: doc.photoCredits?.length ? doc.photoCredits : local.legal.photoCredits,
    },
  };
}
