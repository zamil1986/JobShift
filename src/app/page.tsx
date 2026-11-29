import { FormCek } from "@/ui/FormCek";
import { Navbar } from "@/ui/Navbar";
import { TAGLINE } from "@/ui/salinan";

export default function Beranda() {
  return (
    <div id="top" className="kulit-halaman">
      <Navbar />

      <div className="halaman">
        <header className="kepala">
          <h1>JobShift</h1>
          <p className="tagline">{TAGLINE}</p>
        </header>

        <main className="konten-utama">
          <section id="cek-lowongan" aria-label="Cek teks lowongan" className="kartu-form">
            <FormCek />
          </section>

          <section id="cara-kerja" className="bagian-info" aria-labelledby="judul-cara-kerja">
            <h2 id="judul-cara-kerja">Cara kerja</h2>
            <p className="pengantar-info">
              JobShift memeriksa teks lowongan yang kamu terima dari pesan pribadi atau media sosial
              dalam hitungan detik, tanpa perlu daftar akun.
            </p>
            <ol className="daftar-langkah-info">
              <li>
                <strong>Tempel teks lowongan:</strong> Salin seluruh pesan lowongan, lalu tempel di
                kotak pengecekan.
              </li>
              <li>
                <strong>Periksa pola risiko:</strong> Sistem mencocokkan kalimat dengan pola
                penipuan yang umum ditemukan, dibantu pemeriksaan AI tambahan.
              </li>
              <li>
                <strong>Lihat alasan dan langkah berikutnya:</strong> Setiap hasil disertai kalimat
                pemicu yang ditandai serta tautan ke kanal resmi yang relevan.
              </li>
            </ol>
          </section>

          <section id="tentang-privasi" className="bagian-info" aria-labelledby="judul-privasi">
            <h2 id="judul-privasi">Tentang privasi</h2>
            <p className="pengantar-info">
              Teks lowongan yang kamu tempel tidak disimpan di server JobShift dan hanya dipakai
              untuk satu kali pemeriksaan ini. Nomor telepon, nomor rekening, NIK, dan alamat email
              disamarkan terlebih dahulu sebelum diproses oleh lapisan AI.
            </p>
            <p className="catatan-batas">
              Hasil pemeriksaan adalah indikasi awal untuk membantu kewaspadaan, bukan verifikasi
              legalitas perusahaan ataupun keputusan hukum.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
