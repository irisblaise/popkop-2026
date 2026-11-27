import { defineArrayMember, defineField, defineType } from "sanity";

const quote = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "object",
    fields: [
      defineField({ name: "text", title: "Tekst", type: "text", rows: 2 }),
      defineField({ name: "author", title: "Auteur", type: "string" }),
    ],
  });

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site-instellingen",
  type: "document",
  fields: [
    defineField({ name: "email", title: "E-mailadres", type: "string" }),
    defineField({ name: "instagram", title: "Instagram-naam", type: "string" }),
    defineField({ name: "instagramUrl", title: "Instagram-link", type: "url" }),
    defineField({ name: "playersCount", title: "Aantal spelers (teller)", type: "string" }),
    quote("homeQuote", "Quote homepage"),
    quote("aboutQuote", "Quote Over-pagina"),
    quote("childQuote", "Quote bij 'Over POPKOP' op de homepage"),
    defineField({
      name: "legalRows",
      title: "Juridische gegevens",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "legalRow",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({ name: "value", title: "Waarde", type: "string" }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    defineField({ name: "photoCredits", title: "Fotocredits", type: "array", of: [defineArrayMember({ type: "string" })] }),
  ],
  preview: { prepare: () => ({ title: "Site-instellingen" }) },
});
