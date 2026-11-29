import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolPageShell } from '@/components/tools/ToolPageShell';
import { CircleMapper } from '@/components/tools/CircleMapper';

export const metadata: Metadata = {
  title: 'Peta Circle & Silsilah Relasi Selebritas Indonesia | NgeGhibah',
  description:
    'Eksplorasi diagram hubungan circle seleb, agensi manajemen, pasangan, dan kronologi drama artis Indonesia secara interaktif.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools/peta-circle-seleb',
  },
  openGraph: {
    title: 'Peta Circle & Jejaring Relasi Selebritas | NgeGhibah.com',
    description:
      'Petakan jejaring pertemanan, manajemen agensi, pasangan, dan keterkaitan drama figur publik Indonesia dalam satu kanvas interaktif.',
    url: 'https://ngeghibah.com/tools/peta-circle-seleb',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function CircleMapperPage() {
  const directAnswer =
    'Peta Circle Selebritas NgeGhibah memetakan hubungan relasional, jejaring agensi manajemen, lingkaran pertemanan, dan keterkaitan kronologi drama lintas 50+ tokoh publik populer di Indonesia. Melalui visualisasi simpul interaktif, warganet dan periset budaya dapat menelusuri bagaimana polarisasi opini publik terbentuk berdasarkan aliansi circle industri hiburan, ikatan keluarga seni, dan sejarah kolaborasi profesional.';

  const thickSections = [
    {
      id: 'teori-jejaring',
      title: 'Teori Analisis Jaringan Sosial (Social Network Analysis) di Industri Hiburan',
      badge: 'Sosiologi Media',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Industri budaya populer Indonesia beroperasi melalui simpul-simpul jejaring yang sangat terkonsentrasi. Berbeda dari media massa tradisional yang memandang figur publik secara terisolasi, metode <em>Social Network Analysis (SNA)</em> memandang seorang artis sebagai simpul (<em>node</em>) dalam matriks relasi sosial yang kompleks.
          </p>
          <p>
            Ketika terjadi sebuah perselisihan atau rumor publik, arus simpati dan boikot di media sosial (seperti X dan TikTok) hampir selalu bergerak mengikuti garis pertemanan (<em>circle</em>) dan kesamaan manajemen agensi. Mengidentifikasi simpul sentral membantu warganet memahami mengapa narasi tertentu dapat teramplifikasi masif dalam hitungan jam.
          </p>
          <p>
            Basis data dossier lengkap mengenai biodata, karya, dan riwayat kontroversi tokoh dapat diakses di portal <Link href="/seleb" className="text-emerald-400 underline hover:text-white">Dossier Selebritas NgeGhibah</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'dinamika-circle-lokal',
      title: 'Dinamika Circle Selebritas: Dari Ikatan Emosional hingga Konglomerasi Konten',
      badge: 'Ekosistem Pop-Kultur',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Dalam lanskap hiburan tanah air, istilah &quot;circle&quot; kerap merujuk pada tiga bentuk hubungan utama:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Dinasti Keluarga Seni:</strong> Generasi penerus musisi legendaris atau aktor senior yang membentuk lingkaran pertemanan organik sejak masa kanak-kanak.
            </li>
            <li>
              <strong>Konglomerasi Rumah Produksi & Agensi (MCN):</strong> Lingkaran kreator yang bernaung di bawah payung agensi digital yang sama, di mana kolaborasi video antar-anggota dirancang untuk saling menukar pengikut (<em>cross-pollination</em>).
            </li>
            <li>
              <strong>Lingkaran Komunitas Hobi Eksklusif:</strong> Klub otomotif, komunitas padel, olahraga berkuda, atau kelompok arisan sosialita yang sering kali menjadi latar belakang interaksi sebelum muncul ke publik.
            </li>
          </ul>
          <p>
            Untuk memahami istilah-istilah pertemanan dan drama warganet, silakan merujuk pada <Link href="/kamus" className="text-neon-pink underline hover:text-white">Kamus Istilah Pop-Kultur</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'etika-penghakiman-kolektif',
      title: 'Etika Publik: Menghindari Jebakan Menghakimi Berdasarkan Asosiasi (Guilt by Association)',
      badge: 'E-E-A-T & Pers',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Salah satu bias kognitif paling berbahaya di media sosial adalah <em>Guilt by Association</em>—yaitu menghakimi atau memboikot seorang figur publik semata-mata karena ia berteman, berfoto bersama, atau bernaung di agensi yang sama dengan pihak yang sedang tersandung masalah hukum.
          </p>
          <p>
            Redaksi NgeGhibah memegang teguh prinsip asas praduga tak bersalah dan pemisahan pertanggungjawaban individu sebagaimana diatur dalam <Link href="/pedoman-media-siber" className="text-neon-cyan underline hover:text-white">Pedoman Pemberitaan Media Siber</Link>. Pemetaan relasi ini disajikan untuk tujuan pemahaman sosiologis, bukan sebagai bahan perundungan siber (<em>cyberbullying</em>).
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Dari mana data hubungan circle selebritas ini diperoleh?',
      answer:
        'Seluruh data relasi, agensi, dan pertemanan dihimpun dari sumber publik terverifikasi: rilisan agensi resmi, kredit karya kolaborasi lagu/film, liputan wawancara media, serta jejak digital interaksi di media sosial resmi para tokoh.',
    },
    {
      question: 'Apakah data circle ini diperbarui secara berkala?',
      answer:
        'Ya. Tim redaksi dan pengembang NgeGhibah memperbarui data relasi, status pernikahan/pasangan, dan perpindahan agensi secara berkala seiring perkembangan dinamika industri.',
    },
    {
      question: 'Bagaimana jika ada informasi hubungan yang sudah tidak akurat?',
      answer:
        'Pihak manajemen atau figur publik dapat mengajukan klarifikasi atau koreksi faktual kapan saja melalui halaman Permohonan Hak Jawab kami.',
    },
    {
      question: 'Apakah peta relasi ini mencakup kreator konten TikTok dan YouTube?',
      answer:
        'Ya, selain selebritas televisi dan musisi layar lebar, direktori kami juga memetakan kreator konten digital terkemuka di Indonesia.',
    },
  ];

  return (
    <ToolPageShell
      title="Peta Circle & Silsilah Relasi Selebritas Indonesia"
      badge="GRAF JEJARING POP-KULTUR NUSANTARA"
      directAnswer={directAnswer}
      breadcrumbLabel="Peta Circle Seleb"
      adSlotId="circle-top-infeed"
      thickContent={{
        title: 'Panduan Sosiologi Jejaring Figur Publik & Etika Relasi Media',
        subtitle: 'Pelajari mekanisme jejaring industri hiburan, fenomena konglomerasi konten, dan prinsip pemisahan tanggung jawab siber.',
        sections: thickSections,
        faqs: faqs,
      }}
      toolSchema={{
        name: 'Peta Circle & Jejaring Relasi Selebritas NgeGhibah',
        description:
          'Aplikasi penjelajah graf interaktif silsilah relasi, manajemen agensi, dan pertemanan figur publik Indonesia.',
        url: 'https://ngeghibah.com/tools/peta-circle-seleb',
        applicationCategory: 'EntertainmentApplication',
      }}
    >
      <CircleMapper />
    </ToolPageShell>
  );
}
