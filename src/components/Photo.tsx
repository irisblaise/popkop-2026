import Image from "next/image";
import type { Img } from "@/content/types";
import styles from "./Photo.module.css";

type Props = {
  img: Img;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  framed?: boolean;
};

/** Foto in een vaste verhouding, met optioneel de zwarte rand en harde schaduw. */
export function Photo({ img, ratio = "1 / 1", sizes = "(max-width: 800px) 100vw, 50vw", priority, className, framed = true }: Props) {
  return (
    <div className={`${styles.photo} ${framed ? styles.framed : ""} ${className ?? ""}`} style={{ aspectRatio: ratio }}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
    </div>
  );
}
