import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://popkop.nl"),
  title: {
    default: "POPKOP — Life Size Action Games voor evenementen en festivals",
    template: "%s — POPKOP",
  },
  description:
    "POPKOP verhuurt unieke Life Size Action Games voor festivals, bedrijfsuitjes, teambuilding en straatfeesten. Battle Blocks, Splash Attack, Blow Ball, Nightminton en custom games.",
  icons: { icon: "/images/brand/mascot-open.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
