import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Wrench,
  Calculator,
  Activity,
  Image as ImageIcon,
  Network,
  ShieldAlert,
  FileText,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Flame,
} from 'lucide-react';
import { AdSlot } from '@/components/ads/AdSlot';
import { ThickContentSection } from '@/components/tools/ThickContentSection';

export const metadata: Metadata = {
  title: 'Tools Riset Kreator, Forensik Media & Verifikasi Jejak Digital | NgeGhibah',
  description:
    'Koleksi tools gratis warganet, agensi, dan kreator: Kalkulator Rate Card TikTok/IG, Cek Engagement Rate, Forensik Foto ELA, Peta Circle Seleb, dan Hoax Decoder.',
  alternates: {
    canonical: 'https://ngeghibah.com/tools',
  },
  openGraph: {
    title: 'Tools Verifikasi & Riset Pop-Kultur | NgeGhibah.com',
    description:
      'Instrumen digital investigasi pop-kultur: kalkulator endorse, deteksi bot follower, uji screenshot palsu, dan silsilah drama selebritas.',
    url: 'https://ngeghibah.com/tools',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

const TOOLS_LIST = [
  {
    slug: 'kalkulator-rate-card',
    name: 'Kalkulator Rate Card & Penghasilan Kreator',
    tagline: 'Estimasi Tarif Endorse & Revenue Bulanan',
    description:
      'Hitung estimasi nilai rate card per postingan TikTok, Instagram, dan YouTube berdasarkan followers, views rata-rata, dan benchmark industri 2026.',
    icon: Calculator,
    color: 'text-neon-pink',
    borderColor: 'hover:border-neon-pink/50',
    badge: '100% Client-Side',
  },
  {
    slug: 'cek-engagement-rate',
    name: 'Cek Engagement Rate & Follower Bot',
    tagline: 'Audit Kesehatan Akun & Deteksi Anomali',
    description:
      'Analisis rasio keterlibatan interaksi sehat, perbandingan like-to-comment, serta identifikasi indikasi beli followers atau aktivitas buzzer.',
    icon: Activity,
    color: 'text-neon-cyan',
    borderColor: 'hover:border-neon-cyan/50',
    badge: 'Real-time Math',
  },
  {
    slug: 'cek-keaslian-foto',
    name: 'Cek Keaslian Foto & Screenshot (ELA)',
    tagline: 'Forensik Digital Kompresi & Metadata',
    description:
      'Ungkap manipulasi gambar dan tangkapan layar chat rekayasa menggunakan Error Level Analysis (ELA) langsung di browser tanpa upload ke server.',
    icon: ImageIcon,
    color: 'text-neon-amber',
    borderColor: 'hover:border-neon-amber/50',
    badge: 'Privasi Terjamin',
  },
  {
    slug: 'peta-circle-seleb',
    name: 'Peta Circle & Silsilah Relasi Seleb',
    tagline: 'Visualisasi Jejaring Industri & Kolaborasi',
    description:
      'Eksplorasi hubungan antar-tokoh publik, lingkaran manajemen agensi, rekam jejak kolaborasi karya, hingga keterkaitan kronologi kontroversi.',
    icon: Network,
    color: 'text-emerald-400',
    borderColor: 'hover:border-emerald-400/50',
    badge: 'Interactive Graph',
  },
  {
    slug: 'hoax-decoder',
    name: 'Anti-Clickbait & Hoax Decoder',
    tagline: 'Ekstraksi Fakta & Skor Ghibah Meter',
    description:
      'Bedah paragraf berita sensasional atau broadcast WhatsApp untuk memisahkan fakta terverifikasi, spekulasi tanpa bukti, dan indikator clickbait.',
    icon: ShieldAlert,
    color: 'text-rose-400',
    borderColor: 'hover:border-rose-400/50',
    badge: 'AI Assisted',
  },
  {
    slug: 'generator-klarifikasi',
    name: 'Generator Surat Klarifikasi Satir',
    tagline: 'Simulator Permintaan Maaf Populer',
    description:
      'Buat draf surat pernyataan atau permintaan maaf bernada satir dengan pilihan persona: agensi formal, gaya kasual Jaksel, hingga baju putih polos.',
    icon: FileText,
    color: 'text-purple-400',
    borderColor: 'hover:border-purple-400/50',
    badge: 'Kreatif & Edukatif',
  },
];

export default function ToolsHubPage() {
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Koleksi Tools Riset Kreator & Verifikasi Media NgeGhibah',
    description:
      'Direktori utilitas digital gratis untuk verifikasi fakta hiburan, kalkulasi rate card influencer, dan forensik digital jejak media sosial.',
    url: 'https://ngeghibah.com/tools',
    publisher: {
      '@type': 'Organization',
      name: 'NgeGhibah.com',
      url: 'https://ngeghibah.com',
    },
  };

  const thickSections = [
    {
      id: 'metodologi-verifikasi',
      title: 'Metodologi Verifikasi Jejak Digital di Era Pasca-Kebenaran (Post-Truth)',
      badge: 'E-E-A-T',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Dalam lanskap media kontemporer, perputaran informasi seputar figur publik dan kreator digital kerap didominasi oleh potongan narasi tanpa konteks, tangkapan layar percakapan yang dimanipulasi, serta klaim viral anonim. Redaksi NgeGhibah memandang bahwa publik membutuhkan perangkat evaluasi mandiri yang objektif, dapat diuji secara ilmiah, dan bebas dari bias penghakiman sepihak.
          </p>
          <p>
            Prinsip utama jurnalisme verifikasi adalah membedakan <strong>fakta material</strong> (dokumen primer, putusan hukum, rekaman siaran langsung yang belum disunting) dengan <strong>interpretasi opini</strong>. Seluruh instrumen yang kami kembangkan dirancang dengan prinsip keterbukaan data: instrumen forensik citra dijalankan langsung di memori perangkat pengguna, formula kalkulator rate card diselaraskan dengan standar transaksi agensi media di Indonesia, dan sistem klasifikasi rumor berpatokan pada empat tingkatan verifikasi pada <Link href="/pedoman-pemeriksaan-fakta" className="text-neon-cyan underline hover:text-white">Pedoman Pemeriksaan Fakta NgeGhibah</Link>.
          </p>
          <div className="p-4 rounded-xl bg-obsidian-deep/80 border border-slate-800 font-mono text-xs text-slate-300">
            <span className="text-neon-pink font-bold">AKSIOMA DIGITAL NGEGHIBAH:</span> &quot;Jejak digital tidak pernah sepenuhnya terhapus, namun potongan visual tanpa verifikasi rantai pengarsipan (chain of custody) adalah fondasi paling rapuh untuk menarik kesimpulan hukum atau moral.&quot;
          </div>
        </div>
      ),
    },
    {
      id: 'standar-ekonomi-kreator',
      title: 'Dinamika Ekonomi Kreator: Menghitung Nilai Nyata vs Ilusi Popularitas',
      badge: 'Ekonomi Digital',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Pertumbuhan ekosistem pemasaran berbasis pemengaruh (<em>influencer marketing</em>) di Indonesia menuntut transparansi metrik. Banyak jenama dan agensi masih terjebak pada jumlah pengikut (<em>vanity metrics</em>) yang kerap digelembungkan melalui jaringan akun palsu (<em>fake followers</em>) atau keterlibatan buatan dari sindikat pendorong tren (<em>buzzer</em>).
          </p>
          <p>
            Melalui integrasi <Link href="/tools/kalkulator-rate-card" className="text-neon-pink underline hover:text-white">Kalkulator Rate Card</Link> dan <Link href="/tools/cek-engagement-rate" className="text-neon-cyan underline hover:text-white">Pemeriksa Rasio Keterlibatan (Engagement Rate)</Link>, ekosistem kreator dapat menghitung efektivitas biaya per keterlibatan (<em>Cost Per Engagement / CPE</em>) dan nilai konversi nyata. Akun mikro-kreator dengan 20.000 pengikut aktif dan tingkat keterlibatan 6% kerap kali menghasilkan dampak penjualan yang jauh melampaui akun mega-selebritas dengan jutaan pengikut pasif.
          </p>
          <p>
            Informasi lengkap mengenai klasifikasi kreator digital dan profil tokoh internet terpopuler dapat diakses pada kanal <Link href="/kategori/creator-tiktok" className="text-neon-cyan underline hover:text-white">Kategori Creator & TikTok</Link> serta direktori komprehensif <Link href="/seleb" className="text-neon-cyan underline hover:text-white">Dossier Selebritas</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'etika-penyebaran-informasi',
      title: 'Hukum Pers, Tanggung Jawab Digital & Pencegahan Doxing',
      badge: 'Regulasi',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Mendiskusikan figur publik dalam ranah budaya populer tidak menghilangkan kewajiban menghormati hak privasi dan batas hukum yang berlaku. Mengunggah data pribadi (<em>doxing</em>), menyebarkan rekaman suara tanpa persetujuan para pihak di ruang privat, atau menyimpulkan tuduhan pidana tanpa proses peradilan yang sah melanggar <Link href="/pedoman-media-siber" className="text-neon-cyan underline hover:text-white">Pedoman Pemberitaan Media Siber</Link> Dewan Pers serta ketentuan UU ITE.
          </p>
          <p>
            Tools edukasi kami, termasuk pembedah berita bohong dan glosarium istilah di <Link href="/kamus" className="text-neon-pink underline hover:text-white">Kamus Istilah Pop-Kultur</Link>, bertujuan melatih kepekaan warganet agar tidak tergesa-gesa menjadi pengamplifikasi histeria massa. Kami senantiasa membuka ruang koreksi dan pemenuhan hak klarifikasi melalui portal resmi <Link href="/hak-jawab" className="text-emerald-400 underline hover:text-white">Permohonan Hak Jawab</Link>.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Apakah seluruh tools di NgeGhibah.com gratis digunakan?',
      answer:
        'Ya. Seluruh tools utilitas, kalkulator, dan instrumen forensik digital di NgeGhibah.com dapat digunakan secara gratis tanpa biaya langganan, tanpa pendaftaran akun, dan tanpa batasan frekuensi penggunaan harian.',
    },
    {
      question: 'Apakah gambar yang saya uji di Cek Keaslian Foto tersimpan di server?',
      answer:
        'Tidak sama sekali. Pemrosesan Error Level Analysis (ELA) dan pembacaan metadata biner berlangsung 100% di sisi peramban (browser client-side) menggunakan HTML5 Canvas. Citra Anda tidak pernah diunggah atau disimpan di basis data server kami.',
    },
    {
      question: 'Bagaimana dasar perhitungan tarif pada Kalkulator Rate Card?',
      answer:
        'Kalkulator kami menggunakan tolok ukur Cost Per Mile (CPM) dan Cost Per Engagement (CPE) pasar periklanan digital Indonesia tahun 2026, yang disesuaikan dengan niche konten, rasio interaksi rata-rata, dan platform media sosial (TikTok, Instagram, YouTube).',
    },
    {
      question: 'Bagaimana cara melaporkan temuan hoaks atau klaim palsu kepada redaksi?',
      answer:
        'Anda dapat mengirimkan tautan, tangkapan layar, dan kronologi singkat melalui halaman Kontak Kami atau mengirimkan berkas klarifikasi langsung melalui formulir resmi Permohonan Hak Jawab.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-neon-pink font-semibold">Tools Pop-Kultur</span>
        </nav>

        {/* Page Hero Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/30 text-neon-pink text-xs font-mono font-semibold mb-4">
            <Wrench className="w-3.5 h-3.5" />
            <span>RADAR & UTILITAS POP-KULTUR INDONESIA</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            Koleksi Tools Riset Kreator, Forensik Media & Verifikasi Jejak Digital
          </h1>

          {/* Direct Answer Block (Koray Semantic SEO Compliance) */}
          <div className="mt-5 p-5 rounded-2xl bg-velvet/60 border border-neon-cyan/25 text-slate-200 text-sm sm:text-base leading-relaxed">
            <div className="flex items-center gap-2 text-neon-cyan text-xs font-mono font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>DUDUK PERKARA & CAKUPAN INSTRUMEN DIGITAL</span>
            </div>
            <p>
              NgeGhibah Tools menyediakan rangkaian 6 instrumen digital gratis berstandar jurnalisme investigasi untuk warganet, agensi PR, dan kreator konten Indonesia. Fitur mencakup kalkulator rate card berbasis benchmark industri 2026, detektor engagement rate & bot follower, analisis forensik kompresi gambar (Error Level Analysis), visualisasi jejaring lingkaran selebritas, decoder hoaks berbasis verifikasi fakta, serta generator surat klarifikasi satir berbobot etika. Seluruh utilitas dirancang tanpa registrasi, menjaga privasi data, dan bebas biaya selamanya.
            </p>
          </div>
        </header>

        {/* Grid of Tools Cards */}
        <section aria-label="Daftar Tools Populer" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {TOOLS_LIST.map((tool) => {
            const IconComponent = tool.icon;
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className={`group flex flex-col justify-between rounded-2xl border border-velvet-border bg-velvet/50 p-6 transition-all duration-200 hover:bg-velvet hover:-translate-y-1 ${tool.borderColor}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`p-3 rounded-xl bg-obsidian-deep/80 border border-slate-800 ${tool.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {tool.badge}
                    </span>
                  </div>

                  <h2 className="text-lg font-display font-bold text-white group-hover:text-neon-pink transition-colors">
                    {tool.name}
                  </h2>
                  <p className="text-xs font-mono text-neon-cyan mt-1 mb-3">
                    {tool.tagline}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-300 group-hover:text-white">
                  <span>Buka Tool Gratis</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 group-hover:text-neon-pink transition-all" />
                </div>
              </Link>
            );
          })}
        </section>

        {/* Feature Banner: Kamus Istilah Pop-Kultur */}
        <section className="mb-12 rounded-2xl border border-neon-pink/30 bg-gradient-to-r from-velvet-card via-velvet to-obsidian-deep p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-neon-pink font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GLOSARIUM RESMI INTERNET</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
              Kamus Istilah Pop-Kultur & Slang Media Sosial
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Bingung dengan istilah baru warganet seperti <em>delulu</em>, <em>spill</em>, <em>soft launch</em>, atau <em>fumble</em>? Buka glosarium lengkap 40+ istilah gaul dengan contoh kasus drama seleb.
            </p>
          </div>
          <Link
            href="/kamus"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neon-pink hover:bg-neon-pink/90 text-obsidian font-bold text-xs sm:text-sm font-mono shadow-neon-pink transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Jelajahi Kamus</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* AdSense In-Feed AdSlot */}
        <section aria-label="Pariwara Sponsor" className="my-8">
          <AdSlot slotId="tools-hub-infeed" format="in-feed" />
        </section>

        {/* Authoritative Thick Content Sections (Clickable Dropdowns) */}
        <ThickContentSection
          title="Panduan Komprehensif: Standar Verifikasi & Riset Digital"
          subtitle="Bacaan mendalam mengenai cara kerja forensik citra, mekanisme valuasi kreator, dan rambu hukum publikasi informasi."
          sections={thickSections}
          faqs={faqs}
        />
      </div>
    </>
  );
}
