# 09: Input screenshot dengan OCR di browser

**What to build:** Pengguna mengunggah screenshot lowongan. Teksnya dibaca di browser dengan indikator progres, lalu tampil di kotak teks yang bisa diedit sebelum dicek. Gambar tidak pernah meninggalkan perangkat. Lihat PRD FR-02 dan spec bagian Stack.

**Blocked by:** 01

**Status:** selesai

- [x] Menerima PNG/JPG/WebP ≤ 5 MB; file lain atau yang lebih besar ditolak dengan pesan yang jelas
- [x] Tesseract.js `ind`+`eng` berjalan di Web Worker dengan data bahasa yang di-host sendiri; tidak ada request gambar ke server (dicek di tab Network)
- [x] Indikator progres OCR bisa diakses screen reader
- [x] Hasil OCR mengisi kotak teks yang bisa diedit, dengan penghitung; teks > 3.000 karakter tidak dipotong otomatis
- [x] OCR gagal atau hasilnya kosong → pengguna diarahkan untuk menempel teks
- [x] Waktu OCR diukur di satu HP kelas menengah dan dicatat (target < 15 detik): 5,11 dan 5,27 detik di Redmi Note 13 Pro, lihat "Waktu OCR"

## Comments

### Implementasi (27 November 2026)

- Validasi berkas: `src/ui/gambar.ts` (tes di `src/ui/gambar.test.ts`). Tipe dari MIME; ekstensi hanya dipakai kalau browser tidak mengisi tipe. Batas tepat 5 MB (5.242.880 byte) diterima, 1 byte di atasnya ditolak. File kosong juga ditolak.
- OCR: `src/ui/ocr.ts` memuat Tesseract.js lewat `import()` dinamis dan memakai `createWorker(["ind", "eng"], OEM.LSTM_ONLY)` dengan `workerPath`, `corePath`, `langPath` ke `/tesseract` di situs sendiri (`workerBlobURL: false`). Gambar dibaca dari `Blob` di worker, tidak ada request gambar.
- Aset OCR disalin dari `node_modules` ke `public/tesseract/` oleh `scripts/salin-tesseract.mjs`, yang jalan otomatis di `predev` dan `prebuild` (atau manual: `npm run aset:ocr`). Folder itu di-gitignore. Isinya: `worker.min.js`, 3 varian core LSTM (`.wasm.js`, ~3,9 MB masing-masing, browser hanya memuat satu), `ind.traineddata.gz` (1,2 MB) dan `eng.traineddata.gz` (3,0 MB) versi `4.0.0_best_int`. Data bahasa disimpan di IndexedDB setelah dimuat pertama kali.
- UI: `src/ui/UnggahScreenshot.tsx`, dipasang di `FormCek` di bawah penghitung. Progres tampil di `role="status"` + `aria-live="polite"` (persen dibulatkan per 10%) dan `<progress>`. Setelah sukses, teks mengganti isi kotak tanpa dipotong dan fokus pindah ke kotak teks. Tombol Cek nonaktif selama OCR.
- Dicek manual di Chrome desktop (tab Network): hanya ada GET ke `/tesseract/*` di localhost dan POST `/api/cek` berisi teks. Tidak ada request ke CDN dan tidak ada request yang membawa gambar.

### Waktu OCR

Diukur di Chrome desktop (laptop pengembang, panel browser tersembunyi), screenshot sintetis:

| Gambar | Teks | Waktu |
|---|---|---|
| 1080×1400 PNG, 9 baris, pertama kali (core + data bahasa belum di-cache) | ±300 karakter | 3,3 detik |
| 1080×2400 PNG (ukuran screenshot HP), 20 baris | 666 karakter | 6,2 detik (2 kali, stabil) |
| Gambar yang sama diperkecil ke 720×1600 | 666 karakter | 5,2 detik |
| 1400×3940 PNG, 80 baris (kasus ekstrem) | 5.919 karakter | 41 detik |

**HP kelas menengah (Zamil, 29 November 2026).** Diukur di https://job-shift-navy.vercel.app (production dari `main` `97fbfb9`) dengan Chrome Android di tab Samaran baru, memakai stopwatch dari pemilih file tertutup ("Menyiapkan pembaca teks…" muncul) sampai teks masuk ke kotak bersama pesan "Teks dari screenshot sudah masuk ke kotak teks…". Screenshot uji dibuat dari `data/dev.jsonl` oleh `scripts/buat-screenshot-uji-ocr.mjs` dan disimpan di luar `public/`: [09-ocr-uji-1-palsu.png](../audit-m3/gambar/09-ocr-uji-1-palsu.png) dan [09-ocr-uji-2-asli.png](../audit-m3/gambar/09-ocr-uji-2-asli.png).

| HP | Percobaan | Gambar | Teks | Waktu |
|---|---|---|---|---|
| Redmi Note 13 Pro | A1, pertama kali (tab Samaran baru, data bahasa belum di-cache) | 09-ocr-uji-1-palsu.png, 1080×2400, 16 baris isi (`dev-002` + `dev-006`) | 535 karakter | 5,11 detik |
| Redmi Note 13 Pro | A2, kedua kali (tab yang sama, tanpa muat ulang) | 09-ocr-uji-2-asli.png, 1080×2400, 21 baris isi (`dev-007` + `dev-009`) | 595 karakter | 5,27 detik |

- Kedua angka di bawah target 15 detik, jadi kriteria terpenuhi.
- Hasil OCR kedua gambar terbaca benar semua menurut penguji.
- Langkah ukur meminta data seluler. Jenis jaringan, operator, kekuatan sinyal, versi Android, dan versi Chrome tidak dilaporkan. Putaran B (urutan gambar ditukar) tidak dijalankan.
- Pertama kali dan kedua kali hampir sama (5,11 dan 5,27 detik). Kemungkinan besar pengunduhan core dan data bahasa (±8 MB) bukan penentu utama waktu di HP ini. Gambar kedua juga sedikit lebih panjang.

### Catatan untuk tiket lain

- Tiket 15 (desain visual): `<input type="file">` dan `<progress>` masih memakai gaya bawaan browser, jadi target sentuh tombol unggah kemungkinan di bawah 44×44 px (NFR-06), dan `<progress>` tanpa nilai beranimasi walau `prefers-reduced-motion`.
- Perlu satu uji manual dengan screen reader (TalkBack/NVDA): setelah OCR sukses, fokus pindah ke kotak teks bersamaan dengan pengumuman status "Teks dari screenshot sudah masuk…". Pastikan pengumumannya tetap terbaca.
