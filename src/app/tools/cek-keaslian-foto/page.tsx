import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageShell } from '@/components/tools/ToolPageShell';
import { ImageForensicTool } from '@/components/tools/ImageForensicTool';

export const metadata: Metadata = {
  title: 'Cek Keaslian Foto & Screenshot Chat (ELA Forensik) | NgeGhibah',
  description:
    'Analisis keaslian foto dan tangkapan layar chat WhatsApp/DM menggunakan Error Level Analysis (ELA) langsung di browser. 100% aman dan privat.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools/cek-keaslian-foto',
  },
  openGraph: {
    title: 'Cek Keaslian Foto & Screenshot ELA Forensik | NgeGhibah.com',
    description:
      'Uji keaslian foto dan tangkapan layar chat yang viral. Deteksi editan Photoshop dan manipulasi kompresi gambar 100% di browser tanpa upload.',
    url: 'https://ngeghibah.com/tools/cek-keaslian-foto',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function ImageForensicPage() {
  const directAnswer =
    'Instrumen Forensik Error Level Analysis (ELA) NgeGhibah menganalisis keaslian gambar dan tangkapan layar percakapan digital dengan membandingkan tingkat degradasi kompresi JPEG 90% secara langsung di peramban pengguna. Bagian gambar yang dimanipulasi—seperti tambalan teks chat palsu atau pergantian wajah—akan menghasilkan tingkat kesalahan kompresi asimetris yang berpendar lebih terang pada peta heatmap. Pemrosesan dilakukan 100% di memori lokal tanpa unggah data ke server demi menjamin privasi absolut.';

  const thickSections = [
    {
      id: 'prinsip-ela',
      title: 'Prinsip Kerja Error Level Analysis (ELA) dalam Forensik Media Digital',
      badge: 'Sains Forensik',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Format citra JPEG adalah format kompresi <em>lossy</em> (berkurang kualitasnya setiap kali disimpan ulang). Ketika sebuah foto asli pertama kali diambil oleh kamera ponsel, seluruh kisi piksel berukuran 8×8 mengalami proses kuantisasi frekuensi diskrit yang seragam di seluruh permukaan gambar.
          </p>
          <p>
            Ketika seseorang menyunting gambar tersebut menggunakan aplikasi seperti Photoshop, Canva, atau PicsArt—misalnya menempelkan balon percakapan baru atau menghapus objek—bagian yang baru ditempelkan belum melewati siklus degradasi kompresi yang sama dengan latar belakang aslinya.
          </p>
          <div className="p-4 rounded-xl bg-obsidian-deep/80 border border-slate-800 font-mono text-xs text-slate-300 space-y-1">
            <div className="text-neon-amber font-bold">METODOLOGI PERHITUNGAN ELA:</div>
            <div>Perbedaan Piksel = |Piksel Asli(R,G,B) - Piksel Kompres Ulang 90%(R,G,B)| × Faktor Penguat</div>
          </div>
          <p>
            Dengan mengompresi ulang citra pada ambang batas kualitas 90% dan memperbesar selisih perbedaan warnanya secara matematis (faktor penguat 10x hingga 40x), area yang mengalami manipulasi lokal akan memancarkan energi pendaran yang lebih tinggi (<em>high error potential</em>). Prinsip verifikasi ini menjadi salah satu pilar analisis data pada <Link href="/pedoman-pemeriksaan-fakta" className="text-neon-cyan underline hover:text-white">Pedoman Pemeriksaan Fakta NgeGhibah</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'anatomi-chat-palsu',
      title: 'Anatomi Tangkapan Layar Chat Palsu (Fake WhatsApp & DM Generator)',
      badge: 'Deteksi Rekayasa',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Dalam berbagai kasus kontroversi selebritas di Indonesia, banyak rumor bersumber dari tangkapan layar (<em>screenshot</em>) percakapan WhatsApp atau Direct Message Instagram yang dibuat menggunakan situs web generator palsu. Berikut ciri-ciri fisik yang dapat dikenali:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Ketidaksinkronan Tipografi (Font Misalignment):</strong> Aplikasi generator kerap menggunakan font sistem bawaan browser (seperti Arial atau Roboto versi web) yang memiliki ketebalan dan jarak antar-huruf (<em>kerning</em>) berbeda dibanding font antarmuka resmi WhatsApp (San Francisco di iOS atau Roboto Condensed di Android).
            </li>
            <li>
              <strong>Pendaran Teks Berlebih pada ELA:</strong> Teks yang diketik ulang atau ditambal pada gambar beresolusi rendah akan memancarkan garis batas yang sangat kontras dan terang benderang pada peta ELA.
            </li>
            <li>
              <strong>Metadata Bilah Status (Status Bar Anomalies):</strong> Perhatikan ikon baterai, sinyal seluler, dan jam. Seringkali jam pada bilah status ponsel tidak sinkron dengan tanda waktu (<em>timestamp</em>) pesan terakhir di kolom obrolan.
            </li>
          </ul>
          <p>
            Untuk membedah apakah isi narasi percakapan tersebut masuk akal secara kronologis, Anda dapat menggunakan instrumen <Link href="/tools/hoax-decoder" className="text-rose-400 underline hover:text-white">Anti-Clickbait & Hoax Decoder</Link> atau meninjau istilah slang di <Link href="/kamus" className="text-neon-pink underline hover:text-white">Kamus Istilah Pop-Kultur</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'batasan-dan-rantai-bukti',
      title: 'Batasan Forensik Kompresi Media Sosial & Integritas Rantai Bukti',
      badge: 'E-E-A-T & Hukum',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Penting untuk dicatat bahwa Error Level Analysis bukanlah alat pembuktian mutlak di pengadilan, melainkan instrumen indikatif tahap awal. Media sosial seperti X (Twitter), Instagram, dan WhatsApp secara otomatis mengompresi dan menghapus metadata asli (<em>EXIF stripping</em>) saat pengguna mengunggah gambar.
          </p>
          <p>
            Proses kompresi berulang (<em>generation loss</em>) akibat gambar yang di-screenshot berkali-kali oleh warganet dapat mengaburkan batas artefak kompresi. Oleh karena itu, redaksi NgeGhibah selalu mensyaratkan konfirmasi dari narasumber primer, dokumen berkekuatan hukum, atau rekaman siaran langsung sebelum menyatakan suatu bukti otentik secara jurnalistik sesuai <Link href="/pedoman-media-siber" className="text-neon-cyan underline hover:text-white">Pedoman Pemberitaan Media Siber</Link>.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Apakah hasil analisis ELA membuktikan 100% gambar adalah editan?',
      answer:
        'Tidak 100%. ELA adalah metode pendeteksi anomali kompresi. Bagian yang berpendar terang bisa berarti gambar tersebut diedit, atau bagian tersebut memiliki kontras detail alami yang sangat tinggi (seperti tulisan tipis atau pola kotak-kotak). ELA harus dipadukan dengan analisis visual konteks dan metadata.',
    },
    {
      question: 'Mengapa metadata kamera (Exif) pada gambar saya tidak ditemukan?',
      answer:
        'Hampir seluruh platform media sosial (Instagram, TikTok, X, WhatsApp, Facebook) menghapus metadata Exif secara otomatis demi melindungi privasi lokasi pengguna. Jika Anda mengunduh foto dari Twitter, Exif kamera asli umumnya sudah hilang.',
    },
    {
      question: 'Apakah tool ini aman digunakan untuk dokumen atau tangkapan layar sensitif?',
      answer:
        'Sangat aman. Seluruh algoritma ELA dan pemindaian metadata berjalan 100% di sisi klien (browser lokal perangkat Anda) melalui HTML5 Canvas. Berkas gambar Anda tidak pernah dikirim, disimpan, atau diproses di peladen (server) kami.',
    },
    {
      question: 'Bagaimana cara mendeteksi gambar hasil kecerdasan buatan (AI Generated)?',
      answer:
        'Gambar AI murni (Midjourney / Flux) biasanya memiliki pola ELA yang sangat halus dan merata di seluruh kanvas tanpa jejak grain kamera fisik. Perhatikan detail anatomi seperti jumlah jari tangan, teks latar yang tidak terbaca logis, serta simetri pupil mata.',
    },
    {
      question: 'Berapa faktor penguat (amplification) yang ideal untuk analisis?',
      answer:
        'Faktor penguat 20x adalah standar terbaik untuk mendeteksi sebagian besar rekayasa visual. Untuk gambar beresolusi sangat tinggi, Anda dapat menaikkan ke 30x–40x, sedangkan untuk gambar berkualitas rendah gunakan 10x–15x agar tidak terlalu bising (noisy).',
    },
  ];

  return (
    <ToolPageShell
      title="Cek Keaslian Foto & Forensik Tangkapan Layar (ELA)"
      badge="INSTRUMEN FORENSIK DIGITAL PRIVAT"
      directAnswer={directAnswer}
      breadcrumbLabel="Cek Keaslian Foto"
      adSlotId="ela-top-infeed"
      thickContent={{
        title: 'Panduan Lengkap Analisis Forensik Gambar & Rekayasa Tangkapan Layar',
        subtitle: 'Pelajari mekanisme kompresi JPEG, identifikasi manipulasi chat palsu, dan batasan ilmiah deteksi gambar digital.',
        sections: thickSections,
        faqs: faqs,
      }}
      toolSchema={{
        name: 'Pemeriksa Keaslian Foto & Screenshot ELA NgeGhibah',
        description:
          'Aplikasi forensik digital berbasis browser untuk mendeteksi manipulasi gambar dan tangkapan layar chat menggunakan Error Level Analysis (ELA).',
        url: 'https://ngeghibah.com/tools/cek-keaslian-foto',
        applicationCategory: 'MultimediaApplication',
      }}
    >
      <ImageForensicTool />
    </ToolPageShell>
  );
}
