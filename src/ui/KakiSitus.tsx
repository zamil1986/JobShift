import Link from "next/link";
import { SEMUA_LANGKAH } from "@/cek/langkah";
import { LogoJobShift } from "./IkonBeranda";
import { DISCLAIMER_PRIVASI, TAGLINE } from "./salinan";
import { TAUTAN_HALAMAN, type Halaman } from "./halaman";
import { BUKAN_PENGGANTI, KAKI_HALAMAN, KAKI_KANAL, NAV_CEK_SEKARANG } from "./salinan-beranda";

// Kanal resmi: semua tautan unik dari tabel Langkah, jadi URL dan domainnya
// hanya ditulis sekali di src/cek/langkah.ts.
const KANAL_RESMI = [
  ...new Map(SEMUA_LANGKAH.flatMap((l) => (l.tautan ? [[l.tautan.url, l.tautan] as const] : []))).values(),
];

/** Kaki halaman yang sama di semua halaman. `halaman` menandai tautan halaman aktif. */
export function KakiSitus({ halaman }: { halaman: Halaman }) {
  return (
    <footer className="kaki-situs">
      <div className="cahaya-bawah" aria-hidden="true" />
      <div className="sekat kisi-kaki">
        <div className="kaki-merek">
          <Link className="logo" href="/">
            <LogoJobShift slogan />
          </Link>
          <p>{TAGLINE}</p>
          <p>{DISCLAIMER_PRIVASI}</p>
          <p>{BUKAN_PENGGANTI}</p>
        </div>
        <nav aria-labelledby="kaki-halaman">
          <h2 id="kaki-halaman" className="kaki-judul">
            {KAKI_HALAMAN}
          </h2>
          <ul className="kaki-daftar">
            <li>
              <Link href="/#kotak-cek">{NAV_CEK_SEKARANG}</Link>
            </li>
            {TAUTAN_HALAMAN.map((t) => (
              <li key={t.href}>
                <Link href={t.href} aria-current={t.halaman === halaman ? "page" : undefined}>
                  {t.nama}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="kaki-kanal">
          <h2 id="kaki-kanal" className="kaki-judul">
            {KAKI_KANAL}
          </h2>
          <ul className="kaki-daftar">
            {KANAL_RESMI.map((k) => (
              <li key={k.url}>
                <a href={k.url} target="_blank" rel="noopener noreferrer">
                  {k.domain}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
