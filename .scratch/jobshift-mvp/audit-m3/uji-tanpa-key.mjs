// Tiket 14: "API key dimatikan, lalu 5 contoh tetap berlabel".
// Memanggil route POST /api/cek yang sama dengan production, tanpa GROQ_API_KEY.
// Jalankan dari akar repo: node .scratch/jobshift-mvp/audit-m3/uji-tanpa-key.mjs
import fs from "node:fs";
import { createServer } from "vite";

delete process.env.GROQ_API_KEY;
const server = await createServer({
  root: process.cwd(),
  appType: "custom",
  logLevel: "silent",
  server: { middlewareMode: true, watch: null },
  optimizeDeps: { noDiscovery: true },
  resolve: { tsconfigPaths: true },
});

try {
  const { POST } = await server.ssrLoadModule("/src/app/api/cek/route.ts");
  const { CONTOH_SIAP_PAKAI } = await server.ssrLoadModule("/src/ui/contoh.ts").catch(() => ({}));
  const dev = fs.readFileSync("data/dev.jsonl", "utf8").trim().split("\n").map((l) => JSON.parse(l));
  // 3 teks bebas (satu per Modus) + 1 Asli + 1 contoh siap pakai, kalau modulnya ada.
  const pilih = [
    dev.find((c) => c.modus === "tugas"),
    dev.find((c) => c.modus === "lokal"),
    dev.find((c) => c.modus === "luar_negeri" || c.modus === "luar-negeri"),
    dev.find((c) => c.kebenaran === "asli"),
    dev.filter((c) => c.kebenaran === "palsu")[5],
  ].filter(Boolean);
  for (const c of pilih) {
    const res = await POST(new Request("http://x/api/cek", { method: "POST", body: JSON.stringify({ teks: c.teks }) }));
    const j = await res.json();
    console.log(
      `${c.id} (${c.kebenaran}${c.modus ? ", " + c.modus : ""}): HTTP ${res.status}, label ${j.label}, skor ${j.skor}, sumber ${j.sumberPenilaian}, catatanAI ${j.catatanAI ?? "-"}`,
    );
  }
  if (CONTOH_SIAP_PAKAI) console.log("(contoh siap pakai tersedia, tidak diuji di skrip ini)");
} finally {
  await server.close();
}
