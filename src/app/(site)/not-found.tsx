import Link from "next/link";
import { Mascot } from "@/components/Mascot";

export default function NotFound() {
  return (
    <section className="wrap section" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 48 }}>
      <Mascot size={220} />
      <div className="stack" style={{ flex: "1 1 360px" }}>
        <p className="eyebrow">404</p>
        <h1 className="h-page">Oeps, deze pagina is zoekgespeeld.</h1>
        <Link href="/" className="btn btn--yellow">
          Terug naar home
        </Link>
      </div>
    </section>
  );
}
