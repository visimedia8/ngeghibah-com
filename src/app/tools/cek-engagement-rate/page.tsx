import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageShell } from '@/components/tools/ToolPageShell';
import { EngagementChecker } from '@/components/tools/EngagementChecker';

export const metadata: Metadata = {
  title: 'Cek Engagement Rate Instagram & TikTok + Indikator Bot | NgeGhibah',
  description:
    'Hitung rasio keterlibatan interaksi (Engagement Rate) akun Instagram & TikTok secara akurat. Deteksi indikasi bot followers dan anomali rasio likes gratis.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools/cek-engagement-rate',
  },
  openGraph: {
    title: 'Cek Engagement Rate & Deteksi Follower Bot | NgeGhibah.com',
    description:
      'Kalkulator gratis audit rasio interaksi Instagram & TikTok. Identifikasi akun sehat vs buzzer palsu dengan tolok ukur industri 2026.',
    url: 'https://ngeghibah.com/tools/cek-engagement-rate',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function EngagementRatePage() {
  const directAnswer =
    'Pemeriksa Rasio Keterlibatan (Engagement Rate / ER) NgeGhibah mengukur persentase interaksi riil akun Instagram dan TikTok berbasis perbandingan total keterlibatan (likes, komentar, shares/saves) terhadap basis pengikut aktif. Standar industri sehat Indonesia berada pada rentang 3,0%–6,0% untuk kreator mikro (10K–100K followers) dan 1,5%–3,0% untuk akun makro. Tool ini secara otomatis mendeteksi indikasi bot pengikut jika rasio like berbanding komentar melampaui 120:1 tanpa diskusi organik.';

  const thickSections = [
    {
      id: 'dua-mazhab-er',
      title: 'Memahami Dua Mazhab Perhitungan: ER by Followers vs ER by Reach',
      badge: 'Metrik Analitik',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Di kalangan praktisi pemasaran digital dan agensi PR, terdapat dua metode utama untuk mengukur seberapa efektif sebuah akun menggerakkan audiensnya:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>ER by Followers (Metode Standar Publik):</strong> Menghitung total interaksi dibagi jumlah pengikut publik. Metode ini adalah tolok ukur universal yang dapat diaudit oleh siapapun dari luar profil tanpa perlu membuka dasbor analitik privat kreator.
              <div className="mt-1 p-2.5 rounded-lg bg-obsidian-deep/80 font-mono text-[11px] text-neon-cyan">
                ER = [(Likes + Komentar + Saves) / Total Followers] × 100%
              </div>
            </li>
            <li>
              <strong>ER by Reach (Metode Dasbor Kreator):</strong> Menghitung total interaksi dibagi jumlah akun unik yang benar-benar melihat postingan tersebut (jangkauan / <em>reach</em>). Angka ini umumnya lebih tinggi (berkisar antara 8%–18%) karena hanya mengukur orang yang terekspos konten.
            </li>
          </ol>
          <p>
            Alat audit publik kami berfokus pada <strong>ER by Followers</strong> karena mencerminkan rasio loyalitas komunitas terhadap aset total pengikut yang diklaim. Untuk menaksir nilai komersial dari angka ER ini, gunakan <Link href="/tools/kalkulator-rate-card" className="text-neon-pink underline hover:text-white">Kalkulator Rate Card Kreator</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'benchmark-skala-akun',
      title: 'Tolok Ukur (Benchmark) Persentase ER Sehat Indonesia Berdasarkan Skala Akun',
      badge: 'Standar Industri 2026',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Hukum diminishing returns berlaku dalam media sosial: semakin besar jumlah pengikut, persentase engagement rate rata-rata secara alami akan menurun. Berikut adalah rentang kesehatan akun di Indonesia:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden">
              <thead className="bg-slate-900/80 text-neon-cyan font-mono">
                <tr>
                  <th className="p-3 border-b border-slate-800">Skala Kreator</th>
                  <th className="p-3 border-b border-slate-800">Jumlah Pengikut</th>
                  <th className="p-3 border-b border-slate-800">ER Sehat</th>
                  <th className="p-3 border-b border-slate-800">Ambang Bahaya (&lt;)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono text-slate-300">
                <tr>
                  <td className="p-3 font-bold text-white">Nano Influencer</td>
                  <td className="p-3">1.000 – 10.000</td>
                  <td className="p-3 text-emerald-400">5.0% – 9.0%</td>
                  <td className="p-3 text-rose-400">&lt; 3.0%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">Micro Influencer</td>
                  <td className="p-3">10.000 – 100.000</td>
                  <td className="p-3 text-emerald-400">3.0% – 6.0%</td>
                  <td className="p-3 text-rose-400">&lt; 1.8%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">Mid-Tier Creator</td>
                  <td className="p-3">100.000 – 500.000</td>
                  <td className="p-3 text-emerald-400">2.0% – 4.0%</td>
                  <td className="p-3 text-rose-400">&lt; 1.2%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">Macro Creator</td>
                  <td className="p-3">500.000 – 1.000.000</td>
                  <td className="p-3 text-emerald-400">1.5% – 3.0%</td>
                  <td className="p-3 text-rose-400">&lt; 0.9%</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-white">Mega Star / Seleb</td>
                  <td className="p-3">&gt; 1.000.000</td>
                  <td className="p-3 text-emerald-400">1.2% – 2.5%</td>
                  <td className="p-3 text-rose-400">&lt; 0.6%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Informasi profil para tokoh publik dengan riwayat keterlibatan warganet tertinggi dapat dipelajari di direktori <Link href="/seleb" className="text-neon-cyan underline hover:text-white">Dossier Selebritas</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'membongkar-modus-bot',
      title: 'Membongkar Modus Beli Pengikut, Sindikat Pods, dan Jaringan Buzzer',
      badge: 'Investigasi Jejak Digital',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Terdapat beberapa pola manipulasi data yang lazim ditemukan tim riset NgeGhibah pada akun yang dicurigai membeli interaksi buatan:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Rasio Likes Timpang Tanpa Komentar (Like-to-Comment Spike):</strong> Akun memiliki 10.000 likes namun hanya 8 komentar yang didominasi emoji acak. Layanan bot likes massal jauh lebih murah dibanding bot komentar kontekstual, sehingga pelaku kerap hanya memompa angka likes.
            </li>
            <li>
              <strong>Engagement Pods (Sindikat Saling Komentar):</strong> Kelompok kreator atau buzzer yang sepakat memberi komentar beruntun dalam 15 menit pertama penayangan. Ciri khasnya: bahasa komentar sangat kaku dan diulang oleh akun yang sama di setiap postingan.
            </li>
            <li>
              <strong>Lonjakan Pengikut Asimetris (Follower Cliff):</strong> Jumlah pengikut melonjak puluhan ribu dalam semalam tanpa adanya konten viral atau liputan media massa yang menyertainya.
            </li>
          </ul>
          <p>
            Mekanisme verifikasi jejak digital dan etika komunikasi tertuang dalam <Link href="/pedoman-pemeriksaan-fakta" className="text-neon-pink underline hover:text-white">Pedoman Pemeriksaan Fakta</Link> dan istilah gaul medsos di <Link href="/kamus" className="text-neon-cyan underline hover:text-white">Kamus Istilah Pop-Kultur</Link>.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Berapa Engagement Rate yang dianggap bagus di Instagram?',
      answer:
        'Secara umum, tingkat keterlibatan antara 2,5% hingga 4,5% dianggap sangat sehat di Instagram. Untuk akun mikro di bawah 50.000 followers, angka di atas 5,0% menandakan loyalitas komunitas yang kuat.',
    },
    {
      question: 'Apakah TikTok memiliki standar Engagement Rate yang berbeda dengan Instagram?',
      answer:
        'Ya. Berkat algoritma video vertikal dan fitur duet/stitch, rata-rata Engagement Rate TikTok umumnya 15%–30% lebih tinggi dibanding Instagram, terutama jika menghitung volume shares (repost) dan komentar reaksi.',
    },
    {
      question: 'Mengapa Engagement Rate akun saya tiba-tiba anjlok drastis?',
      answer:
        'Penurunan ER dapat disebabkan oleh beberapa faktor: perubahan frekuensi posting, pembatasan distribusi konten akibat pelanggaran panduan komunitas (shadowban halus), kejenuhan audiens terhadap konten promosi berlebihan, atau akumulasi akun non-aktif yang dibersihkan oleh sistem platform.',
    },
    {
      question: 'Bagaimana cara menaikkan Engagement Rate secara organik tanpa beli followers?',
      answer:
        'Fokus pada pembuatan konten yang memicu audiens untuk menekan tombol "Save" (konten tutorial/rekomendasi) dan "Share" (konten relatable atau humor). Ajukan pertanyaan terbuka di 3 detik pertama video untuk merangsang diskusi di kolom komentar.',
    },
  ];

  return (
    <ToolPageShell
      title="Cek Engagement Rate & Deteksi Indikator Follower Bot"
      badge="AUDIT KUALITAS AUDIENS MEDIA SOSIAL"
      directAnswer={directAnswer}
      breadcrumbLabel="Cek Engagement Rate"
      adSlotId="er-top-infeed"
      thickContent={{
        title: 'Panduan Lengkap Audit Metrik Keterlibatan & Deteksi Akun Palsu',
        subtitle: 'Kupas tuntas metodologi rasio keterlibatan, benchmark skala akun, dan analisis anomali interaksi di media sosial.',
        sections: thickSections,
        faqs: faqs,
      }}
      toolSchema={{
        name: 'Pemeriksa Engagement Rate & Bot Follower NgeGhibah',
        description:
          'Kalkulator online penghitung engagement rate Instagram & TikTok serta deteksi anomali like-to-comment ratio untuk audit influencer marketing.',
        url: 'https://ngeghibah.com/tools/cek-engagement-rate',
        applicationCategory: 'AnalyticsApplication',
      }}
    >
      <EngagementChecker />
    </ToolPageShell>
  );
}
