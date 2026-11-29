import React from 'react';
import Link from 'next/link';
import { ChevronRight, Wrench, ShieldCheck, Sparkles } from 'lucide-react';
import { AdSlot } from '@/components/ads/AdSlot';
import { ThickContentSection, ThickContentSectionItem, FAQItem } from './ThickContentSection';

export interface ToolPageShellProps {
  title: string;
  badge: string;
  directAnswer: string;
  breadcrumbLabel: string;
  children: React.ReactNode;
  adSlotId?: string;
  thickContent: {
    title?: string;
    subtitle?: string;
    sections: ThickContentSectionItem[];
    faqs?: FAQItem[];
  };
  toolSchema?: {
    name: string;
    description: string;
    url: string;
    applicationCategory?: string;
    operatingSystem?: string;
  };
}

/**
 * ToolPageShell (Server Component)
 * 
 * Standard template ensuring every tool meets pSEO Structural Semantic Gate requirements:
 * - H1 with clear entity-predicate definition
 * - Immediate Direct Answer Block (>=50 words with facts, numbers, and formulas)
 * - WebApplication / SoftwareApplication JSON-LD schema
 * - Interactive client-side tool container
 * - Strategic, zero-CLS AdSense placement
 * - Server-rendered thick editorial content in clickable <details> dropdowns
 */
export const ToolPageShell: React.FC<ToolPageShellProps> = ({
  title,
  badge,
  directAnswer,
  breadcrumbLabel,
  children,
  adSlotId = 'tool-top-banner',
  thickContent,
  toolSchema,
}) => {
  const appJsonLd = toolSchema ? {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: toolSchema.name,
    description: toolSchema.description,
    url: toolSchema.url,
    applicationCategory: toolSchema.applicationCategory || 'MultimediaApplication',
    operatingSystem: toolSchema.operatingSystem || 'All',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'IDR',
    },
    publisher: {
      '@type': 'Organization',
      name: 'NgeGhibah.com',
      url: 'https://ngeghibah.com',
    },
  } : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {appJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
        />
      )}

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-6">
        <Link href="/" className="hover:text-white transition-colors">
          Beranda
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <Link href="/tools" className="hover:text-white transition-colors">
          Tools
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-neon-pink font-semibold truncate max-w-[200px] sm:max-w-none">
          {breadcrumbLabel}
        </span>
      </nav>

      {/* Header Block */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/30 text-neon-pink text-xs font-mono font-semibold mb-4">
          <Wrench className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
          {title}
        </h1>

        {/* Direct Answer Block (Mandatory Koray / pSEO Semantic Gate) */}
        <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-velvet/60 border border-neon-cyan/20 text-slate-300 text-sm sm:text-base leading-relaxed">
          <div className="flex items-center gap-2 text-neon-cyan text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>RINGKASAN & DUDUK PERKARA (DIRECT ANSWER)</span>
          </div>
          <p>{directAnswer}</p>
        </div>
      </header>

      {/* Interactive Tool Widget Container */}
      <section aria-label="Tool Interaktif" className="mb-8">
        {children}
      </section>

      {/* Zero-CLS AdSlot Placement */}
      <section aria-label="Pariwara Sponsor" className="my-8">
        <AdSlot slotId={adSlotId} format="in-feed" />
      </section>

      {/* Authoritative Thick Content in Native Details Dropdowns */}
      <section aria-label="Panduan dan Analisis Mendalam">
        <ThickContentSection
          title={thickContent.title}
          subtitle={thickContent.subtitle}
          sections={thickContent.sections}
          faqs={thickContent.faqs}
        />
      </section>
    </div>
  );
};
