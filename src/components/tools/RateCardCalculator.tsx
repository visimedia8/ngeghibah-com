'use client';

import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Sparkles,
  TrendingUp,
  DollarSign,
  Copy,
  Check,
  RotateCcw,
  Info,
  HelpCircle,
  Award,
} from 'lucide-react';

type Platform = 'tiktok' | 'instagram' | 'youtube';
type Niche = 'pop-culture' | 'beauty' | 'tech' | 'lifestyle' | 'gaming';
type CollabScope = 'single' | 'bundle' | 'whitelisting';

interface NicheConfig {
  name: string;
  multiplier: number;
}

const NICHE_CONFIGS: Record<Niche, NicheConfig> = {
  'pop-culture': { name: 'Hiburan, Musik & Pop-Kultur', multiplier: 1.0 },
  beauty: { name: 'Kecantikan, Skincare & Fashion', multiplier: 1.4 },
  tech: { name: 'Teknologi, Finansial & Gadget', multiplier: 1.65 },
  lifestyle: { name: 'Kuliner, Traveling & Gaya Hidup', multiplier: 1.25 },
  gaming: { name: 'Gaming, Esports & Komunitas', multiplier: 1.15 },
};

const PRESETS = [
  { label: 'Nano (10K)', followers: 10000, views: 3500 },
  { label: 'Micro (50K)', followers: 50000, views: 18000 },
  { label: 'Mid-Tier (250K)', followers: 250000, views: 80000 },
  { label: 'Macro (1 Juta)', followers: 1000000, views: 320000 },
  { label: 'Mega (5 Juta)', followers: 5000000, views: 1500000 },
];

export const RateCardCalculator: React.FC = () => {
  const [platform, setPlatform] = useState<Platform>('tiktok');
  const [followers, setFollowers] = useState<number>(50000);
  const [avgViews, setAvgViews] = useState<number>(18000);
  const [niche, setNiche] = useState<Niche>('pop-culture');
  const [scope, setScope] = useState<CollabScope>('single');
  const [copied, setCopied] = useState<boolean>(false);

  // Determine Creator Tier
  const tier = useMemo(() => {
    if (followers < 10000) return { name: 'Nano Creator', desc: 'Kedekatan audiens intim, niche spesifik.' };
    if (followers < 100000) return { name: 'Micro Creator', desc: 'Rasio keterlibatan tinggi, favorit agensi brand.' };
    if (followers < 500000) return { name: 'Mid-Tier Creator', desc: 'Jangkauan stabil dengan konversi teruji.' };
    if (followers < 1000000) return { name: 'Macro Creator', desc: 'Pengaruh luas lintas demografi nasional.' };
    return { name: 'Mega Star / Top Celebrity', desc: 'Otoritas tertinggi, jangkauan kultural masif.' };
  }, [followers]);

  // Pricing Algorithm Based on 2026 Indonesian Digital Ad Benchmarks
  const results = useMemo(() => {
    // Base CPM (Cost Per 1.000 Views) in IDR based on platform
    let baseCPM = 35000; // TikTok base CPM ~Rp35.000
    if (platform === 'instagram') baseCPM = 45000; // IG Reels/Feed ~Rp45.000
    if (platform === 'youtube') baseCPM = 65000; // YouTube video/Shorts ~Rp65.000

    // Niche Multiplier
    const nicheMult = NICHE_CONFIGS[niche].multiplier;

    // Follower Baseline Floor (prevent underpricing high-follower accounts with low views)
    const followerFloor = (followers / 1000) * (platform === 'youtube' ? 8000 : 5000);

    // Primary View-Driven Base
    const viewBase = (avgViews / 1000) * baseCPM * nicheMult;

    // Weighted Combined Estimate
    const combinedBase = Math.max(followerFloor * 0.4 + viewBase * 0.6, followerFloor * 0.7);

    // Scope Adjustments
    let scopeMult = 1.0;
    if (scope === 'bundle') scopeMult = 2.55; // 3 content package (15% bundle discount)
    if (scope === 'whitelisting') scopeMult = 1.35; // Usage rights / ad whitelisting (+35%)

    const minRate = Math.round((combinedBase * 0.85 * scopeMult) / 10000) * 10000;
    const maxRate = Math.round((combinedBase * 1.35 * scopeMult) / 10000) * 10000;

    // Projected Monthly Income (assuming 4 collaborations per month)
    const monthlyMin = minRate * 4;
    const monthlyMax = maxRate * 4;

    // Estimated Cost Per Engagement (CPE) assuming average 4% engagement on views
    const estimatedEngagements = Math.max(Math.round(avgViews * 0.04), 10);
    const avgRate = (minRate + maxRate) / 2;
    const cpeEst = Math.round(avgRate / estimatedEngagements);

    return {
      minRate,
      maxRate,
      monthlyMin,
      monthlyMax,
      cpeEst,
    };
  }, [platform, followers, avgViews, niche, scope]);

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleCopy = () => {
    const text = `ESTIMASI RATE CARD NGEGHIBAH (2026)
----------------------------------------
Platform: ${platform.toUpperCase()}
Kategori Niche: ${NICHE_CONFIGS[niche].name}
Tier: ${tier.name}
Followers: ${followers.toLocaleString('id-ID')}
Rata-rata Views: ${avgViews.toLocaleString('id-ID')}
Cakupan: ${scope === 'single' ? '1x Konten Tunggal' : scope === 'bundle' ? 'Paket 3 Konten' : 'Konten + Hak Iklan (Whitelisting)'}
----------------------------------------
Estimasi Tarif per Post: ${formatIDR(results.minRate)} - ${formatIDR(results.maxRate)}
Potensi Revenue Bulanan (4 deal): ${formatIDR(results.monthlyMin)} - ${formatIDR(results.monthlyMax)}
Estimasi Biaya per Interaksi (CPE): Rp ${results.cpeEst.toLocaleString('id-ID')}
----------------------------------------
Dihitung gratis melalui: https://ngeghibah.com/tools/kalkulator-rate-card`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleReset = () => {
    setPlatform('tiktok');
    setFollowers(50000);
    setAvgViews(18000);
    setNiche('pop-culture');
    setScope('single');
  };

  return (
    <div className="rounded-2xl border border-velvet-border bg-velvet/50 p-6 sm:p-8 backdrop-blur-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* Platform Selector */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
              1. Pilih Platform Media Sosial
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['tiktok', 'instagram', 'youtube'] as Platform[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold capitalize transition-all border ${
                    platform === p
                      ? 'bg-neon-pink text-obsidian border-neon-pink shadow-neon-pink'
                      : 'bg-obsidian-deep/80 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {p === 'tiktok' ? 'TikTok' : p === 'instagram' ? 'Instagram' : 'YouTube'}
                </button>
              ))}
            </div>
          </div>

          {/* Followers Preset & Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="followers-input" className="text-xs font-mono uppercase tracking-wider text-slate-300">
                2. Jumlah Pengikut (Followers / Subs)
              </label>
              <span className="text-xs font-mono font-bold text-neon-pink">
                {followers.toLocaleString('id-ID')}
              </span>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setFollowers(p.followers);
                    setAvgViews(p.views);
                  }}
                  className={`text-[10px] font-mono px-2 py-1 rounded-lg border transition-all ${
                    followers === p.followers
                      ? 'bg-neon-pink/20 text-neon-pink border-neon-pink/40'
                      : 'bg-obsidian-deep text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <input
              id="followers-input"
              type="range"
              min={1000}
              max={5000000}
              step={1000}
              value={followers}
              onChange={(e) => setFollowers(Number(e.target.value))}
              className="w-full accent-neon-pink h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Average Views Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="views-input" className="text-xs font-mono uppercase tracking-wider text-slate-300">
                3. Rata-Rata Tayangan (Views) per Post
              </label>
              <span className="text-xs font-mono font-bold text-neon-cyan">
                {avgViews.toLocaleString('id-ID')}
              </span>
            </div>
            <input
              id="views-input"
              type="range"
              min={500}
              max={3000000}
              step={500}
              value={avgViews}
              onChange={(e) => setAvgViews(Number(e.target.value))}
              className="w-full accent-neon-cyan h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              *Tips: Gunakan median views dari 5–10 unggahan video terakhir tanpa konten iklan sponsor.
            </p>
          </div>

          {/* Niche Category */}
          <div>
            <label htmlFor="niche-select" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
              4. Kategori / Niche Konten
            </label>
            <select
              id="niche-select"
              value={niche}
              onChange={(e) => setNiche(e.target.value as Niche)}
              className="w-full min-h-[44px] bg-obsidian-deep border border-slate-800 rounded-xl px-3 py-2.5 text-xs font-sans text-white focus:outline-none focus:border-neon-pink"
            >
              {Object.entries(NICHE_CONFIGS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.name} (Multiplier {v.multiplier}x)
                </option>
              ))}
            </select>
          </div>

          {/* Scope of Work */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
              5. Paket Kerjasama (Scope of Work)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'single', label: '1x Konten Mandiri', sub: 'Single post standard' },
                { id: 'bundle', label: 'Paket Bundling (3 Post)', sub: 'Diskon paket 15%' },
                { id: 'whitelisting', label: 'Post + Iklan (Whitelisting)', sub: 'Hak pasang iklan +35%' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScope(s.id as CollabScope)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    scope === s.id
                      ? 'bg-velvet border-neon-cyan shadow-sm'
                      : 'bg-obsidian-deep/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className={`text-xs font-bold ${scope === s.id ? 'text-neon-cyan' : 'text-slate-300'}`}>
                    {s.label}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{s.sub}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Calculation Output Display */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-800 bg-obsidian-deep/90 p-6 sm:p-7">
          <div className="space-y-6">
            {/* Header / Tier Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-neon-pink" />
                <div>
                  <div className="text-xs font-mono font-bold text-white uppercase">{tier.name}</div>
                  <div className="text-[11px] text-slate-400">{tier.desc}</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink">
                2026 INDEX
              </span>
            </div>

            {/* Main Result: Rate Card per Post */}
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-neon-cyan" />
                <span>Estimasi Rate Card per Post</span>
              </div>
              <div className="text-xl sm:text-2xl font-display font-extrabold text-neon-pink tracking-tight">
                {formatIDR(results.minRate)} – {formatIDR(results.maxRate)}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                *Rentang tarif yang wajar diajukan kepada agensi media atau jenama langsung.
              </p>
            </div>

            {/* Monthly Projection */}
            <div className="p-4 rounded-xl bg-velvet/60 border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Proyeksi Pendapatan Bulanan:</span>
                <span className="font-mono font-bold text-white">4 Post / Bulan</span>
              </div>
              <div className="text-base sm:text-lg font-display font-bold text-emerald-400">
                {formatIDR(results.monthlyMin)} – {formatIDR(results.monthlyMax)}
              </div>
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Estimasi Biaya per Interaksi (CPE):</span>
                <span className="text-neon-cyan font-bold">~Rp {results.cpeEst.toLocaleString('id-ID')}</span>
              </div>
            </div>

            {/* Quick Metrics Breakdown */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="text-slate-400">Rasio Views : Followers</div>
                <div className="text-white font-bold mt-0.5">
                  {((avgViews / followers) * 100).toFixed(1)}%
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="text-slate-400">Multiplier Niche</div>
                <div className="text-white font-bold mt-0.5">
                  {NICHE_CONFIGS[niche].multiplier}x
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 min-h-[44px] bg-neon-pink hover:bg-neon-pink/90 active:scale-95 text-obsidian font-mono font-bold text-xs rounded-xl px-4 py-2.5 transition-all flex items-center justify-center gap-2 shadow-neon-pink cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-obsidian" /> : <Copy className="w-4 h-4 text-obsidian" />}
              <span>{copied ? 'Tersalin ke Clipboard!' : 'Salin Rincian Rate Card'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Reset ke nilai awal"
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
