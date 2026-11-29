"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/content/types";
import styles from "./GameGallery.module.css";

/**
 * Hero van een gamepagina: tekst links, grote foto rechts en daaronder over de
 * volle breedte de kleine foto's. Klik op een kleine foto om hem groot te tonen.
 */
export function GameGallery({ images, children }: { images: Img[]; children: React.ReactNode }) {
  const [selected, setSelected] = useState(0);
  const main = images[selected] ?? images[0];
  if (!main) return null;

  return (
    <div className={styles.gallery}>
      <div className="split">
        {children}
        <div className={styles.main}>
          <Image key={main.src} src={main.src} alt={main.alt} fill sizes="(max-width: 800px) 100vw, 50vw" priority={selected === 0} style={{ objectFit: "cover" }} />
        </div>
      </div>
      {images.length > 1 && (
        <div className={styles.thumbs} style={{ gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))` }}>
          {images.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              className={styles.thumb}
              aria-label={`Toon foto ${i + 1}: ${img.alt}`}
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
            >
              <Image src={img.src} alt="" fill sizes="(max-width: 800px) 33vw, 260px" style={{ objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
