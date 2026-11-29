import { FormCek } from "@/ui/FormCek";
import { IlustrasiLangkah } from "@/ui/IkonBeranda";
import { Kalimat } from "@/ui/Kalimat";
import { KakiSitus } from "@/ui/KakiSitus";
import { KepalaSitus } from "@/ui/KepalaSitus";
import { TAGLINE } from "@/ui/salinan";
import {
  DESKRIPSI,
  FAKTA,
  JUDUL_ALASAN,
  JUDUL_CARA_KERJA,
  LANGKAH_PAKAI,
  LEWATI_KE_CEK,
  PENGANTAR_CARA_KERJA,
} from "@/ui/salinan-beranda";
import { Sorotan } from "@/ui/Sorotan";

// "JobShift — cek dulu sebelum transfer." Nama tampil di logo; judul memakai
// tagline dengan huruf kapital di awal, dan nama tetap dibacakan.
const [MEREK, SLOGAN] = TAGLINE.split(" — ");
const JUDUL_UTAMA = SLOGAN.charAt(0).toUpperCase() + SLOGAN.slice(1);

export default function Beranda() {
  return (
    <>
      <a className="lewati" href="#kotak-cek">
        {LEWATI_KE_CEK}
      </a>

      <div className="cahaya-atas" aria-hidden="true" />

      <KepalaSitus halaman="beranda" />

      <main>
        <section className="pembuka" aria-labelledby="judul-utama">
          <div className="pembuka-teks">
            <h1 id="judul-utama" className="judul-kilau judul-utama">
              <span className="sr-only">{MEREK} — </span>
              {JUDUL_UTAMA}
            </h1>
            <p className="pembuka-sub">{DESKRIPSI}</p>
          </div>
          <FormCek />
        </section>

        <section id="cara-kerja" className="bagian-halaman muncul" aria-labelledby="judul-cara-kerja">
          <div className="sekat">
            <div className="kepala-bagian">
              <h2 id="judul-cara-kerja" className="judul-kilau judul-bagian">
                {JUDUL_CARA_KERJA}
              </h2>
              <p className="pengantar-bagian">{PENGANTAR_CARA_KERJA}</p>
            </div>
            <Sorotan className="kisi-tiga">
              {LANGKAH_PAKAI.map((l, i) => (
                <article key={l.nama} className="kartu kartu-sorot kartu-langkah">
                  <div className="kartu-ilustrasi">
                    <IlustrasiLangkah urutan={i} />
                  </div>
                  <div className="kartu-isi">
                    <h3 className="cip">
                      <span className="cip-nomor" aria-hidden="true">
                        {i + 1}
                      </span>
                      {l.nama}
                    </h3>
                    <p>{l.teks}</p>
                  </div>
                </article>
              ))}
            </Sorotan>
          </div>
        </section>

        <section className="bagian-halaman muncul" aria-labelledby="judul-alasan">
          <div className="sekat">
            <div className="kepala-bagian">
              <h2 id="judul-alasan" className="judul-kilau judul-bagian">
                <Kalimat teks={JUDUL_ALASAN} />
              </h2>
            </div>
            <ul className="kisi-tiga kisi-fakta">
              {FAKTA.map((f) => (
                <li key={f.angka} className="kartu kartu-fakta">
                  <p className="fakta-isi">
                    <span className="fakta-angka">{f.angka}</span> {f.teks}
                  </p>
                  <p className="fakta-sumber">
                    Sumber:{" "}
                    <a href={f.sumber.url} target="_blank" rel="noopener noreferrer">
                      {f.sumber.nama}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <KakiSitus halaman="beranda" />
    </>
  );
}
