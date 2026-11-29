/**
 * Judul dua kalimat: tiap kalimat di barisnya sendiri, jadi baris tidak
 * pernah patah di tengah kalimat pada layar sempit (DESIGN.md, "The Kalimat
 * Utuh Rule").
 */
export function Kalimat({ teks }: { teks: string }) {
  return teks.split(/(?<=[.?!])\s+/).map((k) => (
    <span key={k} className="kalimat">
      {k}{" "}
    </span>
  ));
}
