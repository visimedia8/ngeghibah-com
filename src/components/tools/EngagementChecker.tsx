'use client';

import React, { useState, useMemo } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RotateCcw,
  ShieldCheck,
  TrendingUp,
  Flame,
} from 'lucide-react';

type Platform = 'instagram' | 'tiktok';

export const EngagementChecker: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>('instagram');
  const [followers, setFollowers] = useState<number>(35000);
  const [likes, setLikes] = useState<number>(1450);
  const [comments, setComments] = useState<number>(65);
  const [sharesSaves, setSharesSaves] = useState<number>(85);
  const [copied, setCopied] = useState<boolean>(false);

  // Compute Metrics
  const metrics = useMemo(() => {
    const validFollowers = Math.max(followers, 100);
    const totalInteractions = likes + comments + sharesSaves;
    const er = (totalInteractions / validFollowers) * 100;
    const erFormatted = er.toFixed(2);

    // Like-to-comment ratio
    const likeCommentRatio = comments > 0 ? Math.round(likes / comments) : likes;

    // Industry Benchmark per Tier
    let benchmarkMin = 1.2;
    let benchmarkMax = 2.5;
    let tierName = 'Mega Influencer (>1 Juta)';

    if (validFollowers < 10000) {
      benchmarkMin = 5.0;
      benchmarkMax = 9.0;
      tierName = 'Nano Influencer (<10K)';
    } else if (validFollowers < 100000) {
      benchmarkMin = 3.0;
      benchmarkMax = 6.0;
      tierName = 'Micro Influencer (10K–100K)';
    } else if (validFollowers < 500000) {
      benchmarkMin = 2.0;
      benchmarkMax = 4.0;
      tierName = 'Mid-Tier Influencer (100K–500K)';
    } else if (validFollowers < 1000000) {
      benchmarkMin = 1.5;
      benchmarkMax = 3.0;
      tierName = 'Macro Influencer (500K–1 Juta)';
    }

    // Health Assessment
    let healthStatus: 'viral' | 'healthy' | 'average' | 'poor' = 'healthy';
    let healthLabel = 'Keterlibatan Sehat & Optimal';
    let healthColor = 'text-neon-cyan';
    let healthBg = 'bg-neon-cyan/10 border-neon-cyan/30';

    if (er >= 6.0) {
      healthStatus = 'viral';
      healthLabel = 'Keterlibatan Sangat Tinggi (Viral Power)';
      healthColor = 'text-emerald-400';
      healthBg = 'bg-emerald-500/10 border-emerald-500/30';
    } else if (er >= 2.8) {
      healthStatus = 'healthy';
      healthLabel = 'Keterlibatan Sehat & Sesuai Standar';
      healthColor = 'text-neon-cyan';
      healthBg = 'bg-neon-cyan/10 border-neon-cyan/30';
    } else if (er >= 1.5) {
      healthStatus = 'average';
      healthLabel = 'Keterlibatan Rata-Rata Industri';
      healthColor = 'text-neon-amber';
      healthBg = 'bg-neon-amber/10 border-neon-amber/30';
    } else {
      healthStatus = 'poor';
      healthLabel = 'Keterlibatan Rendah (Indikasi Pengikut Pasif)';
      healthColor = 'text-rose-400';
      healthBg = 'bg-rose-500/10 border-rose-500/30';
    }

    // Anomaly & Bot Red Flag Check
    const anomalies: string[] = [];
    if (likeCommentRatio > 120 && likes > 500) {
      anomalies.push(
        'Rasio like berbanding komentar sangat timpang (>120:1). Mengindikasikan potensi penggelembungan likes menggunakan layanan auto-bot tanpa komentar manusia.'
      );
    }
    if (comments > likes * 0.7 && likes > 100) {
      anomalies.push(
        'Volume komentar mendekati atau melebihi jumlah likes. Mengindikasikan kontroversi drama/hujatan publik atau aktivitas giveaway massal.'
      );
    }
    if (er < 0.8 && validFollowers > 50000) {
      anomalies.push(
        'Engagement rate di bawah 0.8% pada akun berskala besar. Indikasi kuat adanya akumulasi akun mati (ghost followers) atau pembelian pengikut di masa lampau.'
      );
    }

    return {
      er,
      erFormatted,
      totalInteractions,
      likeCommentRatio,
      benchmarkMin,
      benchmarkMax,
      tierName,
      healthStatus,
      healthLabel,
      healthColor,
      healthBg,
      anomalies,
    };
  }, [platform, followers, likes, comments, sharesSaves]);

  const handleCopy = () => {
    const text = `LAPORAN AUDIT ENGAGEMENT RATE NGEGHIBAH
----------------------------------------
Platform: ${platform.toUpperCase()}
Followers: ${followers.toLocaleString('id-ID')}
Tier: ${metrics.tierName}
Rerata Likes: ${likes.toLocaleString('id-ID')}
Rerata Komentar: ${comments.toLocaleString('id-ID')}
Rerata Shares/Saves: ${sharesSaves.toLocaleString('id-ID')}
Total Interaksi: ${metrics.totalInteractions.toLocaleString('id-ID')}
----------------------------------------
Engagement Rate (ER): ${metrics.erFormatted}%
Status Kesehatan: ${metrics.healthLabel}
Tolok Ukur Tier: ${metrics.benchmarkMin}% - ${metrics.benchmarkMax}%
Rasio Like:Komentar: ${metrics.likeCommentRatio}:1
Catatan Anomali: ${metrics.anomalies.length > 0 ? metrics.anomalies.join(' | ') : 'Tidak ada anomali terdeteksi (Wajar)'}
----------------------------------------
Audit mandiri gratis: https://ngeghibah.com/tools/cek-engagement-rate`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setPlatform('instagram');
    setFollowers(35000);
    setLikes(1450);
    setComments(65);
    setSharesSaves(85);
  };

  return (
    <div className="rounded-2xl border border-velvet-border bg-velvet/50 p-6 sm:p-8 backdrop-blur-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-6 space-y-5">
          {/* Platform Selector */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
              Pilih Platform Media Sosial
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['instagram', 'tiktok'] as Platform[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold capitalize transition-all border ${
                    platform === p
                      ? 'bg-neon-cyan text-obsidian border-neon-cyan shadow-neon-cyan'
                      : 'bg-obsidian-deep/80 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {p === 'instagram' ? 'Instagram' : 'TikTok'}
                </button>
              ))}
            </div>
          </div>

          {/* Followers Input */}
          <div>
            <label htmlFor="er-followers" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1">
              Jumlah Pengikut (Total Followers)
            </label>
            <input
              id="er-followers"
              type="number"
              min={100}
              max={50000000}
              value={followers}
              onChange={(e) => setFollowers(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] bg-obsidian-deep border border-slate-800 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-neon-cyan"
            />
          </div>

          {/* Likes Input */}
          <div>
            <label htmlFor="er-likes" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1">
              Rata-Rata Likes per Post (5–10 Post Terakhir)
            </label>
            <input
              id="er-likes"
              type="number"
              min={0}
              max={10000000}
              value={likes}
              onChange={(e) => setLikes(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] bg-obsidian-deep border border-slate-800 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-neon-cyan"
            />
          </div>

          {/* Comments Input */}
          <div>
            <label htmlFor="er-comments" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1">
              Rata-Rata Komentar per Post
            </label>
            <input
              id="er-comments"
              type="number"
              min={0}
              max={500000}
              value={comments}
              onChange={(e) => setComments(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] bg-obsidian-deep border border-slate-800 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-neon-cyan"
            />
          </div>

          {/* Shares / Saves Input */}
          <div>
            <label htmlFor="er-shares" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-1">
              Rata-Rata Shares / Saves (Opsional)
            </label>
            <input
              id="er-shares"
              type="number"
              min={0}
              max={500000}
              value={sharesSaves}
              onChange={(e) => setSharesSaves(Math.max(0, Number(e.target.value)))}
              className="w-full min-h-[44px] bg-obsidian-deep border border-slate-800 rounded-xl px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-neon-cyan"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              *Di Instagram, saves & shares adalah sinyal algoritma paling bernilai untuk jangkauan viral.
            </p>
          </div>
        </div>

        {/* Right Column: Audit Dashboard */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl border border-slate-800 bg-obsidian-deep/90 p-6 sm:p-7">
          <div className="space-y-6">
            {/* Header / ER Score Display */}
            <div className="text-center pb-6 border-b border-slate-800">
              <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-2">
                ENGAGEMENT RATE TERHITUNG
              </div>
              <div className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                {metrics.erFormatted}%
              </div>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-semibold">
                <span className={`w-2 h-2 rounded-full ${metrics.healthStatus === 'viral' ? 'bg-emerald-400' : metrics.healthStatus === 'healthy' ? 'bg-neon-cyan' : metrics.healthStatus === 'average' ? 'bg-neon-amber' : 'bg-rose-400'}`} />
                <span className={metrics.healthColor}>{metrics.healthLabel}</span>
              </div>
            </div>

            {/* Gauge Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>0% (Mati)</span>
                <span>Standar ({metrics.benchmarkMin}% - {metrics.benchmarkMax}%)</span>
                <span>8%+ (Viral)</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden relative">
                <div
                  className={`h-full transition-all duration-300 ${
                    metrics.healthStatus === 'viral'
                      ? 'bg-gradient-to-r from-neon-cyan to-emerald-400'
                      : metrics.healthStatus === 'healthy'
                      ? 'bg-neon-cyan'
                      : metrics.healthStatus === 'average'
                      ? 'bg-neon-amber'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${Math.min(metrics.er * 10, 100)}%` }}
                />
              </div>
            </div>

            {/* Diagnostic Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-velvet/50 border border-slate-800">
                <div className="text-slate-400">Total Interaksi Rerata</div>
                <div className="text-white font-bold text-sm mt-0.5">
                  {metrics.totalInteractions.toLocaleString('id-ID')}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-velvet/50 border border-slate-800">
                <div className="text-slate-400">Rasio Like : Komentar</div>
                <div className="text-white font-bold text-sm mt-0.5">
                  {metrics.likeCommentRatio} : 1
                </div>
              </div>
            </div>

            {/* Anomaly & Bot Warning Box */}
            {metrics.anomalies.length > 0 ? (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs space-y-2">
                <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-rose-400">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>INDIKATOR ANOMALI TERDETEKSI</span>
                </div>
                {metrics.anomalies.map((anom, i) => (
                  <p key={i} className="leading-relaxed">
                    • {anom}
                  </p>
                ))}
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Pola interaksi alami, tidak ada indikasi penggelembungan bot yang mencolok.</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 min-h-[44px] bg-neon-cyan hover:bg-neon-cyan/90 active:scale-95 text-obsidian font-mono font-bold text-xs rounded-xl px-4 py-2.5 transition-all flex items-center justify-center gap-2 shadow-neon-cyan cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-obsidian" /> : <Copy className="w-4 h-4 text-obsidian" />}
              <span>{copied ? 'Audit Berhasil Disalin!' : 'Salin Laporan Audit'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Reset input"
              className="min-h-[44px] p-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
