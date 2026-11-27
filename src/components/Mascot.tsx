import styles from "./Mascot.module.css";

type Props = { size?: number; label?: string; className?: string };

/**
 * De POPKOP-poppenkop. Het krulletje zwiept zachtjes;
 * bij hover knikt de kop en geeft hij een knipoog.
 */
export function Mascot({ size = 340, label, className }: Props) {
  return (
    <div className={`${styles.wrap} ${className ?? ""}`} style={{ width: size, height: size }}>
      <div className={styles.head}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.open} src="/images/brand/mascot-open.png" alt={label ?? ""} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.wink} src="/images/brand/mascot-wink.png" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.curl} src="/images/brand/mascot-curl.png" alt="" />
      </div>
    </div>
  );
}
