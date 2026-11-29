import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageShell } from '@/components/tools/ToolPageShell';
import { HoaxDecoder } from '@/components/tools/HoaxDecoder';

export const metadata: Metadata = {
  title: 'Anti-Clickbait & Hoax Decoder (Ghibah Meter) | NgeGhibah',
  description:
    'Ekstraksi fakta dan skor Ghibah Meter dari berita sensasional, rumor selebritas, atau pesan berantai WhatsApp secara objektif.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools/hoax-decoder',
  },
  openGraph: {
    title: 'Anti-Clickbait & Hoax Decoder | NgeGhibah.com',
    description:
      'Bedah teks berita viral dan broadcast WhatsApp: pisahkan fakta material dari rumor liar dengan skor Ghibah Meter.',
    url: 'https://ngeghibah.com/tools/hoax-decoder',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function HoaxDecoderPage() {
  const directAnswer =
    'Anti-Clickbait & Hoax Decoder NgeGhibah membedah teks berita viral, tangkapan layar caption, dan pesan berantai WhatsApp untuk memisahkan fakta material dari eksploitasi emosional warganet. Sistem memetakan narasi ke dalam 4 skala verifikasi Ghibah Meter: Fakta Terverifikasi (90%–100%), Jejak Digital Otentik (70%–89%), Menunggu Tanggapan Resmi (40%–69%), dan Rumor Belum Terbukti (0%–39%).';

  const thickSections = [
    {
      id: 'skala-ghibah-meter',
      title: 'Skala 4 Tingkat Ghibah Meter: Dari Dokumen Primer hingga Rumor Anonim',
      badge: 'Transparansi Jurnalistik',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Berbeda dari media hiburan konvensional yang kerap mencampuradukkan spekulasi warganet dengan laporan terverifikasi, redaksi NgeGhibah menerapkan sistem klasifikasi empat tingkat transparansi:
          </p>
          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-obsidian-deep/80 border border-emerald-500/30">
              <span className="text-emerald-400 font-bold">[TINGKAT A1 (90%–100%) — FAKTA TERVERIFIKASI]:</span>
              <p className="font-sans text-slate-300 mt-1">
                Didukung oleh dokumen negara, berkas pengadilan, rilis agensi resmi, atau pengakuan langsung narasumber primer secara sadar di ruang publik.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-obsidian-deep/80 border border-neon-cyan/30">
              <span className="text-neon-cyan font-bold">[TINGKAT A2 (70%–89%) — JEJAK DIGITAL OTENTIK]:</span>
              <p className="font-sans text-slate-300 mt-1">
                Tangkapan layar postingan akun terverifikasi (centang biru) sebelum dihapus, arsip siaran langsung (live streaming), atau metadata rekaman yang lolos uji forensik.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-obsidian-deep/80 border border-amber-500/30">
              <span className="text-amber-400 font-bold">[TINGKAT B1 (40%–69%) — MENUNGGU TANGGAPAN RESMI]:</span>
              <p className="font-sans text-slate-300 mt-1">
                Informasi memiliki preseden logis namun masih dalam tahap verifikasi atau pihak terkait belum memberikan keterangan hak jawab.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-obsidian-deep/80 border border-rose-500/30">
              <span className="text-rose-400 font-bold">[TINGKAT C1 (0%–39%) — RUMOR BELUM TERBUKTI]:</span>
              <p className="font-sans text-slate-300 mt-1">
                Klaim dari akun anonim (alter account) tanpa bukti rekaman, dibuat semata-mata untuk memancing keterlibatan algoritma media sosial.
              </p>
            </div>
          </div>
          <p>
            Seluruh panduan penegakan standar investigasi termaktub dalam <Link href="/pedoman-pemeriksaan-fakta" className="text-neon-cyan underline hover:text-white">Pedoman Pemeriksaan Fakta</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'anatomi-clickbait',
      title: 'Anatomi Clickbait: Membongkar Teknik Tirai Informasi (Curtain Headline)',
      badge: 'Analisis Media',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Media klik murahan sering kali menggunakan teknik <em>Curtain Headline</em> (judul tirai) yang sengaja menyembunyikan subjek utama demi memancing klik pembaca:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Penyembunyian Subjek Pokok:</strong> &quot;Innalillahi, Artis Berbakat Ini Tinggalkan Kita Semua&quot; (padahal yang dimaksud adalah hewan peliharaan artis atau artis luar negeri yang tidak relevan).
            </li>
            <li>
              <strong>Eksploitasi Emosi Berlebihan:</strong> Menggunakan kata &quot;Geger&quot;, &quot;Tak Disangka&quot;, &quot;Bikin Melongo&quot; untuk peristiwa sepele yang sudah selesai bertahun-tahun lalu.
            </li>
            <li>
              <strong>Paginasi Jebakan:</strong> Memecah artikel 200 kata menjadi 8 halaman terpisah untuk melipatgandakan impresi iklan display secara artifisial.
            </li>
          </ul>
          <p>
            NgeGhibah berkomitmen pada jurnalisme satu halaman penuh tanpa paginasi jebakan, menghargai waktu dan kuota internet pembaca.
          </p>
        </div>
      ),
    },
    {
      id: 'hukum-uu-ite',
      title: 'Tanggung Jawab Hukum Menyebarkan Disinformasi Menurut UU ITE',
      badge: 'Regulasi Digital',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Menyebarluaskan tuduhan yang belum terbukti di media sosial dapat menimbulkan konsekuensi hukum pidana:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Pasal 27A UU ITE (Pencemaran Nama Baik):</strong> Melarang setiap orang dengan sengaja menyerang kehormatan atau nama baik orang lain dengan menuduhkan suatu hal melalui sistem elektronik.
            </li>
            <li>
              <strong>Pasal 28 Ayat (3) UU ITE (Penyebaran Berita Bohong yang Meresahkan):</strong> Mengatur sanksi bagi penyebar kabar bohong yang menimbulkan kerusuhan di masyarakat.
            </li>
          </ul>
          <p>
            Jika nama atau integritas Anda dirugikan oleh pemberitaan keliru, Anda dapat segera menuntut koreksi melalui saluran <Link href="/hak-jawab" className="text-emerald-400 underline hover:text-white">Permohonan Hak Jawab</Link> sesuai mandat UU Pers No. 40 Tahun 1999.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Bagaimana cara kerja Hoax Decoder dalam menilai sebuah teks berita?',
      answer:
        'Sistem memindai kata-kata indikator sensasionalisme (clickbait markers), mendeteksi apakah terdapat rujukan dokumen resmi atau perwakilan hukum, dan mengevaluasi rantai kausalitas narasi untuk menghasilkan skor Ghibah Meter.',
    },
    {
      question: 'Apakah hasil analisis tool ini dapat dijadikan rujukan hukum?',
      answer:
        'Tidak. Tool ini dirancang untuk tujuan edukasi literasi media dan pemeriksaan awal (preliminary screening). Penentuan keabsahan hukum suatu peristiwa adalah wewenang mutlak aparat penegak hukum dan pengadilan.',
    },
    {
      question: 'Apa yang harus saya lakukan jika menemukan rumor yang sangat viral?',
      answer:
        'Terapkan prinsip "Saring Sebelum Sharing": tahan diri dari meneruskan pesan, periksa apakah media siber terakreditasi dewan pers sudah memberitakannya, dan telusuri apakah pihak terkait sudah memberikan klarifikasi resmi.',
    },
    {
      question: 'Mengapa banyak akun anonim gemar menyebarkan rumor tidak terbukti?',
      answer:
        'Sebagian besar akun anonim mengejar lonjakan impresi algoritma (engagement farming) demi menaikkan harga jual akun atau mendapatkan komisi tautan afiliasi (affiliate marketing) dari trafik yang datang.',
    },
  ];

  return (
    <ToolPageShell
      title="Anti-Clickbait & Hoax Decoder (Ghibah Meter)"
      badge="VERIFIKASI FAKTA & LITERASI DIGITAL"
      directAnswer={directAnswer}
      breadcrumbLabel="Hoax Decoder"
      adSlotId="hoax-top-infeed"
      thickContent={{
        title: 'Panduan Literasi Media: Membedah Hoaks, Clickbait & Manipulasi Opini',
        subtitle: 'Ketahui standar verifikasi jurnalisme, ciri khas manipulasi headline, dan perlindungan hukum ruang digital.',
        sections: thickSections,
        faqs: faqs,
      }}
      toolSchema={{
        name: 'Anti-Clickbait & Hoax Decoder NgeGhibah',
        description:
          'Aplikasi analisis berita dan pesan berantai untuk membedah fakta, clickbait, dan skor Ghibah Meter.',
        url: 'https://ngeghibah.com/tools/hoax-decoder',
        applicationCategory: 'UtilitiesApplication',
      }}
    >
      <HoaxDecoder />
    </ToolPageShell>
  );
}
