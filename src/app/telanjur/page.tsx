import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { langkahDarurat } from "@/cek/langkah";
import { DaftarLangkah } from "@/ui/DaftarLangkah";
import { KerangkaHalaman } from "@/ui/KerangkaHalaman";
import { JUDUL_LANGKAH_DARURAT, JUDUL_SUDAH_KIRIM_DATA, JUDUL_SUDAH_TRANSFER } from "@/ui/salinan";
import { PENGANTAR_TELANJUR } from "@/ui/salinan-beranda";

export const metadata: Metadata = {
  title: `${JUDUL_LANGKAH_DARURAT} · JobShift`,
  description: PENGANTAR_TELANJUR,
};

// Langkah darurat untuk Label Bahaya: sama persis dengan yang tampil di hasil.
const DARURAT = langkahDarurat("bahaya");

export default function Telanjur() {
  if (!DARURAT) notFound();
  return (
    <KerangkaHalaman lebar="penuh" halaman="telanjur" judul={JUDUL_LANGKAH_DARURAT} pengantar={PENGANTAR_TELANJUR}>
      <section className="bagian-halaman bagian-pertama" aria-label={JUDUL_LANGKAH_DARURAT}>
        <div className="sekat">
          <div className="kisi-dua">
            <section className="kartu kartu-darurat" aria-labelledby="sudah-transfer">
              <h2 id="sudah-transfer">{JUDUL_SUDAH_TRANSFER}</h2>
              <DaftarLangkah langkah={DARURAT.sudahTransfer} />
            </section>
            <section className="kartu kartu-darurat" aria-labelledby="sudah-kirim-data">
              <h2 id="sudah-kirim-data">{JUDUL_SUDAH_KIRIM_DATA}</h2>
              <DaftarLangkah langkah={DARURAT.sudahKirimData} />
            </section>
          </div>
        </div>
      </section>
    </KerangkaHalaman>
  );
}
