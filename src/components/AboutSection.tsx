import React from 'react';
import { Translations } from '../i18n/translations';

interface AboutSectionProps {
  t: Translations;
  onContactClick?: () => void;
  onNavigateToContact?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t, onContactClick, onNavigateToContact }) => (
  <section id="nosotros" className="py-24">
    <div className="max-w-6xl mx-auto px-5">
      <h2 className="max-w-4xl">{t.about.heading}</h2>
      <div className="mt-10 grid md:grid-cols-3 gap-8 text-slate-600 leading-relaxed">
        <p>{t.about.paragraph1}</p>
        <p>{t.about.paragraph2}</p>
        <p>{t.about.paragraph3}</p>
      </div>
      <button type="button" onClick={onNavigateToContact || onContactClick} className="mt-8 min-h-12 px-7 bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer">
        {t.about.ctaButton}
      </button>

      <h3 className="mt-20 mb-6 text-2xl font-semibold tracking-tight">{t.about.mvvTitle}</h3>
      <div className="grid lg:grid-cols-3 gap-3">
        {t.about.cards.map((card, i) => (
          <article key={card.title} className={`rounded-3xl p-8 ${['bg-slate-950 text-white', 'bg-slate-100', 'bg-red-600 text-white'][i % 3]}`}>
            <h4 className="text-2xl font-semibold mb-3">{card.title}</h4>
            <p className="leading-relaxed">{card.desc}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
