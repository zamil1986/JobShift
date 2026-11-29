import type { ReactNode } from "react";
import type { NamaIkonFitur } from "./salinan-beranda";

// Ikon dan ilustrasi beranda, digambar sendiri: satu ketebalan garis (1.5),
// sudut membulat, warna dari `currentColor` dan token CSS. Semuanya
// dekoratif; teks di sebelahnya yang dibacakan.

type PropsSvg = { className?: string };

/**
 * Tanda JobShift: kaca pembesar bercentang di depan tas kerja, digambar ulang
 * dari logo resmi supaya tajam di semua ukuran. Garis memakai `currentColor`
 * (gelap di latar terang, terang di latar gelap); centang selalu hijau merek.
 */
export function TandaJobShift({ className }: PropsSvg) {
  return (
    <svg className={className} viewBox="0 0 320 232" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M163 44V27a12 12 0 0 1 12-12h59a12 12 0 0 1 12 12v17" strokeWidth="15" />
        <path d="M150 52h137a14 14 0 0 1 14 14v121a14 14 0 0 1-14 14H205" strokeWidth="17" />
        <path d="M84 201h63" strokeWidth="17" />
        <path d="M170 124l26 8 104-32" strokeWidth="12" />
        <circle cx="82" cy="105" r="70" strokeWidth="19" />
        <path d="M133 160l59 59" strokeWidth="20" />
      </g>
      <rect x="186" y="117" width="28" height="34" rx="6" fill="currentColor" />
      <path
        d="M44 106l25 25 52-53"
        fill="none"
        stroke="var(--hijau-merek)"
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Logo lengkap: tanda dan kata "JOBSHIFT" (Montserrat 700, "SHIFT" hijau).
 * Nama tetap dibacakan "JobShift"; huruf kapital hanya lewat CSS.
 */
export function LogoJobShift({ slogan = false }: { slogan?: boolean }) {
  return (
    <>
      <TandaJobShift className="logo-tanda" />
      <span className="logo-teks">
        <span className="logo-kata">
          Job<span className="logo-shift">Shift</span>
        </span>
        {slogan && (
          <span className="logo-slogan" aria-hidden="true">
            Job verification
          </span>
        )}
      </span>
    </>
  );
}

const garis = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const IKON_FITUR: Record<NamaIkonFitur, ReactNode> = {
  kutip: (
    <>
      <path {...garis} d="M4 6h16M4 10h9M4 14h16M4 18h7" />
      <rect {...garis} x="12" y="8" width="9" height="4" rx="1" />
    </>
  ),
  kunci: (
    <>
      <rect {...garis} x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path {...garis} d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2" />
    </>
  ),
  tambah: (
    <>
      <circle {...garis} cx="12" cy="12" r="8.5" />
      <path {...garis} d="M12 8v8M8 12h8" />
    </>
  ),
  orang: (
    <>
      <circle {...garis} cx="12" cy="8.5" r="3.5" />
      <path {...garis} d="M5 19.5c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5" />
    </>
  ),
  pola: (
    <>
      <rect {...garis} x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect {...garis} x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect {...garis} x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <circle {...garis} cx="16.75" cy="16.75" r="3.25" />
    </>
  ),
  arah: (
    <>
      <path {...garis} d="M5 12h12M13 7l5 5-5 5" />
      <path {...garis} d="M5 5v14" />
    </>
  ),
};

export function IkonFitur({ nama }: { nama: NamaIkonFitur }) {
  return (
    <svg className="ikon-fitur" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {IKON_FITUR[nama]}
    </svg>
  );
}

/**
 * Ilustrasi tiap langkah Cara kerja, digambar sebagai potongan antarmuka:
 * gelembung pesan yang disalin, kotak tempel dengan tombol, dan teks dengan
 * satu kalimat yang ditandai.
 */
const ILUSTRASI_LANGKAH: ReactNode[] = [
  <>
    <rect x="18" y="16" width="124" height="54" rx="12" className="il-panel" />
    <path d="M30 32h82M30 44h100M30 56h64" className="il-baris" />
    <rect x="58" y="80" width="84" height="34" rx="10" className="il-panel il-aktif" />
    <path d="M70 92h54M70 102h36" className="il-baris il-baris-terang" />
    <path d="m128 74 8-8m0 0h-7m7 0v7" className="il-garis-aksen" />
  </>,
  <>
    <rect x="22" y="14" width="116" height="66" rx="10" className="il-panel" />
    <path d="M34 30h80M34 42h92M34 54h56" className="il-baris" />
    <rect x="22" y="90" width="116" height="26" rx="8" className="il-tombol" />
    <path d="M70 103h20" className="il-baris il-baris-terang" />
  </>,
  <>
    <rect x="18" y="14" width="124" height="102" rx="12" className="il-panel" />
    <path d="M30 32h96M30 46h70" className="il-baris" />
    <rect x="26" y="54" width="108" height="18" rx="4" className="il-sorot" />
    <path d="M32 63h88" className="il-baris il-baris-gelap" />
    <path d="M30 86h92M30 100h52" className="il-baris" />
  </>,
];

export function IlustrasiLangkah({ urutan }: { urutan: number }) {
  return (
    <svg className="ilustrasi-langkah" viewBox="0 0 160 130" aria-hidden="true" focusable="false">
      {ILUSTRASI_LANGKAH[urutan]}
    </svg>
  );
}

/** Ikon tombol pilih screenshot: bingkai gambar dengan panah naik. */
export function IkonUnggah({ className }: PropsSvg) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path {...garis} d="M20 14v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-3" />
      <path {...garis} d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" />
    </svg>
  );
}
