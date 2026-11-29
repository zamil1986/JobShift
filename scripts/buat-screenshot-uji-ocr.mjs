// Membuat screenshot uji OCR ukuran HP (1080×2400) dari teks data/dev.jsonl,
// untuk mengukur waktu OCR di HP (tiket 09). Hasilnya PNG di luar public/,
// jadi tidak ikut ter-deploy. Butuh `rsvg-convert` (librsvg).
//
//   node scripts/buat-screenshot-uji-ocr.mjs [folder-keluaran]
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const LEBAR = 1080;
const TINGGI = 2400;
const UKURAN_HURUF = 46;
const TINGGI_BARIS = 64;
const KARAKTER_PER_BARIS = 36;

const keluaran = path.resolve(
  process.argv[2] ?? ".scratch/jobshift-mvp/audit-m3/gambar",
);

const GAMBAR = [
  { nama: "09-ocr-uji-1-palsu.png", grup: "Info Loker Kita", id: ["dev-002", "dev-006"] },
  { nama: "09-ocr-uji-2-asli.png", grup: "Loker Jabodetabek", id: ["dev-007", "dev-009"] },
];

const dataset = new Map(
  readFileSync("data/dev.jsonl", "utf8")
    .trim()
    .split("\n")
    .map((baris) => JSON.parse(baris))
    .map((contoh) => [contoh.id, contoh]),
);

function lipat(teks) {
  const baris = [];
  let sekarang = "";
  for (const kata of teks.split(/\s+/)) {
    if (sekarang && (sekarang + " " + kata).length > KARAKTER_PER_BARIS) {
      baris.push(sekarang);
      sekarang = kata;
    } else {
      sekarang = sekarang ? sekarang + " " + kata : kata;
    }
  }
  if (sekarang) baris.push(sekarang);
  return baris;
}

const aman = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svg({ grup, id }) {
  const isi = [];
  let y = 300;
  let jumlahBaris = 0;
  for (const [i, idContoh] of id.entries()) {
    const contoh = dataset.get(idContoh);
    if (!contoh) throw new Error(`${idContoh} tidak ada di data/dev.jsonl`);
    const baris = lipat(contoh.teks);
    jumlahBaris += baris.length;
    const tinggiGelembung = 120 + baris.length * TINGGI_BARIS + 40;
    isi.push(
      `<rect x="40" y="${y}" width="960" height="${tinggiGelembung}" rx="28" fill="#ffffff"/>`,
      `<text x="80" y="${y + 70}" font-size="38" font-weight="bold" fill="#1f7a5a">${i === 0 ? "Admin Loker" : "Rina (diteruskan)"}</text>`,
      ...baris.map(
        (b, n) =>
          `<text x="80" y="${y + 140 + n * TINGGI_BARIS}" font-size="${UKURAN_HURUF}" fill="#111111">${aman(b)}</text>`,
      ),
    );
    y += tinggiGelembung + 50;
  }
  const svgTeks = `<svg xmlns="http://www.w3.org/2000/svg" width="${LEBAR}" height="${TINGGI}" font-family="Helvetica, Arial, sans-serif">
<rect width="100%" height="100%" fill="#ece5dd"/>
<rect width="100%" height="90" fill="#0b5e4a"/>
<text x="40" y="60" font-size="36" fill="#ffffff">09.41</text>
<text x="1040" y="60" font-size="36" fill="#ffffff" text-anchor="end">4G  78%</text>
<rect y="90" width="100%" height="160" fill="#128c7e"/>
<text x="60" y="195" font-size="54" font-weight="bold" fill="#ffffff">${aman(grup)}</text>
${isi.join("\n")}
</svg>`;
  return { svgTeks, jumlahBaris };
}

mkdirSync(keluaran, { recursive: true });
const sementara = mkdtempSync(path.join(tmpdir(), "ocr-uji-"));
for (const gambar of GAMBAR) {
  const { svgTeks, jumlahBaris } = svg(gambar);
  const fileSvg = path.join(sementara, gambar.nama.replace(/\.png$/, ".svg"));
  const filePng = path.join(keluaran, gambar.nama);
  writeFileSync(fileSvg, svgTeks);
  execFileSync("rsvg-convert", ["-w", String(LEBAR), "-h", String(TINGGI), "-o", filePng, fileSvg]);
  const karakter = gambar.id.reduce((n, id) => n + dataset.get(id).teks.length, 0);
  console.log(`${filePng}: ${gambar.id.join(" + ")}, ${jumlahBaris} baris isi, ${karakter} karakter`);
}
rmSync(sementara, { recursive: true, force: true });
