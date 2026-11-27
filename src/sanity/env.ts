export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-10-01";

/** True zodra er een Sanity-project is gekoppeld. Anders gebruikt de site lokale content. */
export const isSanityConfigured = projectId.length > 0;
