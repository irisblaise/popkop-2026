import { createClient } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  useCdn: true,
});

const builder = createImageUrlBuilder({ projectId: projectId || "placeholder", dataset });

export function imageUrl(source: SanityImageSource, width = 1600) {
  return builder.image(source).width(width).auto("format").url();
}
