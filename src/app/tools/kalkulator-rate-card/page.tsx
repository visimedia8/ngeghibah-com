import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageShell } from '@/components/tools/ToolPageShell';
import { RateCardCalculator } from '@/components/tools/RateCardCalculator';

export const metadata: Metadata = {
  title: 'Kalkulator Rate Card TikTok, Instagram & YouTube 2026 | NgeGhibah',
  description:
    'Hitung estimasi tarif endorse dan rate card kreator konten Indonesia berdasarkan followers, median views, dan benchmark CPM 2026. Gratis & akurat.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools/kalkulator-rate-card',
  },
  openGraph: {
    title: 'Kalkulator Rate Card & Penghasilan Kreator 2026 | NgeGhibah.com',
    description:
      'Kalkulator gratis penghitung tarif endorse per post dan proyeksi revenue bulanan kreator TikTok, Instagram, dan YouTube di Indonesia.',
    url: 'https://ngeghibah.com/tools/kalkulator-rate-card',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function RateCardPage() {
  const directAnswer =
    'Kalkulator Rate Card NgeGhibah menghitung estimasi tarif endorsement per konten di Indonesia berbasis median penayangan (views) dan tolok ukur Cost Per Mile (CPM) industri tahun 2026, berkisar antara Rp35.000 untuk TikTok, Rp45.000 untuk Instagram Reels, dan Rp65.000 untuk YouTube. Tarif disesuaikan dengan pengali niche—seperti 1,4x untuk kecantikan dan 1,65x untuk teknologi—serta bobot dasar pengikut guna mencegah underpricing pada kreator mikro dengan retensi keterlibatan tinggi.';

  const thickSections = [
    {
      id: 'formula-rate-card',
      title: 'Anatomi Formula Rate Card: Mengapa Views Mengalahkan Jumlah Pengikut',
      badge: 'Metodologi',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Dalam era algoritma distribusi berbasis minat (seperti <em>For You Page</em> TikTok dan <em>Explore/Reels</em> Instagram), jumlah pengikut (<em>followers</em>) tidak lagi menjadi penjamin mutlak seberapa luas pesan iklan tersampaikan. Seorang kreator dengan 1.000.000 pengikut dapat mengalami penurunan distribusi sehingga rerata penayangannya hanya 15.000 views, sementara mikro-kreator dengan 30.000 pengikut dapat secara konsisten menghasilkan 100.000 penayangan berkat kedekatan komunitas.
          </p>
          <p>
            Oleh sebab itu, standar periklanan digital modern 2026 mengadopsi pendekatan <strong>Weighted Performance Base</strong>:
          </p>
          <div className="p-4 rounded-xl bg-obsidian-deep/80 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
            <div className="text-neon-pink font-bold">RUMUS DASAR TARIF KONTEN:</div>
            <div>Tarif = [(Median Views / 1.000) × CPM Industri × Niche Multiplier] + (Follower Floor × 0.4)</div>
          </div>
          <p>
            Pendekatan ini menjamin bahwa kreator dibayar sesuai dengan impresi nyata yang diterima oleh jenama sponsor, sembari tetap menghargai aset reputasi (<em>brand equity</em>) yang terakumulasi dalam basis pengikut loyal. Untuk memvalidasi apakah pengikut Anda aktif, disarankan memadukan evaluasi ini dengan instrumen <Link href="/tools/cek-engagement-rate" className="text-neon-cyan underline hover:text-white">Pemeriksa Rasio Keterlibatan (Engagement Rate)</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'dinamika-niche',
      title: 'Dinamika Multiplier Niche: Skincare vs Gadget vs Hiburan Umum',
      badge: 'Tolok Ukur Pasar',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Setiap kategori industri memiliki <em>Customer Lifetime Value (LTV)</em> dan margin profit kotor yang berbeda. Hal ini secara langsung mempengaruhi anggaran pemasaran yang bersedia dialokasikan jenama:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Kategori Teknologi, Gadget & Finansial (1,65x):</strong> Memiliki nilai konversi penjualan tinggi per unit transaksi (misal: smartphone Rp10 juta atau akun perbankan digital), sehingga jenama bersedia membayar premi rate card tertinggi.
            </li>
            <li>
              <strong>Kategori Kecantikan, Skincare & Fashion (1,40x):</strong> Menuntut demonstrasi visual tinggi (tekstur, swatch, ulasan pemakaian 7 hari). Permintaan tinggi dari ratusan jenama lokal dan multinasional menjadikan persaingan tarif sangat kompetitif.
            </li>
            <li>
              <strong>Kategori Kuliner & Gaya Hidup (1,25x):</strong> Mengandalkan daya tarik visual (food review) dengan cakupan jangkauan lokal atau regional.
            </li>
            <li>
              <strong>Kategori Hiburan & Komedi (1,00x):</strong> Menghasilkan volume views raksasa namun dengan tingkat konversi belanja produk yang lebih umum.
            </li>
          </ul>
          <p>
            Riset mendalam mengenai fenomena monetisasi kreator dapat dibaca pada laporan investigasi <Link href="/kategori/creator-tiktok" className="text-neon-pink underline hover:text-white">Kanal Creator & TikTok</Link> dan glosarium istilah endorsement di <Link href="/kamus" className="text-neon-cyan underline hover:text-white">Kamus Istilah Pop-Kultur</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'negosiasi-dan-hukum',
      title: 'Pedoman Negosiasi Agensi, Hak Iklan (Whitelisting), dan Pajak PPh 21',
      badge: 'Legal & Pajak',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Saat mengajukan <em>media kit</em> kepada agensi periklanan, kreator wajib memperjelas lingkup kerja (<em>Scope of Work</em>) agar tidak dirugikan:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Hak Penggunaan Iklan (Usage Rights / Spark Ads / Whitelisting):</strong> Jika jenama ingin memasang iklan berbayar menggunakan video dan wajah Anda di Ads Manager selama 30–90 hari, kenakan biaya tambahan 30%–50% di atas tarif dasar postingan organik.
            </li>
            <li>
              <strong>Masa Retensi Konten (Content Expiry):</strong> Tetapkan klausul bahwa video organik wajib tayang minimal 30 hari. Jika jenama meminta video permanen di profil Anda selamanya, pastikan ada kompensasi sepadan.
            </li>
            <li>
              <strong>Kewajiban Perpajakan (PPh 21 / PPh Final):</strong> Penghasilan dari endorsement wajib dipotong pajak PPh Pasal 21 oleh pihak agensi pembayar, atau dilaporkan melalui SPT Tahunan Pribadi.
            </li>
          </ol>
          <p>
            Transparansi mengenai etika endorsement dan pencegahan manipulasi review diatur secara etis dalam <Link href="/pedoman-media-siber" className="text-neon-cyan underline hover:text-white">Pedoman Media Siber</Link>.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Apakah hasil kalkulator rate card ini mengikat agensi?',
      answer:
        'Tidak. Kalkulator ini menyediakan estimasi tolok ukur (benchmark) objektif berbasis rata-rata pasar periklanan Indonesia tahun 2026. Nilai akhir tetap bergantung pada kesepakatan kontrak antara kreator, agensi manajemen, dan pihak klien.',
    },
    {
      question: 'Mengapa tarif TikTok lebih rendah per view dibanding YouTube?',
      answer:
        'Sifat konsumsi TikTok berbasis video vertikal pendek (snackable content) dengan retensi perhatian singkat, sementara YouTube melibatkan durasi tontonan lebih panjang (long-form video) yang menghasilkan memori jenama dan intensitas edukasi produk lebih kuat.',
    },
    {
      question: 'Berapa persen komisi yang biasanya diambil oleh agensi manajemen kreator (MCN)?',
      answer:
        'Di Indonesia, rata-rata potongan agensi atau manajemen manajemen talent berkisar antara 15% hingga 30% dari total nilai kontrak endorsement, tergantung fasilitas studio, tim kreatif, dan negosiasi yang disediakan agensi.',
    },
    {
      question: 'Apakah saya harus menaikkan rate card jika followers naik drastis?',
      answer:
        'Kenaikan rate card idealnya ditinjau setiap 3 sampai 6 bulan sekali. Jangan menaikkan tarif hanya karena pengikut naik jika rerata views Anda masih stagnan.',
    },
    {
      question: 'Apa perbedaan antara konten bersponsor organik dan iklan whitelisting?',
      answer:
        'Konten bersponsor organik hanya tayang di feed/profil kreator dan menjangkau pengikut organik. Iklan whitelisting memberikan hak kepada jenama untuk mengalokasikan anggaran iklan berbayar (Meta/TikTok Ads) menggunakan identitas akun kreator untuk menargetkan audiens luar.',
    },
  ];

  return (
    <ToolPageShell
      title="Kalkulator Rate Card & Estimasi Penghasilan Kreator Konten"
      badge="UTILITAS EKONOMI KREATOR INDONESIA"
      directAnswer={directAnswer}
      breadcrumbLabel="Kalkulator Rate Card"
      adSlotId="ratecard-top-infeed"
      thickContent={{
        title: 'Panduan Lengkap Valuasi & Negosiasi Rate Card Kreator Indonesia',
        subtitle: 'Bedah tuntas standar penghitungan tarif, rasio CPM industri, hak cipta whitelisting, dan strategi penetapan harga cerdas.',
        sections: thickSections,
        faqs: faqs,
      }}
      toolSchema={{
        name: 'Kalkulator Rate Card Kreator Konten NgeGhibah',
        description:
          'Kalkulator online penghitung tarif endorse dan estimasi pendapatan bulanan kreator media sosial TikTok, Instagram, dan YouTube di Indonesia.',
        url: 'https://ngeghibah.com/tools/kalkulator-rate-card',
        applicationCategory: 'BusinessApplication',
      }}
    >
      <RateCardCalculator />
    </ToolPageShell>
  );
}
