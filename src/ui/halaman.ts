import { NAV_CARA_KERJA, NAV_MODUS, NAV_SUDAH_TELANJUR } from "./salinan-beranda";

export type Halaman = "beranda" | "cara-kerja" | "modus" | "telanjur";

/**
 * Halaman di navigasi utama dan kaki halaman, sesuai urutan tampil. Modul
 * biasa (bukan "use client"), supaya kaki halaman di server bisa memakainya.
 */
export const TAUTAN_HALAMAN: readonly { halaman: Halaman; href: string; nama: string }[] = [
  { halaman: "cara-kerja", href: "/cara-kerja", nama: NAV_CARA_KERJA },
  { halaman: "modus", href: "/modus", nama: NAV_MODUS },
  { halaman: "telanjur", href: "/telanjur", nama: NAV_SUDAH_TELANJUR },
];
