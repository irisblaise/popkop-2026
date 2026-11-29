"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const NAV = [
  { href: "/games", label: "Games" },
  { href: "/custom-games", label: "Custom games" },
  { href: "/over", label: "Over" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={styles.header}>
      <nav aria-label="Hoofdmenu" className={`wrap ${styles.nav}`}>
        <Link href="/" className={styles.logo} aria-label="POPKOP, naar home">
          <Image src="/images/brand/mascot.png" alt="" width={68} height={68} className={styles.logoImg} priority />
          <span className={styles.wordmark}>
            <span className={styles.pop}>POP</span>
            <span className={styles.kop}>KOP</span>
          </span>
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="hoofdmenu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? "Menu sluiten" : "Menu openen"}</span>
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        <div id="hoofdmenu" className={`${styles.menu} ${open ? styles.menuOpen : ""}`}>
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={styles.link}>
                {item.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn btn--yellow btn--sm">
            Vraag een offerte aan
          </Link>
        </div>
      </nav>
    </header>
  );
}
