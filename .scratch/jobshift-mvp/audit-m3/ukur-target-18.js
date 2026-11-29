// Tiket 18: ukur target sentuh per baris tautan. Tempel di konsol Firefox
// (Responsive Design Mode 360 × 640) di https://job-shift-navy.vercel.app,
// SETELAH menekan contoh "Kerja tugas online" lalu Cek (hasil Bahaya tampil).
(() => {
  const ua = navigator.userAgent.match(/Firefox\/[\d.]+/)?.[0] ?? navigator.userAgent;
  const baris = [];
  const ukur = (el, nama) => {
    const rects = [...el.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
    rects.forEach((r, i) =>
      baris.push({
        target: nama + (rects.length > 1 ? ` (baris ${i + 1})` : ""),
        lebar: +r.width.toFixed(1),
        tinggi: +r.height.toFixed(1),
        lulus: r.height >= 44 ? "ya" : "TIDAK",
      }),
    );
    if (!rects.length) baris.push({ target: nama, lebar: 0, tinggi: 0, lulus: "TIDAK TERLIHAT" });
  };
  document.querySelectorAll(".disclaimer a").forEach((a) => ukur(a, `disclaimer: ${a.textContent.trim()}`));
  document.querySelectorAll(".tagline-hasil a").forEach((a) => ukur(a, `legenda: ${a.textContent.trim()}`));
  document.querySelectorAll(".fakta-sumber a").forEach((a) => ukur(a, `sumber: ${a.textContent.trim()}`));
  const lewati = document.querySelector(".lewati");
  if (lewati) {
    lewati.focus();
    ukur(lewati, `skip link: ${lewati.textContent.trim()}`);
  }
  // Semua target lain yang terlihat, untuk memastikan tidak ada temuan baru.
  const lain = [...document.querySelectorAll("a, button, input, textarea, select, [role=button]")]
    .filter((el) => !el.closest(".disclaimer, .tagline-hasil, .fakta-sumber") && el !== lewati)
    // r.height > 2 menyaring input file yang disembunyikan visual (1 × 1 px).
    .flatMap((el) => [...el.getClientRects()].filter((r) => r.width > 2 && r.height > 2 && r.height < 44)
      .map((r) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40)}" ${r.width.toFixed(1)}×${r.height.toFixed(1)}`));
  const gulirMendatar = document.documentElement.scrollWidth > document.documentElement.clientWidth;
  console.table(baris);
  const ringkas = [
    `${ua}, viewport ${innerWidth}×${innerHeight}, DPR ${devicePixelRatio}`,
    ...baris.map((b) => `${b.target}: ${b.lebar}×${b.tinggi} → ${b.lulus}`),
    `target lain < 44 px: ${lain.length ? lain.join("; ") : "tidak ada"}`,
    `gulir mendatar: ${gulirMendatar ? "ADA" : "tidak ada"}`,
  ].join("\n");
  console.log(ringkas);
  return ringkas;
})();
