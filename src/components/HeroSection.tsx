import React from 'react';
import { Translations } from '../i18n/translations';

interface HeroSectionProps {
  t: Translations;
  onNavigateToProjects: () => void;
  onNavigateToContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  t,
  onNavigateToProjects,
  onNavigateToContact,
}) => {
  return (
    <section id="hero" className="p-2 sm:p-4">
      <div className="relative isolate flex min-h-[min(85svh,48rem)] flex-col justify-end overflow-hidden rounded-3xl bg-slate-950 text-white">
        <img src="/images/gadmicon_hero_building.webp" alt="" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover opacity-55" />
        <div className="p-6 sm:p-12 lg:p-16 space-y-6">
          <h1 className="max-w-5xl text-[clamp(2.5rem,7vw,6rem)] font-semibold leading-none tracking-[-0.04em] text-balance">
            {t.hero.headline} {t.hero.headlineHighlight}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed">{t.hero.subheadline}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={onNavigateToContact} className="min-h-12 px-7 bg-red-600 hover:bg-red-700 font-semibold cursor-pointer">{t.hero.ctaPrimary}</button>
            <button type="button" onClick={onNavigateToProjects} className="min-h-12 px-7 bg-white text-slate-900 hover:bg-slate-100 font-semibold cursor-pointer">{t.hero.ctaSecondary}</button>
          </div>
        </div>
      </div>
    </section>
  );
};
