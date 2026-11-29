import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageShell } from '@/components/tools/ToolPageShell';
import { KlarifikasiGenerator } from '@/components/tools/KlarifikasiGenerator';

export const metadata: Metadata = {
  title: 'Generator Surat Klarifikasi Satir Seleb & Medsos | NgeGhibah',
  description:
    'Buat draf surat klarifikasi dan permintaan maaf publik bernada satir khas warganet Indonesia: gaya agensi resmi, video baju putih, hingga bahasa Jaksel.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools/generator-klarifikasi',
  },
  openGraph: {
    title: 'Generator Surat Klarifikasi Satir | NgeGhibah.com',
    description:
      'Simulator surat pernyataan permintaan maaf selebritas: gaya agensi kaku, baju putih introspeksi, hingga slang Jaksel.',
    url: 'https://ngeghibah.com/tools/generator-klarifikasi',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function GeneratorKlarifikasiPage() {
  const directAnswer =
    'Generator Surat Klarifikasi NgeGhibah mensimulasikan pola komunikasi krisis figur publik Indonesia dalam menghadapi kontroversi media sosial melalui tiga arketipe populer: siaran pers agensi legal formal berancaman hukum, video permintaan maaf berkemeja putih polos yang pasrah introspeksi, serta surat terbuka gaya bahasa gaul Jaksel yang sarat istilah kesehatan mental. Instrumen ini dirancang sebagai satir edukatif untuk meninjau efektivitas tanggung jawab publik para tokoh.';

  const thickSections = [
    {
      id: 'anatomi-komunikasi-krisis',
      title: 'Anatomi Komunikasi Krisis: Mengapa "Baju Putih Polos" Menjadi Standar Netizen',
      badge: 'Psikologi Komunikasi',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Dalam kajian komunikasi publik di Indonesia, terdapat fenomena semiotika visual yang sangat konsisten ketika seorang pemengaruh (<em>influencer</em>) atau selebritas merilis video permintaan maaf. Penggunaan kemeja putih polos tanpa riasan berlebih (<em>bare face</em>) dipilih secara psikologis untuk memancarkan kepolosan, kerendahan hati, dan pelepasan status kemewahan.
          </p>
          <p>
            Masyarakat digital kerap menilai ketulusan permohonan maaf bukan dari kata-kata yang diucapkan, melainkan dari mikro-ekspresi dan kesediaan untuk mengakui dampak kerugian yang ditimbulkan pada pihak lain tanpa melakukan <em>deflecting</em> (melemparkan kesalahan pada pihak ketiga).
          </p>
        </div>
      ),
    },
    {
      id: 'bahasa-agensi-vs-warganet',
      title: 'Bahasa Hukum Agensi vs Ekspektasi Netizen: Jurang Empati di Ruang Siber',
      badge: 'Relasi Publik',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Sering kali tim manajemen artis memilih menerbitkan siaran pers formal dengan menyisipkan pasal-pasal ancaman UU ITE kepada warganet yang berkomentar kritis. Namun dalam praktiknya, pendekatan defensif ini justru memicu efek bumerang (<em>Streisand Effect</em>), di mana netizen terdorong untuk membongkar lebih banyak jejak digital masa lalu.
          </p>
          <p>
            Klarifikasi yang efektif di era modern mengedepankan kronologi objektif: menjelaskan apa yang terjadi, mengapa hal tersebut keliru, dan tindakan korektif nyata apa yang diambil oleh sang tokoh publik. Untuk melihat contoh analisis kasus nyata, telusuri arsip berita di kanal <Link href="/kategori/seleb-lokal" className="text-neon-cyan underline hover:text-white">Selebriti Lokal</Link> dan glosarium istilah drama di <Link href="/kamus" className="text-neon-pink underline hover:text-white">Kamus Istilah Pop-Kultur</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'hak-jawab-faktual',
      title: 'Pemberian Hak Jawab Resmi Berdasarkan Pasal 5 UU Pers No. 40/1999',
      badge: 'Hukum Pers',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Di luar ranah parodi dan simulasi satir, jurnalisme pers profesional memiliki kewajiban mutlak melayani Hak Jawab dan Hak Koreksi. Berdasarkan Pasal 5 Ayat (2) dan (3) Undang-Undang Pers No. 40 Tahun 1999, pers wajib memuat hak jawab dari pihak yang merasa dirugikan oleh suatu pemberitaan.
          </p>
          <p>
            Redaksi NgeGhibah menyediakan mekanisme klarifikasi resmi yang diproses dalam 1x24 jam melalui tautan resmi <Link href="/hak-jawab" className="text-emerald-400 underline hover:text-white">Permohonan Hak Jawab & Klarifikasi Redaksi</Link> serta tunduk pada pengawasan <Link href="/kode-etik" className="text-neon-cyan underline hover:text-white">Kode Etik Jurnalistik</Link>.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Apakah surat yang dihasilkan tool ini bisa dipakai secara nyata?',
      answer:
        'Tool ini dibuat sebagai instrumen satir dan edukasi pop-kultur. Jika Anda atau pihak manajemen membutuhkan surat pernyataan resmi berkekuatan hukum, disarankan berkonsultasi langsung dengan konsultan hukum atau praktisi humas profesional.',
    },
    {
      question: 'Apa perbedaan mendasar antara klarifikasi dan hak jawab?',
      answer:
        'Klarifikasi adalah pernyataan sepihak yang disampaikan oleh individu/manajemen untuk meluruskan kabar burung di media sosial. Sedangkan Hak Jawab adalah hak hukum resmi yang dijamin UU Pers bagi seseorang untuk membantah atau mengoreksi fakta pemberitaan di media massa terdaftar.',
    },
    {
      question: 'Mengapa gaya bahasa Jaksel kerap digunakan dalam klarifikasi seleb?',
      answer:
        'Percampuran istilah bahasa Inggris seperti "toxic", "boundaries", "miscommunication", dan "draining" sering digunakan untuk mengaburkan substansi masalah dan membingkai peristiwa sebagai persoalan psikologis atau kesehatan mental semata.',
    },
    {
      question: 'Bagaimana cara mengajukan hak jawab yang benar kepada media?',
      answer:
        'Kirimkan surat resmi yang mencantumkan judul artikel yang dikoreksi, bagian kalimat yang dinilai keliru, lampiran bukti faktual yang sah, serta identitas resmi pemohon melalui formulir Hak Jawab media bersangkutan.',
    },
  ];

  return (
    <ToolPageShell
      title="Generator Surat Klarifikasi & Permintaan Maaf Satir"
      badge="SIMULATOR KOMUNIKASI KRISIS POP-KULTUR"
      directAnswer={directAnswer}
      breadcrumbLabel="Generator Klarifikasi"
      adSlotId="klarifikasi-top-infeed"
      thickContent={{
        title: 'Panduan Komunikasi Krisis, Semiotika Visual & Standar Hak Jawab',
        subtitle: 'Pelajari psikologi permintaan maaf publik, batas retorika defensif, dan instrumen hukum penyelesaian sengketa informasi.',
        sections: thickSections,
        faqs: faqs,
      }}
      toolSchema={{
        name: 'Generator Surat Klarifikasi Satir NgeGhibah',
        description:
          'Aplikasi simulator surat klarifikasi dan permintaan maaf publik selebritas bernada satir khas warganet Indonesia.',
        url: 'https://ngeghibah.com/tools/generator-klarifikasi',
        applicationCategory: 'EntertainmentApplication',
      }}
    >
      <KlarifikasiGenerator />
    </ToolPageShell>
  );
}
