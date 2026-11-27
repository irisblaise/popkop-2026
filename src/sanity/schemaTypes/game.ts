import { defineArrayMember, defineField, defineType } from "sanity";

const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Alt-tekst", type: "string", validation: (r) => r.required() })],
    validation: (r) => r.required(),
  });

export const game = defineType({
  name: "game",
  title: "Game",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Naam", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({
      name: "titleLines",
      title: "Titel over meerdere regels",
      description: "Optioneel. Bijvoorbeeld 'Blow' en 'Ball' om de titel op twee regels te zetten.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "tagline", title: "Ondertitel", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tags", title: "Labels", description: "Bijvoorbeeld: Teamwork · Snelheid · Strategie", type: "string" }),
    defineField({
      name: "accent",
      title: "Accentkleur",
      type: "string",
      options: { list: [{ title: "Geel", value: "yellow" }, { title: "Blauw", value: "blue" }, { title: "Huid", value: "skin" }], layout: "radio" },
      initialValue: "yellow",
    }),
    defineField({ name: "summary", title: "Korte omschrijving", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "body", title: "Uitgebreide tekst (alinea's)", type: "array", of: [defineArrayMember({ type: "text", rows: 4 })] }),
    defineField({
      name: "stats",
      title: "Gegevens",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "value", title: "Waarde", type: "string" }),
            defineField({ name: "note", title: "Opmerking", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({ name: "price", title: "Prijs", type: "string", initialValue: "Prijs op aanvraag" }),
    imageWithAlt("cover", "Foto voor kaarten"),
    imageWithAlt("hero", "Grote foto bovenaan"),
    defineField({
      name: "gallery",
      title: "Fotogalerij",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt-tekst", type: "string" })],
        }),
      ],
    }),
    defineField({ name: "order", title: "Volgorde", type: "number", initialValue: 10 }),
  ],
  orderings: [{ title: "Volgorde", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "tagline", media: "cover" } },
});
