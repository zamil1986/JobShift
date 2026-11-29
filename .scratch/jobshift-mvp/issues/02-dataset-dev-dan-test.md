# 02: Kumpulkan dataset Set dev dan Set test

**What to build:** Tim mengumpulkan 100 contoh lowongan dari sumber publik: Set dev 60 dan Set test 40, dengan jumlah Palsu dan Asli seimbang dan ketiga Modus terwakili. Set test dikumpulkan dan dipegang oleh anggota yang tidak menyetel Aturan. Ini pekerjaan manusia karena butuh penilaian sumber dan penyamaran manual. Lihat spec bagian Dataset dan eval.

**Blocked by:** None (can start immediately)

**Status:** selesai

- [x] Pemegang Set test sudah ditetapkan dan dicatat (bukan orang yang menyetel Aturan): **Ayudhya Naja**
- [x] Set dev 60 contoh dalam format JSONL sesuai spec (`id, teks, kebenaran, modus?, sumber, sintetis`) sudah di-commit
- [x] Set test 40 contoh tersimpan di luar repo sampai bobot dibekukan di M3, lalu di-commit (tersimpan di luar repo milik Ayudhya Naja sejak 28 November 2026; di-commit di `384c63d` pada 29 November 2026 setelah pembekuan di `bc66cb4`)
- [x] Setiap contoh sudah disamarkan dari nomor HP, nama orang, dan rekening sebelum di-commit
- [x] Contoh sintetis ditandai `sintetis: true` dan jumlahnya dicatat (Set dev: 60 dari 60 sintetis, direkonstruksi dari kasus cek fakta dan berita; URL di `sumber`. Set test: 40 dari 40 sintetis, dengan sumber berbeda dari Set dev)
- [x] Palsu/Asli kira-kira seimbang di tiap set; Modus Tugas, Lokal, dan Luar negeri masing-masing punya minimal 5 contoh Palsu di Set dev (Set dev: Palsu 30, Asli 30; Tugas 9, Lokal 12, Luar negeri 9. Set test: Palsu 20, Asli 20; Tugas 7, Lokal 7, Luar negeri 6)

## Comments

**Penutupan (Zamil, 29 November 2026):** Aturan dibekukan di `main` `bc66cb4` (lihat tiket 14). Set test disalin ke `data/test.jsonl` dan di-commit di `384c63d`. `npm run cek-dataset -- --set test` lolos: 40 contoh, Palsu 20, Asli 20, sintetis 40, Modus Palsu Tugas 7, Lokal 7, Luar negeri 6. Tidak ada teks yang sama dengan Set dev, dan nomor HP di dalamnya sudah disamarkan (`08xx-0000-xxxx`).

