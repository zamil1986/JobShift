# 14: Audit rilis M3

**What to build:** Sebelum fitur dikunci Sabtu 21.00, tim memverifikasi semua metrik dan kriteria P0 di URL publik, bukan di laptop. Ini pekerjaan manusia karena butuh HP sungguhan, jaringan seluler, dan Lighthouse. Temuan yang butuh perbaikan dijadikan tiket baru.

**Blocked by:** 09, 12, 13

**Status:** ready-for-human

- [x] Lighthouse Accessibility ≥ 95 di halaman cek dan Cara kerja (dengan hasil tampil)
- [x] Seluruh alur bisa dijalankan dengan keyboard; hasil dibacakan lewat `aria-live`; fokus pindah ke judul hasil
- [ ] Tampilan benar di Chrome Android, Safari iOS, Chrome dan Firefox desktop, mulai lebar 360 px; kontras, huruf 16 px, target 44 px, `prefers-reduced-motion`
- [ ] 20 percobaan dari HP lewat data seluler: p95 < 5 detik
- [x] API key dimatikan, lalu 5 contoh tetap berlabel
- [ ] Bobot Aturan dibekukan, Set test di-commit, dan `npm run eval --set test` dijalankan sekali; angkanya tampil di Cara kerja
- [x] README menjelaskan cara menjalankan, arsitektur, dan cara eval; `npm test` dan lint lulus

## Comments

**Verifikasi ulang setelah commit UI `bc66cb4` (Zamil, 29 November 2026):** Tahap 1a ([audit-m3/daniel.md](../audit-m3/daniel.md)) diaudit di `34a3826`. Sesudah itu `bc66cb4` mengubah 21 file UI, jadi kriteria 1, 2, 5, dan 7 diukur ulang di `main` `bc66cb4`. `src/cek`, `src/app/api`, `src/eval`, dan `data` tidak berubah sejak `34a3826`.

| Kriteria | Hasil | Cara ukur |
| --- | --- | --- |
| Lighthouse Accessibility ≥ 95 | **LULUS**: 100 (cek kosong), 100 (setelah Cek contoh "Kerja tugas online"), 100 (`/cara-kerja`), tidak ada audit biner yang gagal | Lighthouse 13.6.0 user flow, preset mobile, `onlyCategories: accessibility`, Brave headless (Chromium) lewat `puppeteer-core`, di https://job-shift-navy.vercel.app |
| Alur keyboard, `aria-live`, fokus ke judul hasil | **LULUS**: urutan Tab dimulai dari skip link, lalu navigasi, kotak teks, Cek, tautan disclaimer, input screenshot, empat tombol contoh. Enter di contoh mengisi kotak (358 karakter) dan memindahkan fokus ke kotak teks. Enter di Cek memindahkan fokus ke `h2#judul-hasil` "Hasil cek", yang ada di dalam `div.wadah-hasil[aria-live=polite]`, hasil Bahaya | Keyboard sungguhan (Tab, Shift+Tab, Enter) di browser bawaan Claude desktop (Chromium, macOS), URL publik |
| API key dimatikan, 5 contoh tetap berlabel | **LULUS**: `dev-001` bahaya 100, `dev-003` bahaya 60, `dev-005` bahaya 100, `dev-007` (Asli) risiko_rendah 0, `dev-006` bahaya 95. Semua HTTP 200, `sumberPenilaian: aturan`, `catatanAI: ai_tidak_tersedia` | Route `POST /api/cek` yang sama dengan production dipanggil lokal tanpa `GROQ_API_KEY`: [audit-m3/uji-tanpa-key.mjs](../audit-m3/uji-tanpa-key.mjs). Key production tidak dimatikan. Uji di production sudah dilakukan Daniel (bagian 4 daniel.md) |
| README, `npm test`, lint | **LULUS**: README memuat cara menjalankan, Arsitektur, dan Evaluasi. `npm test` 24 file, 529 tes lulus (macOS). `npm run lint` dan `npm run typecheck` keluar 0. Kegagalan Windows sudah diperbaiki di tiket 16 |  |

Belum terpenuhi:

- Kriteria 3 (tampilan di Chrome Android, Safari iOS, dan Firefox desktop): menunggu uji HP di [audit-m3/nadine.md](../audit-m3/nadine.md) dan ukuran Firefox di tiket 18.
- Kriteria 4 (20 percobaan p95 lewat data seluler): menunggu [audit-m3/naja.md](../audit-m3/naja.md).
- Kriteria 6: eval Set test belum dijalankan, menunggu `GROQ_API_KEY` di `.env.local`.

**Pembekuan Aturan (Zamil, 29 November 2026):** Zamil menyatakan di chat bahwa Zamil dan Daniel sepakat tidak ada lagi perubahan Aturan. Commit pembekuan: `main` `bc66cb4` (`bc66cb4db7549147aa33d6467cb1823775af5d87`). Set test di-commit sesudahnya di `384c63d` (tiket 02).

