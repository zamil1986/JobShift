# Prompt untuk pekerjaan yang belum selesai

Status per 29 November 2026 (`main` `97fbfb9`). Tiket 01, 03–08, 10–13, 15, dan 16 sudah `selesai`. Yang tersisa semuanya butuh manusia (HP sungguhan, Firefox, jaringan seluler, keputusan pembekuan):

| Tiket | Sisa | Siapa | Dokumen hasil |
|---|---|---|---|
| 09 | Waktu OCR di HP kelas menengah | Zamil | tiket 09 |
| 18 | Ukur ulang target sentuh di Firefox 360 px | Nadine | tiket 18 |
| 14 Tahap 1b | Uji Chrome Android dan Safari iOS, lalu kesimpulan akhir | Nadine | `audit-m3/nadine.md` |
| 14 Tahap 1c | 20 percobaan p95 dari HP lewat data seluler | Naja | `audit-m3/naja.md` |
| 17 | Kotak terakhir (uji p95 setelah key aktif) | ikut Tahap 1c | tiket 17 |
| 14 Tahap 2 | Pembekuan bobot, commit Set test, eval sekali, tutup tiket 14 dan 02 | Naja | tiket 14, 02 |

## Urutan

1. **Paralel:** prompt A (Zamil, tiket 09), prompt B (Nadine, tiket 18 + Tahap 1b), prompt C (Naja, Tahap 1c + tiket 17). Ketiganya menyentuh file berbeda, jadi tidak akan konflik.
2. **Terakhir:** prompt D (Naja, Tahap 2), setelah PR A, B, dan C di-merge dan tidak ada temuan yang memblokir rilis.

## Prompt tunggal (satu orang, satu session)

Kalau semua sisa pekerjaan dijalankan satu orang dalam satu session, pakai blok ini sebagai pengganti prompt A–D. Agen mengerjakan bagian yang bisa ia kerjakan, lalu berhenti dan menunggu setiap kali butuh angka dari HP atau Firefox.

```
Tutup semua sisa pekerjaan rilis M3 JobShift dalam satu session. Saya yang memegang HP, Firefox, dan akses Vercel/GitHub. Kamu yang menyiapkan, mencatat, menghitung, dan mengedit file.

Baca dulu: AGENTS.md, GLOSSARY.md, docs/adr/, PRD.md (NFR dan metrik), DESIGN.md, .scratch/jobshift-mvp/spec.md, .scratch/jobshift-mvp/prompt-sisa.md (tabel status), tiket 02, 09, 14, 17, dan 18 di .scratch/jobshift-mvp/issues/, serta ketiga file di .scratch/jobshift-mvp/audit-m3/.

Aturan yang berlaku sepanjang session:
- Uji di URL publik https://job-shift-navy.vercel.app, bukan localhost.
- Jangan pernah mengarang angka ukur. Setiap angka dari HP atau Firefox harus datang dari saya. Kalau belum ada, berhenti dan tunggu.
- Jangan ubah kontrak HasilCek (src/cek/tipe.ts). Jangan ubah Aturan di src/cek/aturan sampai pembekuan di Bagian 4, dan sesudahnya juga tidak.
- Jangan ketik API key atau password.
- Temuan baru jadi tiket baru di .scratch/jobshift-mvp/issues/ (nomor berikutnya, Status: needs-triage), lalu tanyakan saya apakah itu memblokir rilis.
- Setelah setiap bagian: jalankan npm run typecheck, npm test, dan npm run lint, lalu commit dengan pesan "Tiket NN: ...". Jangan push atau merge tanpa izin saya.
- Mulai dari main terbaru di branch m3-penutupan.

Bagian 1, tiket 09 (waktu OCR di HP):
1. Buat 2 screenshot uji ukuran HP (1080×2400, ±20 baris, teks dari data/dev.jsonl) di luar public/. Beri tahu saya cara memindahkannya ke HP.
2. Beri saya langkah ukur: Chrome Android, data seluler, dari memilih file sampai teks muncul di kotak, pertama kali (tanpa cache) dan kedua kali. Tanyakan model HP saya. Tunggu angkanya.
3. Catat di tabel "Waktu OCR" tiket 09. Kalau semua < 15 detik, centang dan ubah Status menjadi selesai. Kalau ada yang ≥ 15 detik, usulkan perbaikan di src/ui saja, kerjakan test-first setelah saya setuju, lalu tandai bahwa ukur ulang menunggu deploy.

Bagian 2, tiket 18 dan Tahap 1b (tampilan):
1. Beri saya potongan JavaScript untuk konsol Firefox (Responsive Design Mode 360 × 640, keadaan / setelah Cek contoh "Kerja tugas online") yang mengukur keenam target di tabel tiket 18 dengan getClientRects() per baris, plus skip link saat difokus. Tunggu keluarannya, catat di tiket 18. Kalau semua ≥ 44 px, centang kriteria terakhir dan ubah Status menjadi selesai.
2. Beri saya langkah uji singkat untuk Chrome Android dan Safari iOS sesuai bagian HP di audit-m3/nadine.md (tiga keadaan, tata letak 360 px, gulir mendatar, huruf, ketukan tautan kecil, kontras, reduce motion dan cara menyalakannya). Tunggu hasil dan screenshot saya.
3. Isi matriks HP di nadine.md dan perbarui baris "Status kriteria" menjadi LULUS atau GAGAL.

Bagian 3, Tahap 1c dan tiket 17 (p95 di data seluler):
1. Ringkas prosedur di audit-m3/naja.md untuk saya: cek awal teks bebas harus aturan+AI, jeda 20 detik antarpercobaan, cara mencatat waktu. Tanyakan model HP, operator, dan sinyal. Tunggu 20 angka.
2. Isi tabel di naja.md. Hitung p50, p95 (nearest-rank, sama dengan hitungP95 di src/eval/eval.ts), dan maks. Tandai dugaan AI timeout. Tulis kesimpulan LULUS, GAGAL, atau "belum pasti" (p95 stopwatch di 4.700–5.300 ms berarti ulang dengan chrome://inspect).
3. Centang kotak terakhir tiket 17 dengan tautan ke naja.md dan ubah Status tiket 17 menjadi selesai.

Titik henti sebelum Bagian 4:
- Tampilkan ringkasan: status tiket 09, 17, 18, dan kesimpulan daniel.md, nadine.md, naja.md.
- Kalau ada yang GAGAL tanpa tiket selesai, atau ada perbaikan yang belum ter-deploy, berhenti di sini. Sebutkan apa yang harus selesai dulu.
- Kalau semuanya lulus, minta izin saya untuk push branch dan membuka PR. Bagian 4 baru mulai setelah PR itu saya merge dan production sudah ter-deploy.

Bagian 4, Tahap 2 (pembekuan, eval Set test, penutupan), di branch baru tiket-14-penutupan dari main terbaru:
1. Minta konfirmasi tertulis dari saya bahwa Zamil dan Daniel sudah setuju tidak ada lagi perubahan Aturan. Catat hash commit main saat ini sebagai commit pembekuan di tiket 14.
2. Minta saya menyalin Set test dari ~/jobshift-set-test/test.jsonl milik Naja ke data/test.jsonl (atau minta izin saya untuk menyalinnya sendiri kalau file itu ada di mesin ini). Validasi dengan npm run cek-dataset -- --set test. Commit hanya file itu.
3. Jalankan npm run eval -- --set test SEKALI. Simpan keluarannya. Jangan menyetel Aturan setelah melihat angkanya, sejelek apa pun.
4. Pastikan angka Set test (pembilang/penyebut) dan jumlah contoh sintetis tampil di halaman Cara kerja, lokal dan di URL publik setelah deploy.
5. Gabungkan ke tiket 14: centang kriteria yang terbukti, lalu tulis ringkasan per kriteria di Comments dengan tautan ke file audit-m3, angka eval, dan commit pembekuan. Centang kriteria "di-commit" di tiket 02 dan ubah Status tiket 02 menjadi selesai.
6. Ubah Status tiket 14 menjadi selesai hanya kalau semua kriteria lulus. Kalau tidak, sebutkan yang tersisa.
7. Perbarui tabel status di prompt-sisa.md, lalu minta izin saya untuk push dan membuka PR.

Terakhir, jalankan /retro untuk session ini.
```

## Cara pakai prompt A–D

Satu prompt untuk satu session baru (atau `/clear` dulu), di branch sendiri:

1. `git switch main && git pull origin main`
2. `git switch -c <branch di prompt>`
3. Salin satu blok prompt di bawah apa adanya.
4. Setelah selesai: `npm run typecheck && npm test && npm run lint`, push, buka PR.

Aturan bersama yang tertanam di setiap prompt:

- Baca `AGENTS.md`, `spec.md`, `GLOSSARY.md`, dan `docs/adr/`.
- Jangan ubah kontrak `HasilCek` di `src/cek/tipe.ts` dan jangan ubah Aturan (bobot menunggu dibekukan di Tahap 2).
- Agent tidak pernah mengetik API key atau password, dan tidak pernah mengarang angka ukur. Angka dari HP dikirim manusia.
- Uji di URL publik https://job-shift-navy.vercel.app, bukan localhost.

---

### Prompt A: Tiket 09, waktu OCR di HP (Zamil)

Branch: `tiket-09-ocr-hp`

```
/implement .scratch/jobshift-mvp/issues/09-input-screenshot-ocr.md

Semua kriteria tiket 09 sudah selesai kecuali: waktu OCR diukur di satu HP kelas menengah dan dicatat (target < 15 detik). Baca bagian "Waktu OCR" di tiket.

Langkah:
1. Siapkan 2 screenshot uji ukuran HP (1080×2400, ±20 baris lowongan, teks dari data/dev.jsonl yang sudah disamarkan). Simpan di luar public/ supaya tidak ikut ter-deploy. Beri tahu saya cara memindahkannya ke HP.
2. Beri saya langkah ukur yang jelas: buka URL publik di Chrome Android, ukur dari memilih file sampai teks muncul di kotak, dua kali (pertama kali tanpa cache, lalu kedua kali), di data seluler. Tanyakan model HP saya.
3. Tunggu sampai saya mengirim angka. Jangan mengarang angka.
4. Catat angkanya di tabel "Waktu OCR" di tiket, lengkap dengan model HP, jaringan, dan pertama kali atau kedua kali.
5. Kalau ada angka ≥ 15 detik:
   - usulkan perbaikan, misalnya perkecil gambar sebelum OCR, potong ke area teks, atau pemuatan core yang lebih ringan;
   - setelah saya setuju, kerjakan test-first, hanya di src/ui (jangan sentuh src/cek);
   - setelah deploy, minta saya ukur ulang.
   Kalau semua di bawah 15 detik, centang kriteria dan ubah Status menjadi selesai.
6. Jangan edit tiket 14 atau file audit-m3. Tiket 14 dirangkum di Tahap 2.
```

### Prompt B: Tiket 18 + Tahap 1b, tampilan di HP dan Firefox (Nadine)

Branch: `tiket-14-audit-tampilan-hp`

```
/implement .scratch/jobshift-mvp/issues/18-target-sentuh-tautan-teks.md

Saya Nadine. Saya menutup dua hal yang saling terkait:
- tiket 18: perbaikan target sentuh sudah ada di production (lihat "Verifikasi production" di tiket). Sisa satu kriteria: ukur ulang dengan getClientRects() di Firefox 360 px.
- Tahap 1b audit M3 (.scratch/jobshift-mvp/audit-m3/nadine.md): statusnya masih GAGAL karena tiket 18, dan Chrome Android serta Safari iOS belum diuji di HP sungguhan.

Baca dulu: tiket 18, audit-m3/nadine.md (cara ukur di bagian 1 dan langkah HP), PRD.md NFR-06/07, dan DESIGN.md.

Aturan kerja:
- JANGAN edit file tiket 14. Hasil Tahap 1b ditulis di audit-m3/nadine.md, hasil Firefox untuk tiket 18 ditulis di tiket 18.
- Ini audit. Bug tampilan baru dibuat tiket baru di .scratch/jobshift-mvp/issues/ (nomor berikutnya, Status: needs-triage, dengan browser, lebar, dan screenshot), tidak diperbaiki di sini.

Langkah:
1. Firefox 360 px: ukur ulang keenam target di tabel tiket 18 di URL publik, dengan cara yang sama seperti di nadine.md (getClientRects() per baris, keadaan / setelah Cek contoh "Kerja tugas online"). Kalau Firefox tidak bisa kamu jalankan, beri saya potongan JavaScript untuk ditempel di konsol Firefox (Responsive Design Mode 360 × 640) dan tunggu keluarannya. Catat hasilnya di tiket 18. Kalau semua ≥ 44 px, centang kriteria terakhir dan ubah Status tiket 18 menjadi selesai.
2. HP sungguhan: beri saya langkah uji singkat untuk Chrome Android dan Safari iOS. Isinya: halaman yang dibuka (/ kosong, / dengan hasil Bahaya, Cara kerja), hal yang diperiksa (tata letak, gulir mendatar, huruf, ketukan tautan kecil, kontras), dan cara menyalakan reduce motion di Android dan iOS. Tunggu hasil dan screenshot dari saya. Jangan mengarang hasil.
3. Isi matriks HP di nadine.md, lalu perbarui baris "Status kriteria" di atas file itu menjadi LULUS atau GAGAL berdasarkan desktop (setelah tiket 18) dan HP.
```

### Prompt C: Tahap 1c, p95 dari HP lewat data seluler (Naja)

Branch: `tiket-14-audit-kecepatan-hasil`

```
/implement .scratch/jobshift-mvp/issues/14-audit-rilis-m3.md

Saya Ayudhya Naja. Ini lanjutan Tahap 1c audit rilis M3. Prosedur, daftar 20 teks uji, dan tabel kosongnya sudah ada di .scratch/jobshift-mvp/audit-m3/naja.md. Yang kurang hanya angkanya. GROQ_API_KEY sudah aktif di production sejak tiket 17 (PR #17 sudah di-merge), jadi hasil uji sekarang mewakili produk dengan lapisan AI.

Baca dulu: audit-m3/naja.md, tiket 17, dan spec.md bagian lapisan AI (timeout 3,5 detik).

Aturan kerja:
- JANGAN edit file tiket 14. Tulis hasil di audit-m3/naja.md.
- JANGAN menjalankan eval --set test. Itu baru di Tahap 2.

Langkah:
1. Ringkas langkah ukur dari naja.md untuk saya: cek awal teks bebas (harus aturan+AI), jeda 20 detik antarpercobaan karena batas token per menit Groq, dan cara mencatat waktu.
2. Tanyakan model HP, operator, dan kekuatan sinyal saya. Lalu tunggu 20 angka dari saya. Jangan mengarang angka.
3. Isi tabel di naja.md. Hitung p50, p95 (nearest-rank, sama seperti hitungP95 di src/eval/eval.ts), dan maks. Tandai dugaan AI timeout sesuai aturan di naja.md. Tulis kesimpulan LULUS, GAGAL, atau "belum pasti" (kalau p95 stopwatch di 4.700–5.300 ms, ulang dengan chrome://inspect).
4. Kalau GAGAL, buat tiket baru (Status: needs-triage) dengan angkanya.
5. Di tiket 17, centang kotak terakhir (uji p95 setelah key aktif) dengan tautan ke naja.md, lalu ubah Status tiket 17 menjadi selesai.
```

### Prompt D: Tahap 2, pembekuan, eval Set test, dan penutupan (Naja)

Mulai hanya setelah PR dari prompt A, B, dan C di-merge. Branch: `tiket-14-penutupan`

```
/implement .scratch/jobshift-mvp/issues/14-audit-rilis-m3.md

Saya Ayudhya Naja, pemegang Set test. Ini Tahap 2 (penutupan) audit rilis M3. Tahap 1 sudah selesai: hasilnya ada di .scratch/jobshift-mvp/audit-m3/daniel.md, nadine.md, dan naja.md.

Baca dulu: tiket 14, ketiga file audit-m3, tiket 02, 09, 16, 17, dan 18, spec.md bagian "Dataset dan eval", src/eval/cli.ts (sintaks flag), dan halaman Cara kerja.

Langkah:
1. Pemeriksaan pra-syarat. Berhenti dan beri tahu saya kalau salah satu belum benar:
   - tiket 09, 16, 17, dan 18 berstatus selesai di main;
   - kesimpulan di daniel.md, nadine.md, dan naja.md semuanya LULUS, atau setiap GAGAL sudah punya tiket yang selesai;
   - tidak ada tiket needs-triage atau ready-for-agent yang mengubah src/cek/aturan.
   Pembekuan tidak boleh dilakukan selagi masih ada perbaikan Aturan yang tertunda.
2. Bekukan bobot Aturan:
   - minta konfirmasi tertulis dari Zamil dan Daniel bahwa tidak ada lagi perubahan Aturan;
   - catat hash commit main saat ini sebagai commit pembekuan di tiket 14.
3. Set test:
   - salin ~/jobshift-set-test/test.jsonl ke data/test.jsonl;
   - validasi format dengan npm run cek-dataset -- --set test;
   - commit hanya file itu.
4. Jalankan npm run eval -- --set test SEKALI. Simpan keluarannya. Jangan menyetel Aturan setelah melihat angkanya, walaupun angkanya jelek. Angka jujur lebih penting.
5. Pastikan angka Set test (dengan pembilang dan penyebut) dan jumlah contoh sintetis tampil di halaman Cara kerja, lokal dan di URL publik setelah deploy.
6. Gabungkan ke tiket 14:
   - centang kriteria yang terbukti;
   - di bagian Comments, ringkas hasil per kriteria dengan tautan ke file audit-m3, lalu angka eval dan commit pembekuan.
   Centang juga kriteria "Set test ... di-commit" di tiket 02 dan ubah Status tiket 02 menjadi selesai.
7. Ubah Status tiket 14 menjadi selesai hanya kalau semua kriteria lulus. Kalau ada yang gagal, biarkan tiket terbuka dan sebutkan yang tersisa.
```

## Setelah semuanya selesai

Jalankan `/retro` di session Tahap 2, sebelum `/clear`. Topiknya: alur audit bertahap, tiket temuan yang lahir di tengah audit (16, 17, 18), dan tabrakan nomor tiket antar-PR.
