import { RINGKASAN_ATURAN, SUMBANGAN_AI_MAKS } from "@/cek/ringkasan-aturan";
import type { Label } from "@/cek/tipe";
import type { HasilEvalTest } from "@/eval/hasil-tersimpan";
import type { Rasio } from "@/eval/eval";
import { IkonFitur } from "./IkonBeranda";
import { Bagian, KerangkaHalaman } from "./KerangkaHalaman";
import { TAMPILAN_LABEL } from "./salinan";
import { FITUR, JUDUL_FITUR, RENTANG_LABEL } from "./salinan-beranda";
import {
  AKURASI,
  aiGagal,
  BATASAN,
  BELUM_DIEVALUASI,
  JUDUL_AKURASI,
  JUDUL_BATASAN,
  JUDUL_HALAMAN,
  JUDUL_PENILAIAN,
  JUDUL_POLA_KRITIS,
  JUDUL_POLA_LAIN,
  JUDUL_PRIVASI,
  JUDUL_SKALA,
  PENGANTAR_HALAMAN,
  penjelasanAI,
  pengantarAkurasi,
  PENILAIAN,
  presisi,
  PRIVASI,
  SINTETIS_BELUM,
  sintetis,
  tanpaAI,
} from "./salinan-cara-kerja";

const URUTAN_LABEL = Object.keys(RENTANG_LABEL) as Label[];

// Skala Label sebagai teks biasa: warna Label pastel hanya untuk hasil cek
// dan legendanya (DESIGN.md, "The Pastel Hanya untuk Label Rule").
const SKALA = URUTAN_LABEL.map((l) => `${TAMPILAN_LABEL[l].kata} ${RENTANG_LABEL[l]}`).join(", ");

const FORMAT_PERSEN = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 });
const FORMAT_TANGGAL = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" });

/** "17/20 (85%)": pembilang dan penyebut selalu tampil, persen hanya kalau ada. */
function formatRasio(r: Rasio): string {
  return r.persen === null ? `${r.pembilang}/${r.penyebut}` : `${r.pembilang}/${r.penyebut} (${FORMAT_PERSEN.format(r.persen)}%)`;
}

function Akurasi({ hasil }: { hasil: HasilEvalTest | null }) {
  if (!hasil) {
    return (
      <div className="kartu daftar">
        <p>{BELUM_DIEVALUASI}</p>
        <p>{SINTETIS_BELUM}</p>
      </div>
    );
  }

  const { gabungan, aturan } = hasil.mode;
  const angka = [
    { rasio: gabungan.recall, teks: AKURASI.tertangkap },
    { rasio: gabungan.falsePositive, teks: AKURASI.keliruBahaya },
    { rasio: gabungan.asliWaspada, teks: AKURASI.sungguhanWaspada },
  ];

  return (
    <div className="tumpukan">
      <p className="pengantar-bagian">
        {pengantarAkurasi(
          hasil.jumlahContoh,
          hasil.jumlahPalsu,
          hasil.jumlahAsli,
          FORMAT_TANGGAL.format(new Date(hasil.dibuatPada)),
        )}
      </p>
      <ul className="kisi-tiga kisi-fakta">
        {angka.map((a) => (
          <li key={a.teks} className="kartu kartu-fakta">
            <p className="fakta-isi">
              <span className="fakta-angka">{formatRasio(a.rasio)}</span> {a.teks}
            </p>
          </li>
        ))}
      </ul>
      <div className="kartu daftar">
        <p>{presisi(formatRasio(gabungan.presisi))}</p>
        <p>{tanpaAI(formatRasio(aturan.recall), formatRasio(aturan.falsePositive))}</p>
        {hasil.jumlahAiGagal > 0 && <p>{aiGagal(hasil.jumlahAiGagal, hasil.jumlahContoh)}</p>}
        <p>{sintetis(hasil.jumlahSintetis, hasil.jumlahContoh)}</p>
      </div>
    </div>
  );
}

function DaftarTeks({ isi }: { isi: readonly string[] }) {
  return (
    <ul className="daftar daftar-langkah">
      {isi.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/**
 * Isi halaman Cara kerja (PRD FR-10). Angka akurasi hanya dari `hasil`, yaitu
 * file hasil eval Set test yang dibaca saat build; `null` berarti belum dievaluasi.
 */
export function IsiCaraKerja({ hasil }: { hasil: HasilEvalTest | null }) {
  return (
    <KerangkaHalaman halaman="cara-kerja" judul={JUDUL_HALAMAN} pengantar={PENGANTAR_HALAMAN}>
      <Bagian id="judul-fitur" judul={JUDUL_FITUR}>
        <ul className="kisi-fitur">
          {FITUR.map((f) => (
            <li key={f.nama} className="fitur">
              <IkonFitur nama={f.ikon} />
              <h3>{f.nama}</h3>
              <p>{f.teks}</p>
            </li>
          ))}
        </ul>
      </Bagian>

      <Bagian id="judul-penilaian" judul={JUDUL_PENILAIAN}>
        <div className="tumpukan">
          <div className="kartu daftar">
            {PENILAIAN.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>{penjelasanAI(SUMBANGAN_AI_MAKS)}</p>
            <p>
              {JUDUL_SKALA}: {SKALA}.
            </p>
          </div>
          <section className="kartu" aria-labelledby="judul-pola-kritis">
            <h3 id="judul-pola-kritis">{JUDUL_POLA_KRITIS}</h3>
            <DaftarTeks isi={RINGKASAN_ATURAN.kritis} />
          </section>
          <section className="kartu" aria-labelledby="judul-pola-lain">
            <h3 id="judul-pola-lain">{JUDUL_POLA_LAIN}</h3>
            <DaftarTeks isi={RINGKASAN_ATURAN.lain} />
          </section>
        </div>
      </Bagian>

      <Bagian id="judul-akurasi" judul={JUDUL_AKURASI}>
        <Akurasi hasil={hasil} />
      </Bagian>

      <Bagian id="judul-batasan" judul={JUDUL_BATASAN}>
        <div className="kartu">
          <DaftarTeks isi={BATASAN} />
        </div>
      </Bagian>

      <Bagian id="judul-privasi" judul={JUDUL_PRIVASI}>
        <div className="kartu">
          <DaftarTeks isi={PRIVASI} />
        </div>
      </Bagian>
    </KerangkaHalaman>
  );
}
