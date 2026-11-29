"use client";

import { useEffect, useRef } from "react";
import type { HasilCek, Label, Langkah } from "@/cek/tipe";
import {
  CATATAN_AI_TIDAK_TERSEDIA,
  JUDUL_LANGKAH,
  JUDUL_LANGKAH_DARURAT,
  JUDUL_SUDAH_KIRIM_DATA,
  JUDUL_SUDAH_TRANSFER,
  PERINGATAN_RISIKO_RENDAH,
  TAGLINE,
  TAMPILAN_LABEL,
  TAMPILAN_MODUS,
} from "./salinan";
import { TeksBersorotan } from "./TeksBersorotan";

type Props = { hasil: HasilCek; teks: string };

/**
 * Me-render HasilCek apa adanya. Tidak menghitung apa pun. Teks pengguna dan
 * kutipan selalu di-render sebagai node teks, tidak pernah sebagai HTML.
 * ID aturan (`aturanId`) tidak pernah ditampilkan (NFR-08).
 */
export function TampilanHasil({ hasil, teks }: Props) {
  const judul = useRef<HTMLHeadingElement>(null);

  // Setelah Cek, pindahkan fokus ke judul hasil (spec, "UI dan aksesibilitas")
  // dan gulir judul ke atas layar. focus() saja tidak menggulir kalau judul
  // sudah terlihat sebagian, sehingga Label dan peringatan FR-06 bisa
  // tertinggal di bawah layar 360 × 640.
  useEffect(() => {
    const el = judul.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "start" });
  }, [hasil]);

  const label = TAMPILAN_LABEL[hasil.label];

  return (
    <article className="hasil">
      <h2 id="judul-hasil" ref={judul} tabIndex={-1}>
        Hasil cek
      </h2>

      <p className={`label label-${hasil.label}`}>
        <span className="label-ikon" aria-hidden="true">
          <IkonLabel label={hasil.label} />
        </span>
        <span className="label-kata">{label.kata}</span>
        <span className="label-skor">Skor {hasil.skor} dari 100</span>
      </p>

      {hasil.label === "risiko_rendah" && (
        <p className="peringatan">
          <strong>{PERINGATAN_RISIKO_RENDAH}</strong>
        </p>
      )}

      <p className="penjelasan-hasil">{hasil.penjelasan}</p>

      {hasil.catatanAI && <p className="catatan-ai">{CATATAN_AI_TIDAK_TERSEDIA}</p>}

      {hasil.modus.length > 0 && (
        <div className="modus-blok">
          <span className="modus-judul">Modus yang cocok:</span>
          {/* `modus` sudah urut jumlah bobot; elemen pertama adalah Modus terkuat. */}
          <ul className="modus-daftar">
            {hasil.modus.map((m) => (
              <li key={m} className="modus-pil">
                {TAMPILAN_MODUS[m]}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasil.tandaBahaya.length > 0 && (
        <section className="bagian-hasil" aria-labelledby="judul-tanda-bahaya">
          <h3 id="judul-tanda-bahaya">Tanda bahaya</h3>
          <ul className="daftar daftar-tanda-bahaya">
            {hasil.tandaBahaya.map((t) => (
              <li key={`${t.rentang[0]}-${t.rentang[1]}-${t.alasan}`}>
                <span>{t.alasan}</span>
                <q className="kutipan">{t.kutipan}</q>
              </li>
            ))}
          </ul>
        </section>
      )}

      {hasil.tandaBahayaTersirat.length > 0 && (
        <section className="bagian-hasil" aria-labelledby="judul-tersirat">
          <h3 id="judul-tersirat">Yang tidak disebutkan di teks</h3>
          <ul className="daftar">
            {hasil.tandaBahayaTersirat.map((t) => (
              <li key={t.alasan}>{t.alasan}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="bagian-hasil" aria-labelledby="judul-langkah">
        <h3 id="judul-langkah">{JUDUL_LANGKAH}</h3>
        <DaftarLangkah langkah={[...hasil.langkahAman.umum, ...hasil.langkahAman.spesifik]} />
      </section>

      {hasil.langkahDarurat && (
        <section className="bagian-hasil kotak-darurat" aria-labelledby="judul-darurat">
          <h3 id="judul-darurat">{JUDUL_LANGKAH_DARURAT}</h3>
          <section className="darurat-grup" aria-labelledby="judul-sudah-transfer">
            <h4 id="judul-sudah-transfer">{JUDUL_SUDAH_TRANSFER}</h4>
            <DaftarLangkah langkah={hasil.langkahDarurat.sudahTransfer} />
          </section>
          <section className="darurat-grup" aria-labelledby="judul-sudah-kirim-data">
            <h4 id="judul-sudah-kirim-data">{JUDUL_SUDAH_KIRIM_DATA}</h4>
            <DaftarLangkah langkah={hasil.langkahDarurat.sudahKirimData} />
          </section>
        </section>
      )}

      <section className="bagian-hasil" aria-labelledby="judul-teks">
        <h3 id="judul-teks">Teks yang dicek</h3>
        {hasil.tandaBahaya.length > 0 && (
          <p className="petunjuk-sorotan">Kalimat yang menjadi tanda bahaya diberi tanda di bawah ini.</p>
        )}
        <TeksBersorotan teks={teks} tandaBahaya={hasil.tandaBahaya} />
      </section>

      <p className="tagline-hasil">{TAGLINE}</p>
    </article>
  );
}

function IkonLabel({ label }: { label: Label }) {
  if (label === "risiko_rendah") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
    );
  }
  if (label === "waspada") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
    );
  }
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  );
}

/**
 * Daftar Langkah. Teks Langkah bertautan menjadi teks tautannya, dan domain
 * resmi selalu tampil di sampingnya sebagai teks biasa, supaya pengguna bisa
 * mencocokkan alamat sebelum membuka (IASC sering ditiru situs palsu).
 */
function DaftarLangkah({ langkah }: { langkah: Langkah[] }) {
  return (
    <ul className="daftar">
      {/* Daftar statis yang tidak pernah diurutkan ulang, jadi indeks cukup sebagai key. */}
      {langkah.map((l, i) => (
        <li key={i}>
          {l.tautan ? (
            <>
              <a href={l.tautan.url} target="_blank" rel="noopener noreferrer">
                {l.teks}
              </a>{" "}
              ({l.tautan.domain})
            </>
          ) : (
            l.teks
          )}
        </li>
      ))}
    </ul>
  );
}
