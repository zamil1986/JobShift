"use client";

import { useId, useState, type FormEvent } from "react";
import { PANJANG_MAKS, panjangTeks, periksaPanjang } from "@/cek/panjang";
import { PESAN_ERROR, PESAN_GAGAL_SERVER } from "@/cek/pesan";
import type { ErrorCek, HasilCek } from "@/cek/tipe";
import { DISCLAIMER_PRIVASI, PESAN_GAGAL_KONEKSI } from "./salinan";
import { TampilanHasil } from "./TampilanHasil";

const angka = new Intl.NumberFormat("id-ID");

export function FormCek() {
  const [teks, setTeks] = useState("");
  const [galat, setGalat] = useState<string | null>(null);
  const [memuat, setMemuat] = useState(false);
  const [cekTerakhir, setCekTerakhir] = useState<{ hasil: HasilCek; teks: string } | null>(null);

  const idKotak = useId();
  const idPenghitung = useId();
  const idGalat = useId();

  const panjang = panjangTeks(teks);
  const kelebihan = panjang > PANJANG_MAKS;

  async function jalankanCek(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (memuat) return;

    // Teks di luar batas tidak dicek sama sekali; pesannya sama dengan API.
    const kode = periksaPanjang(teks);
    if (kode) {
      setGalat(PESAN_ERROR[kode]);
      setCekTerakhir(null);
      return;
    }

    const teksDicek = teks;
    setMemuat(true);
    setGalat(null);
    try {
      const res = await fetch("/api/cek", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ teks: teksDicek }),
      });
      const body: unknown = await res.json().catch(() => null);
      if (res.ok) {
        setCekTerakhir({ hasil: body as HasilCek, teks: teksDicek });
      } else {
        setCekTerakhir(null);
        setGalat((body as Partial<ErrorCek> | null)?.error?.pesan ?? PESAN_GAGAL_SERVER);
      }
    } catch {
      setCekTerakhir(null);
      setGalat(PESAN_GAGAL_KONEKSI);
    } finally {
      setMemuat(false);
    }
  }

  return (
    <>
      <form className="form-cek" onSubmit={jalankanCek} noValidate>
        <label htmlFor={idKotak} className="label-kotak">
          Tempel teks lowongan di sini
        </label>
        <textarea
          id={idKotak}
          name="teks"
          value={teks}
          onChange={(e) => {
            setTeks(e.target.value);
            setGalat(null);
          }}
          rows={8}
          spellCheck={false}
          aria-describedby={galat ? `${idPenghitung} ${idGalat}` : idPenghitung}
          aria-invalid={galat ? true : undefined}
          placeholder="Contoh: Dibutuhkan admin online, kerja dari rumah, gaji harian…"
        />
        <div className="baris-meta-input">
          {teks.length > 0 && !memuat ? (
            <button
              type="button"
              className="tombol-bersihkan"
              onClick={() => {
                setTeks("");
                setGalat(null);
              }}
            >
              Bersihkan
            </button>
          ) : (
            <span aria-hidden="true" />
          )}
          <p id={idPenghitung} className={kelebihan ? "penghitung penghitung-lebih" : "penghitung"}>
            {angka.format(panjang)} / {angka.format(PANJANG_MAKS)} karakter
          </p>
        </div>

        {galat && (
          <p id={idGalat} className="galat" role="alert">
            {galat}
          </p>
        )}

        <button type="submit" className="tombol-cek" disabled={panjang === 0 || memuat}>
          {memuat && <span className="spinner" aria-hidden="true" />}
          <span>{memuat ? "Mengecek…" : "Cek"}</span>
        </button>
        <p className="disclaimer">
          <svg
            className="ikon-privasi"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>{DISCLAIMER_PRIVASI}</span>
        </p>
      </form>

      <div aria-live="polite" className="wadah-hasil">
        {cekTerakhir && <TampilanHasil hasil={cekTerakhir.hasil} teks={cekTerakhir.teks} />}
      </div>
    </>
  );
}
