import type { Metadata } from "next";
import { KerangkaHalaman } from "@/ui/KerangkaHalaman";
import { CIRI_MODUS, JUDUL_MODUS, PENGANTAR_MODUS } from "@/ui/salinan-beranda";
import { Sorotan } from "@/ui/Sorotan";

export const metadata: Metadata = {
  title: `${JUDUL_MODUS} · JobShift`,
  description: PENGANTAR_MODUS,
};

export default function Modus() {
  return (
    <KerangkaHalaman lebar="penuh" halaman="modus" judul={JUDUL_MODUS} pengantar={PENGANTAR_MODUS}>
      <section className="bagian-halaman bagian-pertama" aria-label={JUDUL_MODUS}>
        <div className="sekat">
          <Sorotan>
            <ul className="kartu kartu-sorot daftar-modus">
              {CIRI_MODUS.map((m) => (
                <li key={m.nama} className="modus">
                  <h2 className="modus-nama">{m.nama}</h2>
                  <p>{m.ciri}</p>
                </li>
              ))}
            </ul>
          </Sorotan>
        </div>
      </section>
    </KerangkaHalaman>
  );
}
