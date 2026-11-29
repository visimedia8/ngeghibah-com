import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ChevronRight, ShieldCheck } from 'lucide-react';
import { MOCK_KAMUS } from '@/data/kamusData';
import { AdSlot } from '@/components/ads/AdSlot';
import { KamusClient } from '@/components/kamus/KamusClient';
import { ThickContentSection } from '@/components/tools/ThickContentSection';

export const metadata: Metadata = {
  title: 'Kamus Istilah Ghibah, Slang Medsos & Pop-Kultur | NgeGhibah',
  description:
    'Glosarium resmi istilah bahasa gaul internet, slang drama selebritas, etika jejak digital, dan analisis risiko hukum UU ITE di Indonesia.',
  alternates: {
    canonical: 'https://ngeghibah.com/kamus',
  },
  openGraph: {
    title: 'Kamus Istilah Pop-Kultur & Ghibah Nusantara | NgeGhibah.com',
    description:
      'Pahami 40+ kosakata drama internet: Blind Item, Spill, Cegil, Receipts, hingga batas hukum pers dan UU ITE.',
    url: 'https://ngeghibah.com/kamus',
    siteName: 'NgeGhibah.com',
    type: 'website',
  },
};

export default function KamusPage() {
  const directAnswer =
    'Kamus Istilah Ghibah & Pop-Kultur NgeGhibah adalah glosarium referensi resmi yang membedah lebih dari 40 kosakata tren media sosial Indonesia, etimologi slang internet (seperti "Blind Item", "Receipts", "Spill", dan "Cegil"), taktik publisitas showbiz, serta analisis risiko delik hukum pencemaran nama baik berdasarkan Pasal 27A UU ITE dan Pedoman Pemberitaan Media Siber Dewan Pers.';

  // DefinedTermSet JSON-LD Schema for Semantic Search Engines
  const termSetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Kamus Istilah Pop-Kultur & Ghibah Nusantara',
    description:
      'Glosarium resmi istilah bahasa gaul internet, slang drama selebritas, hukum pers, dan etika jejak digital.',
    url: 'https://ngeghibah.com/kamus',
    hasDefinedTerm: MOCK_KAMUS.map((item) => ({
      '@type': 'DefinedTerm',
      name: item.term,
      description: item.shortDef,
      inDefinedTermSet: 'https://ngeghibah.com/kamus',
    })),
  };

  const thickSections = [
    {
      id: 'evolusi-slang-internet',
      title: 'Evolusi Bahasa Gaul Internet Indonesia: Dari Era Kaskus, X (Twitter), hingga Algoritma TikTok',
      badge: 'Linguistik Digital',
      defaultOpen: true,
      content: (
        <div className="space-y-4">
          <p>
            Perkembangan bahasa slang di ruang siber Indonesia mencerminkan transformasi platform komunikasi yang dominan pada setiap zamannya. Pada era forum Kaskus (dekade 2000-an), kosakata komunitas internet didominasi oleh istilah transaksi dan forum seperti <em>&quot;Pertamax&quot;</em>, <em>&quot;Cendol&quot;</em>, dan <em>&quot;Mimin/Momod&quot;</em>.
          </p>
          <p>
            Ketika pusat percakapan berpindah ke platform mikroblog X (Twitter) dan Instagram pada dekade 2010-an, bahasa slang bertransformasi menjadi alat diskursus sosial. Istilah serapan bahasa Inggris seperti <em>&quot;Spill the Tea&quot;</em> (membongkar rahasia) dan <em>&quot;Receipts&quot;</em> (bukti tangkapan layar) menjadi istilah baku warganet saat membicarakan dinamika figur publik.
          </p>
          <p>
            Di era algoritma video vertikal TikTok kontemporer (2020-an hingga 2026), perputaran istilah baru berlangsung dalam hitungan hari. Slang seperti <em>&quot;Cegil&quot;</em> (cewek gila / obsesif), <em>&quot;Delulu&quot;</em> (delusional), dan <em>&quot;Red Flag&quot;</em> diadopsi secara luas oleh generasi Z dan milenial sebagai label kepribadian dan instrumen kritik sosial.
          </p>
        </div>
      ),
    },
    {
      id: 'delik-hukum-istilah',
      title: 'Delik Hukum UU ITE di Balik Istilah "Spill Teh", "Blind Item", dan "Receipts"',
      badge: 'Analisis Yuridis',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Banyak warganet mengira bahwa menyamarkan identitas subjek menggunakan teknik <em>Blind Item</em> (misalnya hanya menyebutkan inisial nama atau ciri-ciri profesi) dapat melepaskan mereka dari jerat hukum. Pandangan ini adalah kekeliruan fatal dalam penegakan hukum siber di Indonesia:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Yurisprudensi Pengenalan Identitas:</strong> Berdasarkan putusan pengadilan pidana ITE, jika ciri-ciri yang disebutkan dalam <em>Blind Item</em> sudah cukup mengarahkan opini publik kepada satu individu spesifik dan menyebabkan pencemaran nama baik, unsur Pasal 27A UU ITE tetap terpenuhi.
            </li>
            <li>
              <strong>Penyebaran Bukti Privat (Doxing):</strong> Mengunggah tangkapan layar (<em>receipts</em>) obrolan privat tanpa persetujuan para pihak dapat dikategorikan sebagai pelanggaran perlindungan data pribadi dan pelanggaran hak privasi.
            </li>
          </ul>
          <p>
            Untuk memverifikasi apakah suatu tangkapan layar chat adalah rekayasa atau otentik, gunakan instrumen <Link href="/tools/cek-keaslian-foto" className="text-neon-amber underline hover:text-white">Cek Keaslian Foto (ELA Forensik)</Link> dan pelajari hak klarifikasi di <Link href="/hak-jawab" className="text-emerald-400 underline hover:text-white">Permohonan Hak Jawab</Link>.
          </p>
        </div>
      ),
    },
    {
      id: 'kritik-vs-cyberbullying',
      title: 'Garis Batas Etis: Membedakan Kritik Karya dari Perundungan Siber (Cyberbullying)',
      badge: 'Etika Media',
      defaultOpen: false,
      content: (
        <div className="space-y-4">
          <p>
            Salah satu tantangan terbesar jurnalisme pop-kultur modern adalah memisahkan ulasan kritis terhadap kualitas karya seorang artis dari serangan personal (<em>ad hominem</em>).
          </p>
          <p>
            Redaksi NgeGhibah memegang pedoman ketat: kritik terhadap kemampuan akting, vokal musik, atau strategi bisnis kreator dilindungi oleh kebebasan berekspresi. Namun, perundungan terhadap fisik (<em>body shaming</em>), spekulasi tanpa dasar mengenai moralitas ruang privat, dan penghasutan massa untuk memboikot tanpa bukti hukum melanggar <Link href="/pedoman-media-siber" className="text-neon-cyan underline hover:text-white">Pedoman Pemberitaan Media Siber</Link>.
          </p>
          <p>
            Bagi warganet yang ingin menguji keabsahan sebuah narasi viral, kami menyediakan instrumen verifikasi <Link href="/tools/hoax-decoder" className="text-rose-400 underline hover:text-white">Anti-Clickbait & Hoax Decoder</Link>.
          </p>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: 'Apakah istilah dalam Kamus NgeGhibah ini terus diperbarui?',
      answer:
        'Ya. Tim redaksi dan analis bahasa digital NgeGhibah secara rutin mendokumentasikan istilah-istilah slang dan taksonomi baru yang muncul di platform media sosial X, TikTok, dan forum komunitas.',
    },
    {
      question: 'Bagaimana cara mengusulkan istilah baru untuk dimasukkan ke kamus?',
      answer:
        'Warganet dapat mengirimkan usulan kata baru beserta contoh konteks penggunaannya melalui formulir Kontak Kami atau melalui mention di media sosial resmi redaksi.',
    },
    {
      question: 'Apa arti tingkatan risiko hukum (Tinggi, Sedang, Rendah) pada setiap istilah?',
      answer:
        'Tingkatan risiko menandakan potensi jeratan delik pidana UU ITE (pencemaran nama baik, fitnah, pelanggaran privasi) jika istilah tersebut digunakan secara sembarangan oleh warganet di ruang publik digital.',
    },
    {
      question: 'Apakah seluruh istilah di kamus ini memiliki padanan bahasa Indonesia resmi?',
      answer:
        'Sebagian besar merupakan istilah gaul (slang) atau serapan budaya pop internasional yang belum dibakukan dalam KBBI, namun memiliki arti fungsional yang sangat dipahami oleh komunitas internet Indonesia.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termSetJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
          <span className="text-neon-pink font-bold">Kamus Istilah Pop-Kultur</span>
        </nav>

        {/* Page Hero Header */}
        <header className="rounded-3xl bg-velvet/80 border border-slate-800 p-6 sm:p-10 mb-8 sm:mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-950/60 text-neon-cyan border border-cyan-800/40">
              <BookOpen className="w-3.5 h-3.5" />
              <span>GLOSARIUM & EDUKASI MEDIA DIGITAL</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              Kamus Istilah Ghibah & Slang Pop-Kultur
            </h1>

            {/* Direct Answer Block (Koray Semantic SEO Compliance) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-obsidian-deep/80 border border-neon-cyan/20 text-slate-300 text-xs sm:text-sm leading-relaxed">
              <div className="flex items-center gap-2 text-neon-cyan text-xs font-mono font-bold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>DUDUK PERKARA & DEFINISI FORMAL</span>
              </div>
              <p>{directAnswer}</p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs font-mono text-slate-400">
              <div>
                <span className="text-white font-bold">{MOCK_KAMUS.length} Istilah</span> Resmi
              </div>
              <div>
                <span className="text-neon-cyan font-bold">4 Pilar</span> Taksonomi
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-emerald-400 font-bold">100% Edukatif</span> & Sadar Hukum
              </div>
            </div>
          </div>
        </header>

        {/* Client Interactive Search & Dictionary Grid */}
        <KamusClient terms={MOCK_KAMUS} />

        {/* AdSense In-Feed AdSlot */}
        <section aria-label="Pariwara Sponsor" className="my-10">
          <AdSlot slotId="kamus-directory-bottom" format="banner" />
        </section>

        {/* Authoritative Thick Content in Native Details Dropdowns */}
        <ThickContentSection
          title="Panduan Linguistik, Sosiologi Internet & Mitigasi Risiko Hukum"
          subtitle="Kupas tuntas evolusi slang media sosial, konsekuensi delik Pasal 27A UU ITE, dan batasan etis kebebasan berekspresi di ruang digital."
          sections={thickSections}
          faqs={faqs}
        />
      </div>
    </>
  );
}
