import Link from "next/link";
import type { ReactNode } from "react";
import { Kalimat } from "./Kalimat";
import { KakiSitus } from "./KakiSitus";
import type { Halaman } from "./halaman";
import { KepalaSitus } from "./KepalaSitus";
import { JUDUL_AJAKAN } from "./salinan-beranda";
import { TAUTAN_KE_CEK } from "./salinan-cara-kerja";

type Props = {
  halaman: Exclude<Halaman, "beranda">;
  judul: string;
  pengantar: string;
  /** Lebar isi: "baca" (48rem) untuk halaman teks, "penuh" (72rem) untuk kisi kartu. */
  lebar?: "baca" | "penuh";
  children: ReactNode;
};

/**
 * Kerangka halaman selain beranda: bilah, pembuka (h1 dan pengantar), isi,
 * panel ajakan kembali ke kotak cek, lalu kaki halaman.
 */
export function KerangkaHalaman({ halaman, judul, pengantar, lebar = "baca", children }: Props) {
  return (
    <>
      <div className="cahaya-atas" aria-hidden="true" />

      <KepalaSitus halaman={halaman} />

      <main>
        <section className="pembuka pembuka-halaman" aria-labelledby="judul-utama">
          <h1 id="judul-utama" className="judul-kilau judul-utama">
            {judul}
          </h1>
          <p className="pembuka-sub">{pengantar}</p>
        </section>

        {children}

        {/* Panel ajakan selebar isi halaman di atasnya. */}
        <section className="bagian-halaman" aria-labelledby="judul-ajakan">
          <div className={lebar === "baca" ? "sekat sekat-baca" : "sekat"}>
            <div className="panel-ajakan">
              <h2 id="judul-ajakan" className="judul-kilau judul-bagian">
                <Kalimat teks={JUDUL_AJAKAN} />
              </h2>
              <Link className="tombol tombol-utama" href="/#kotak-cek">
                {TAUTAN_KE_CEK}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <KakiSitus halaman={halaman} />
    </>
  );
}

/** Satu bagian halaman baca dengan judul h2 di tengah. */
export function Bagian({ id, judul, children }: { id: string; judul: string; children: ReactNode }) {
  return (
    <section className="bagian-halaman muncul" aria-labelledby={id}>
      <div className="sekat sekat-baca">
        <div className="kepala-bagian">
          <h2 id={id} className="judul-kilau judul-bagian">
            {judul}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
