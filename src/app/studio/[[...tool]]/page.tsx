import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main style={{ padding: 48, fontFamily: "system-ui", maxWidth: 640 }}>
        <h1>Sanity Studio</h1>
        <p>
          Er is nog geen Sanity-project gekoppeld. Zet <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> in{" "}
          <code>.env.local</code> (zie README) en herstart de server.
        </p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
