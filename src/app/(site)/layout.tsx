import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSettings } from "@/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <a href="#inhoud" className="skip-link">
        Naar de inhoud
      </a>
      <Header />
      <main id="inhoud">{children}</main>
      <Footer instagramUrl={settings.instagramUrl} />
    </>
  );
}
