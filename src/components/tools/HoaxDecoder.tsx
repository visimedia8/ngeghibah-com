'use client';

import React, { useState } from 'react';
import {
  ShieldAlert,
  Search,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Copy,
  Check,
  Flame,
  Info,
} from 'lucide-react';

interface HoaxAnalysisResult {
  dudukPerkara: string;
  klaimKritis: string[];
  indikatorClickbait: string[];
  ghibahMeter: string;
  ghibahMeterScore: number;
  rekomendasiWarganet: string;
}

export const HoaxDecoder: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<HoaxAnalysisResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const sampleText =
    'GEGER! Bikin Melongo, Beredar Rekaman Suara yang Diduga Artis Terkenal Ini Sedang Ribut di Restoran Mewah. Ternyata Sosok Ini Sudah Lama Selingkuh dan Tak Disangka Sudah Nikah Siri!';

  const handleAnalyze = async () => {
    const text = inputText.trim();
    if (text.length < 10) {
      alert('Masukkan minimal 10 karakter teks berita atau rumor.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/ai/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'hoax-decoder', input: text }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setResult(json.data);
          setLoading(false);
          return;
        }
      }
    } catch {}

    // Fallback heuristic client-side analysis
    const clickbaitWords = [
      'geger',
      'mengejutkan',
      'bikin melongo',
      'ternyata sosok ini',
      'tak disangka',
      'waspada',
      'viral',
      'terciduk',
      'parah',
      'skandal',
      'selingkuh',
    ];
    const foundClickbait = clickbaitWords.filter((w) =>
      text.toLowerCase().includes(w)
    );

    const isVerySensational = foundClickbait.length >= 2;
    const meter = isVerySensational ? 'RUMOR_BELUM_TERBUKTI' : 'MENUNGGU_TANGGAPAN';
    const score = isVerySensational ? 25 : 50;

    setResult({
      dudukPerkara: `Narasi berpusat pada klaim sensasional terkait figur publik yang diedarkan tanpa menyertakan dokumen pembuktian awal atau identitas narasumber resmi.`,
      klaimKritis: [
        'Tidak adanya dokumen resmi atau konfirmasi centang biru dari para pihak yang disebutkan.',
        'Penggunaan kata ganti anonim ("Sosok Ini", "Diduga") yang mengaburkan subjek hukum.',
        'Potensi pemenggalan kronologi peristiwa demi menciptakan efek histeria massa.',
      ],
      indikatorClickbait:
        foundClickbait.length > 0
          ? foundClickbait.map((w) => `Eksploitasi kata dramatis: "${w}"`)
          : ['Gaya penulisan provokatif tanpa sumber berita terakreditasi.'],
      ghibahMeter: meter,
      ghibahMeterScore: score,
      rekomendasiWarganet:
        'Hindari menyebarkan potongan teks anonim ke grup WhatsApp sebelum ada penelusuran media kredibel.',
    });
    setLoading(false);
  };

  const handleCopy = () => {
    if (!result) return;
    const text = `HASIL ANALISIS HOAX DECODER NGEGHIBAH
----------------------------------------
Status Ghibah Meter: ${result.ghibahMeter} (Skor Fakta: ${result.ghibahMeterScore}/100)
Duduk Perkara: ${result.dudukPerkara}
----------------------------------------
Klaim yang Perlu Pembuktian:
${result.klaimKritis.map((k) => `• ${k}`).join('\n')}

Indikator Clickbait:
${result.indikatorClickbait.map((c) => `• ${c}`).join('\n')}

Himbauan Redaksi: ${result.rekomendasiWarganet}
----------------------------------------
Bedah gratis di: https://ngeghibah.com/tools/hoax-decoder`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setInputText('');
    setResult(null);
  };

  return (
    <div className="rounded-2xl border border-velvet-border bg-velvet/50 p-6 sm:p-8 backdrop-blur-sm space-y-6">
      {/* Input Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label htmlFor="hoax-input" className="text-xs font-mono uppercase tracking-wider text-slate-300">
            Tempel Teks Berita, Rumor, atau Broadcast WhatsApp
          </label>
          <button
            type="button"
            onClick={() => setInputText(sampleText)}
            className="text-[11px] font-mono text-rose-400 hover:underline cursor-pointer"
          >
            + Coba Contoh Teks
          </button>
        </div>

        <textarea
          id="hoax-input"
          rows={4}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Tempelkan paragraf berita sensasional, tangkapan layar caption TikTok, atau pesan berantai di sini..."
          className="w-full bg-obsidian-deep border border-slate-800 rounded-xl p-4 text-xs sm:text-sm font-sans text-white placeholder-slate-400 focus:outline-none focus:border-rose-400 leading-relaxed"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="text-[11px] font-mono text-slate-400">
            Karakter: {inputText.length} / 3.000
          </div>
          <div className="flex items-center gap-2">
            {result && (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-800 text-slate-400 hover:text-white text-xs font-mono transition-colors"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              disabled={loading || inputText.trim().length < 10}
              onClick={handleAnalyze}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-500/90 disabled:opacity-50 active:scale-95 text-obsidian font-mono font-bold text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-obsidian" />
              <span>{loading ? 'Membedah Narasi...' : 'Bedah Fakta & Ghibah Meter'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Dashboard */}
      {result && (
        <div className="mt-8 pt-6 border-t border-slate-800 space-y-6">
          {/* Status & Ghibah Meter Header */}
          <div className="p-5 rounded-2xl bg-obsidian-deep border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-1">
                STATUS KLASIFIKASI GHBAH METER
              </div>
              <div className="text-xl sm:text-2xl font-display font-extrabold text-white">
                {result.ghibahMeter.replace(/_/g, ' ')}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-[10px] font-mono text-slate-400 uppercase">Skor Kepastian Fakta</div>
                <div className="text-2xl font-display font-bold text-rose-400">
                  {result.ghibahMeterScore}%
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Duduk Perkara Box */}
          <div className="p-5 rounded-xl bg-velvet/40 border border-slate-800 space-y-2">
            <div className="text-xs font-mono font-bold text-neon-cyan uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-4 h-4" />
              <span>DUDUK PERKARA INTI</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {result.dudukPerkara}
            </p>
          </div>

          {/* Two-Column Findings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Klaim Kritis */}
            <div className="p-5 rounded-xl bg-obsidian-deep/80 border border-slate-800 space-y-3">
              <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>KLAIM KRITIS YANG PERLU DIVERIFIKASI</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {result.klaimKritis.map((k, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-amber-400 font-bold shrink-0">•</span>
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Indikator Clickbait */}
            <div className="p-5 rounded-xl bg-obsidian-deep/80 border border-slate-800 space-y-3">
              <div className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-4 h-4 shrink-0" />
                <span>INDIKATOR CLICKBAIT & MANIPULASI</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {result.indikatorClickbait.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-rose-400 font-bold shrink-0">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Editorial Recommendation */}
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-300 leading-relaxed">
              <span className="font-bold uppercase font-mono">Himbauan Redaksi NgeGhibah: </span>
              {result.rekomendasiWarganet}
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 font-mono font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Hasil Analisis Disalin!' : 'Salin Laporan Analisis'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
