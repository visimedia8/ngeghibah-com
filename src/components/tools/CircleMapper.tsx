'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Network,
  Search,
  User,
  Heart,
  Briefcase,
  Users,
  FileText,
  ArrowRight,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { MOCK_CELEBRITIES, MOCK_ARTICLES } from '@/data/mockData';
import { Celebrity, Article } from '@/types';

export const CircleMapper: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSlug, setSelectedSlug] = useState<string>('el-rumi');

  // Filter available figures
  const filteredCelebs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_CELEBRITIES.slice(0, 8);
    return MOCK_CELEBRITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.stageName.toLowerCase().includes(q) ||
        c.profession.toLowerCase().includes(q) ||
        c.agency.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Active Celebrity
  const activeCeleb = useMemo(() => {
    return (
      MOCK_CELEBRITIES.find((c) => c.slug === selectedSlug) ||
      MOCK_CELEBRITIES[0]
    );
  }, [selectedSlug]);

  // Related Articles
  const relatedArticles = useMemo(() => {
    if (!activeCeleb) return [];
    const nameLower = activeCeleb.name.toLowerCase();
    const stageLower = activeCeleb.stageName.toLowerCase();

    return MOCK_ARTICLES.filter((a) => {
      const titleMatch =
        a.title.toLowerCase().includes(nameLower) ||
        a.title.toLowerCase().includes(stageLower);
      const entityMatch = a.entities.some(
        (e) =>
          e.toLowerCase().includes(nameLower) ||
          e.toLowerCase().includes(stageLower)
      );
      return titleMatch || entityMatch;
    }).slice(0, 3);
  }, [activeCeleb]);

  // Check if a circle name has its own profile in database
  const getCircleSlug = (circleName: string): string | null => {
    const found = MOCK_CELEBRITIES.find(
      (c) =>
        c.name.toLowerCase() === circleName.toLowerCase() ||
        c.stageName.toLowerCase() === circleName.toLowerCase()
    );
    return found ? found.slug : null;
  };

  return (
    <div className="rounded-2xl border border-velvet-border bg-velvet/50 p-6 sm:p-8 backdrop-blur-sm space-y-8">
      {/* Search & Fast Pick Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari figur publik (contoh: El Rumi, Raffi Ahmad, Mahalini)..."
              className="w-full min-h-[44px] bg-obsidian-deep border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs font-mono text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
            />
          </div>
          <div className="text-xs font-mono text-slate-400 self-center">
            Total {MOCK_CELEBRITIES.length} Tokoh Terdata
          </div>
        </div>

        {/* Quick Selector Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-mono text-slate-400 mr-1">Rekomendasi:</span>
          {MOCK_CELEBRITIES.slice(0, 6).map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => setSelectedSlug(c.slug)}
              className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                activeCeleb.slug === c.slug
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm'
                  : 'bg-obsidian-deep text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {c.stageName}
            </button>
          ))}
        </div>
      </div>

      {/* Main Relational Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Central Figure Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-obsidian-deep/90 p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-emerald-400/40 bg-slate-800 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeCeleb.avatar}
                alt={activeCeleb.stageName}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold mb-1">
                <span>SIMPUL UTAMA</span>
              </div>
              <h2 className="text-xl font-display font-extrabold text-white">
                {activeCeleb.stageName}
              </h2>
              <p className="text-xs text-slate-400">{activeCeleb.name}</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs font-mono pt-3 border-t border-slate-800">
            <div className="flex items-center justify-between text-slate-300">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-neon-cyan" />
                Agensi / Manajemen:
              </span>
              <span className="font-bold text-white text-right truncate max-w-[200px]">
                {activeCeleb.agency || 'Independen'}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-neon-pink" />
                Status Hubungan:
              </span>
              <span className="font-bold text-neon-pink text-right truncate max-w-[200px]">
                {activeCeleb.relationshipStatus || 'Privat / Tidak Terbuka'}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="text-slate-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-neon-amber" />
                Profesi:
              </span>
              <span className="font-bold text-white text-right truncate max-w-[200px]">
                {activeCeleb.profession}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-velvet/40 p-3.5 rounded-xl border border-slate-800/80">
            {activeCeleb.bio}
          </p>

          <Link
            href={`/seleb/${activeCeleb.slug}`}
            className="w-full min-h-[44px] rounded-xl bg-emerald-500 hover:bg-emerald-500/90 active:scale-95 text-obsidian font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
          >
            <span>Buka Dossier Profil Lengkap</span>
            <ExternalLink className="w-4 h-4 text-obsidian" />
          </Link>
        </div>

        {/* Network & Connected Entities */}
        <div className="lg:col-span-7 space-y-6">
          {/* Circle Connections Box */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-obsidian-deep/60 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                <Users className="w-4 h-4" />
                <span>LINGKARAN PERTEMANAN & AFILIASI (CIRCLE)</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">
                {activeCeleb.circle?.length || 0} Simpul Terkoneksi
              </span>
            </div>

            {activeCeleb.circle && activeCeleb.circle.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeCeleb.circle.map((person, idx) => {
                  const targetSlug = getCircleSlug(person);
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-velvet/40 border border-slate-800 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-slate-800 text-neon-cyan flex items-center justify-center text-xs font-bold shrink-0">
                          {person.charAt(0)}
                        </div>
                        <span className="text-xs text-white font-sans font-semibold truncate">
                          {person}
                        </span>
                      </div>
                      {targetSlug ? (
                        <button
                          type="button"
                          onClick={() => setSelectedSlug(targetSlug)}
                          className="text-[10px] font-mono text-emerald-400 hover:underline shrink-0 ml-2"
                        >
                          Fokus ➔
                        </button>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400 shrink-0 ml-2">
                          Afiliasi
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">
                Data jejaring circle sedang dalam proses pembaruan investigasi.
              </p>
            )}
          </div>

          {/* Related Chronology Articles */}
          <div className="p-6 rounded-2xl border border-slate-800 bg-obsidian-deep/60 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-neon-pink">
                <FileText className="w-4 h-4" />
                <span>KRONOLOGI INVESTIGASI TERKAIT</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">
                {relatedArticles.length} Liputan Arsip
              </span>
            </div>

            {relatedArticles.length > 0 ? (
              <div className="space-y-2.5">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/artikel/${art.slug}`}
                    className="block p-3.5 rounded-xl bg-velvet/40 border border-slate-800 hover:border-neon-pink/40 hover:bg-velvet/60 transition-all group"
                  >
                    <div className="text-[10px] font-mono text-neon-cyan mb-1">
                      {art.categoryLabel} • {art.publishedAt}
                    </div>
                    <div className="text-xs font-bold text-white group-hover:text-neon-pink transition-colors line-clamp-2">
                      {art.title}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-400">
                Belum ada arsip investigasi khusus untuk tokoh ini. Jelajahi kanal berita di{' '}
                <Link href="/kategori/seleb-lokal" className="text-neon-cyan underline">
                  Selebriti Lokal
                </Link>
                .
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
