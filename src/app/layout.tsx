import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { TAGLINE } from "@/ui/salinan";
import { DESKRIPSI } from "@/ui/salinan-beranda";
import "./globals.css";

export const metadata: Metadata = {
  title: TAGLINE,
  description: DESKRIPSI,
};

// Warna bilah browser di Android. Meta tag tidak bisa membaca var(), jadi
// nilainya disalin dari --warna-latar di globals.css; ubah keduanya bersama.
export const viewport: Viewport = {
  themeColor: "#04101d",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // DM Sans dipakai di atas lipatan, jadi diminta sedini mungkin.
  preload("/fonts/dm-sans-latin-wght.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
