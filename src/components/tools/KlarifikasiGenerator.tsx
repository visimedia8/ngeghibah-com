'use client';

import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Smile,
  ShieldAlert,
  HelpCircle,
  Share2,
} from 'lucide-react';

type PersonaStyle = 'formal-agensi' | 'baju-putih' | 'jaksel';

export const KlarifikasiGenerator: React.FC = () => {
  const [style, setStyle] = useState<PersonaStyle>('formal-agensi');
  const [scenario, setScenario] = useState<string>('Gimmick pacaran settingan demi naikin single lagu terbaru.');
  const [loading, setLoading] = useState<boolean>(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const presets = [
    { label: 'Gimmick Settingan', text: 'Ketahuan pacaran settingan (gimmick) cuma demi naikin promosi single lagu baru.' },
    { label: 'Salah Ketik Story IG', text: 'Salah kirim sindiran di Close Friend Instagram tapi ternyata bocor ke akun publik.' },
    { label: 'Telat Acara / Live', text: 'Telat datang 2 jam di acara jumpa fans karena macet parah dan bangun kesiangan.' },
    { label: 'Keceplosan Spill Circle', text: 'Keceplosan ngebongkar aib teman satu circle waktu live streaming jualan produk.' },
  ];

  const handleGenerate = async () => {
    if (!scenario.trim()) {
      alert('Masukkan skenario drama atau pilih salah satu contoh.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/ai/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'klarifikasi', input: scenario, style }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.resultText) {
          setGeneratedText(json.resultText);
          setLoading(false);
          return;
        }
      }
    } catch {}

    // Fallback templates based on style
    if (style === 'jaksel') {
      setGeneratedText(`SURAT PERNYATAAN RESMI (WHICH IS SANGAT PERSONAL)

Pertama-tama, I just want to address the elephant in the room terkait isu yang lagi trending topic di timeline kalian seputar: "${scenario}". Honestly, I'm truly deeply sorry kalau kegaduhan ini bikin kalian uncomfortable and somehow draining your energy. 

Actually, duduk perkaranya itu pure miscommunication between my circle and the internal team. We were just trying to express our thoughts secara raw, tapi apparently konteksnya missing and dipelintir by some netizen yang overthinking. 

Moving forward, I will take time to reflect, heal, and learn to be a better human being. Thank you so much buat kalian yang still support and giving me constructive space to grow. Peace and love always.`);
    } else if (style === 'baju-putih') {
      setGeneratedText(`PERMINTAAN MAAF TERBUKA (DENGAN BERSERAGAM KEMEJA PUTIH POLOS)

Bismillah. Selamat sore kepada seluruh masyarakat, netizen yang budiman, dan keluarga besar yang saya cintai.

Melalui video dan pernyataan tertulis ini, dari lubuk hati yang paling dalam, saya mengakui kesalahan saya terkait: "${scenario}". Saya memohon maaf yang sebesar-besarnya atas kegaduhan, kekecewaan, dan keresahan yang timbul akibat kecerobohan saya beberapa hari ke belakang. 

Saya sadar bahwa saya hanyalah manusia biasa yang tidak luput dari khilaf dan kebodohan. Tidak ada niat sedikit pun dari saya untuk merugikan siapa pun. Segala konsekuensi moral maupun sanksi sosial akan saya jalani dengan lapang dada.

Mulai hari ini, saya akan menonaktifkan media sosial untuk sementara waktu demi introspeksi diri dan memperbaiki ibadah saya. Mohon doanya agar saya bisa menjadi pribadi yang lebih bijak. Terima kasih.`);
    } else {
      setGeneratedText(`SIARAN PERS RESMI MANAJEMEN HUKUM

Nomor: 014/PR-LEGAL/NGB/2026
Perihal: Klarifikasi dan Hak Jawab Terbuka atas Isu Publik

Menanggapi maraknya spekulasi dan potongan materi digital yang beredar di sejumlah kanal media sosial sehubungan dengan tuduhan: "${scenario}", kami selaku kuasa manajemen menyatakan sikap sebagai berikut:

1. Bahwa narasi yang mengaitkan talent kami dengan insiden yang dimaksud adalah TIDAK BENAR dan merupakan disinformasi sepihak yang telah dipotong dari kronologi utuh.
2. Kami mengimbau kepada seluruh pegiat media massa dan warganet untuk menghormati privasi para pihak, mematuhi Kode Etik Jurnalistik, dan tidak menyebarluaskan materi yang belum teruji kebenarannya.
3. Manajemen saat ini sedang berkoordinasi dengan tim hukum untuk mencatat seluruh jejak digital yang berpotensi melanggar ketentuan pencemaran nama baik sesuai peraturan perundang-undangan.

Demikian pernyataan ini kami sampaikan agar menjadi perhatian bersama demi menjaga ketertiban ruang publik digital.`);
    }

    setLoading(false);
  };

  const handleCopy = () => {
    if (!generatedText) return;
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setScenario('Gimmick pacaran settingan demi naikin single lagu terbaru.');
    setGeneratedText(null);
  };

  return (
    <div className="rounded-2xl border border-velvet-border bg-velvet/50 p-6 sm:p-8 backdrop-blur-sm space-y-6">
      {/* Configuration Controls */}
      <div className="space-y-5">
        {/* Persona Style Selector */}
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
            1. Pilih Gaya Bahasa & Karakter Klarifikasi
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                id: 'formal-agensi',
                title: 'Siaran Pers Agensi Formal',
                desc: 'Bahasa hukum kaku, bernada ancaman UU ITE, menuntut privasi artis.',
              },
              {
                id: 'baju-putih',
                title: 'Video Baju Putih Polos',
                desc: 'Nada sangat melas, pasrah, mengakui khilaf manusiawi, pamit introspeksi.',
              },
              {
                id: 'jaksel',
                title: 'Gaya Bahasa Jaksel / Healing',
                desc: 'Campuran slang bahasa Inggris (which is, literally, draining energy).',
              },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setStyle(p.id as PersonaStyle)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  style === p.id
                    ? 'bg-purple-950/40 border-purple-400 text-white shadow-sm'
                    : 'bg-obsidian-deep/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className={`text-xs font-bold ${style === p.id ? 'text-purple-300' : 'text-slate-200'}`}>
                  {p.title}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 leading-snug">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Drama Scenario Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="scenario-input" className="text-xs font-mono uppercase tracking-wider text-slate-300">
              2. Skenario Masalah / Drama
            </label>
            <span className="text-[11px] font-mono text-slate-400">Pilih cepat atau ketik sendiri</span>
          </div>

          {/* Quick Scenario Chips */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {presets.map((pr) => (
              <button
                key={pr.label}
                type="button"
                onClick={() => setScenario(pr.text)}
                className={`text-[10px] font-mono px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                  scenario === pr.text
                    ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                    : 'bg-obsidian-deep text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {pr.label}
              </button>
            ))}
          </div>

          <textarea
            id="scenario-input"
            rows={3}
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            placeholder="Ketik skenario kasus atau kekhilafan yang ingin diklarifikasi secara satir..."
            className="w-full bg-obsidian-deep border border-slate-800 rounded-xl p-3.5 text-xs sm:text-sm font-sans text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 leading-relaxed"
          />
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3 pt-1">
          {generatedText && (
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-mono transition-colors"
            >
              Reset
            </button>
          )}
          <button
            type="button"
            disabled={loading || !scenario.trim()}
            onClick={handleGenerate}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-500/90 disabled:opacity-50 active:scale-95 text-white font-mono font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>{loading ? 'Menyusun Surat Permintaan Maaf...' : 'Buat Surat Klarifikasi Satir'}</span>
          </button>
        </div>
      </div>

      {/* Generated Result Document */}
      {generatedText && (
        <div className="mt-8 pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-purple-300 font-bold">
              <FileText className="w-4 h-4" />
              <span>DRAF SURAT KLARIFIKASI RESMI (PARODI / SATIR)</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[38px] px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Tersalin!' : 'Salin Teks Surat'}</span>
            </button>
          </div>

          {/* Letter Container */}
          <div className="p-6 rounded-2xl bg-obsidian-deep border border-slate-800 font-sans text-xs sm:text-sm text-slate-200 whitespace-pre-line leading-relaxed shadow-inner">
            {generatedText}
          </div>

          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-800/30 text-purple-300 text-xs flex items-center gap-2 font-mono">
            <Smile className="w-4 h-4 shrink-0 text-purple-400" />
            <span>
              Catatan: Tool ini bersifat edukatif dan satir pop-kultur untuk merefleksikan pola komunikasi krisis figur publik di media sosial.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
