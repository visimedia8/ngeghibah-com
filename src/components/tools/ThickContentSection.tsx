import React from 'react';
import { ChevronDown, HelpCircle, BookOpen, Sparkles } from 'lucide-react';

export interface ThickContentSectionItem {
  id: string;
  title: string;
  badge?: string;
  defaultOpen?: boolean;
  content: React.ReactNode;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ThickContentSectionProps {
  title?: string;
  subtitle?: string;
  sections: ThickContentSectionItem[];
  faqs?: FAQItem[];
  className?: string;
}

/**
 * ThickContentSection (Server Component)
 * 
 * Renders SEO-heavy authoritative editorial prose inside native HTML <details>/<summary> elements.
 * Guarantees 100% crawlability by Googlebot in static HTML without JavaScript hydration,
 * while maintaining a clean, high-retention UX for human readers.
 * Automatically injects FAQPage JSON-LD schema when FAQs are provided.
 */
export const ThickContentSection: React.FC<ThickContentSectionProps> = ({
  title = 'Panduan Lengkap, Metodologi & Analisis Mendalam',
  subtitle = 'Kupas tuntas duduk perkara, tolok ukur industri, dan panduan praktis berbasis data nyata.',
  sections,
  faqs,
  className = '',
}) => {
  // Construct FAQPage JSON-LD schema if FAQs exist
  const faqSchema = faqs && faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <div className={`mt-12 pt-10 border-t border-velvet-border/80 ${className}`}>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Guide Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-xs font-mono mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>STANDAR JURNALISME & RISET NGEGHIBAH</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-white tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Accordion / Clickable Details Sections */}
      <div className="space-y-4">
        {sections.map((section, idx) => (
          <details
            key={section.id || idx}
            open={section.defaultOpen}
            className="group rounded-2xl border border-velvet-border bg-velvet/40 p-5 sm:p-6 transition-all duration-200 open:border-neon-pink/40 open:bg-velvet/80"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base sm:text-lg font-bold text-white hover:text-neon-pink transition-colors select-none">
              <div className="flex items-center gap-3">
                {section.badge && (
                  <span className="px-2 py-0.5 rounded-md bg-slate-800 text-neon-cyan text-xs font-mono font-semibold">
                    {section.badge}
                  </span>
                )}
                <span>{section.title}</span>
              </div>
              <ChevronDown className="w-5 h-5 shrink-0 text-slate-400 group-open:rotate-180 group-open:text-neon-pink transition-transform duration-200" />
            </summary>
            <div className="mt-5 pt-5 border-t border-slate-800/80 text-sm text-slate-300 leading-relaxed space-y-4 font-sans">
              {section.content}
            </div>
          </details>
        ))}
      </div>

      {/* FAQ Section */}
      {faqs && faqs.length > 0 && (
        <div className="mt-14 pt-10 border-t border-slate-800/80">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-mono mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-velvet-border/60 bg-velvet/30 p-4 sm:p-5 transition-all open:border-neon-cyan/40 open:bg-velvet/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm sm:text-base font-semibold text-slate-200 hover:text-neon-cyan transition-colors select-none">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-slate-400 group-open:rotate-180 group-open:text-neon-cyan transition-transform duration-200" />
                </summary>
                <div className="mt-3 pt-3 border-t border-slate-800/60 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
