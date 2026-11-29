"use client";

import { useEffect, useId, useRef, useState } from "react";

const TAUTAN_NAV = [
  { href: "#cek-lowongan", label: "Cek Lowongan" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#tentang-privasi", label: "Tentang Privasi" },
] as const;

export function Navbar() {
  const [terbuka, setTerbuka] = useState(false);
  const idMenu = useId();
  const wadahRef = useRef<HTMLElement>(null);
  const tombolRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!terbuka) return;

    function tanganiKlikLuar(e: MouseEvent | TouchEvent) {
      if (wadahRef.current && !wadahRef.current.contains(e.target as Node)) {
        setTerbuka(false);
      }
    }

    function tanganiTombol(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setTerbuka(false);
        tombolRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", tanganiKlikLuar);
    document.addEventListener("touchstart", tanganiKlikLuar);
    document.addEventListener("keydown", tanganiTombol);

    return () => {
      document.removeEventListener("mousedown", tanganiKlikLuar);
      document.removeEventListener("touchstart", tanganiKlikLuar);
      document.removeEventListener("keydown", tanganiTombol);
    };
  }, [terbuka]);

  return (
    <header className="navbar-wrap">
      <nav ref={wadahRef} className="navbar" aria-label="Navigasi utama">
        <a href="#top" className="nav-brand" onClick={() => setTerbuka(false)}>
          <svg
            className="nav-logo"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
          <span>JobShift</span>
        </a>

        <button
          ref={tombolRef}
          type="button"
          className="nav-toggle"
          aria-expanded={terbuka}
          aria-controls={idMenu}
          aria-label={terbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setTerbuka((v) => !v)}
        >
          {terbuka ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16" />
              <path d="M4 12h16" />
              <path d="M4 18h16" />
            </svg>
          )}
        </button>

        <ul id={idMenu} className={terbuka ? "nav-menu nav-menu-terbuka" : "nav-menu"}>
          {TAUTAN_NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="nav-link"
                onClick={() => setTerbuka(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
