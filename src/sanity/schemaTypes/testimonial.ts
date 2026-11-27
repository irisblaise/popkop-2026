import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "Quote", type: "text", rows: 2, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Naam", type: "string", validation: (r) => r.required() }),
    defineField({ name: "organisation", title: "Organisatie", type: "string" }),
  ],
  preview: { select: { title: "quote", subtitle: "name" } },
});
