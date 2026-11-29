"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { LogoJobShift } from "./IkonBeranda";
import { TAUTAN_HALAMAN, type Halaman } from "./halaman";
import { NAV_CEK_SEKARANG, NAV_MENU } from "./salinan-beranda";

/**
 * Bilah navigasi melayang, sama di semua halaman. Di layar lebar tautan
 * halaman tampil sebaris; di HP tautan itu ada di balik tombol Menu, dan
 * "Cek sekarang" selalu terlihat.
 */
export function KepalaSitus({ halaman }: { halaman: Halaman }) {
  const [terbuka, setTerbuka] = useState(false);
  const idDaftar = useId();

  // Esc menutup menu.
  useEffect(() => {
    if (!terbuka) return;
    const tutup = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTerbuka(false);
    };
    document.addEventListener("keydown", tutup);
    return () => document.removeEventListener("keydown", tutup);
  }, [terbuka]);

  return (
    <header className="kepala-situs">
      <div className="bilah">
        <Link className="logo" href="/" aria-current={halaman === "beranda" ? "page" : undefined}>
          <LogoJobShift />
        </Link>
        <nav aria-label="Navigasi utama" className="nav-utama">
          <ul id={idDaftar} className="nav-halaman" data-terbuka={terbuka || undefined}>
            {TAUTAN_HALAMAN.map((t) => (
              <li key={t.href}>
                <Link
                  className="nav-tautan"
                  href={t.href}
                  aria-current={t.halaman === halaman ? "page" : undefined}
                  onClick={() => setTerbuka(false)}
                >
                  {t.nama}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="tombol tombol-kedua tombol-kecil tombol-menu"
            aria-expanded={terbuka}
            aria-controls={idDaftar}
            onClick={() => setTerbuka((b) => !b)}
          >
            {NAV_MENU}
          </button>
          <Link className="tombol tombol-utama tombol-kecil" href="/#kotak-cek" onClick={() => setTerbuka(false)}>
            {NAV_CEK_SEKARANG}
          </Link>
        </nav>
      </div>
    </header>
  );
}
