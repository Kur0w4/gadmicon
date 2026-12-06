/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Currency, Language, PortfolioProject } from './types';
import { translations } from './i18n/translations';
import { getPortfolioProjects, subscribeToDatabase } from './services/storageService';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { QuoteSection } from './components/QuoteSection';
import { LegalModal, CookieBanner, LegalModalType } from './components/LegalModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';

export default function App() {
  const [legalModalType, setLegalModalType] = useState<LegalModalType>(null);
  const [currentLang, setCurrentLang] = useState<Language>('es');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [projects, setProjects] = useState<PortfolioProject[]>(getPortfolioProjects());
  const [quotePreset, setQuotePreset] = useState<{ serviceId?: string; category?: string } | undefined>();

  const t = translations[currentLang] || translations.es;
  const isQuotePage = activeSection === 'cotizacion';

  useEffect(() => {
    const unsubscribe = subscribeToDatabase(() => {
      setProjects(getPortfolioProjects());
    });
    return unsubscribe;
  }, []);

  const handleNavigate = (sectionId: string) => {
    const wasQuotePage = activeSection === 'cotizacion';
    setActiveSection(sectionId);

    if (sectionId === 'cotizacion') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const scrollToTarget = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (wasQuotePage) {
      requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
    } else {
      scrollToTarget();
    }
  };

  const handleNavigateToQuote = (preset: { serviceId?: string; category?: string }) => {
    setQuotePreset(preset);
    handleNavigate('cotizacion');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">

      <Navbar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        currency={currency}
        onCurrencyChange={setCurrency}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        t={t}
      />

      <main className="flex-grow">
        {isQuotePage ? (
          <QuoteSection
            t={t}
            currency={currency}
            onNavigateToContact={() => handleNavigate('contacto')}
            onBack={() => handleNavigate('home')}
            preset={quotePreset}
          />
        ) : (
          <>
            <div id="home">
              <HeroSection
                t={t}
                onNavigateToProjects={() => handleNavigate('proyectos')}
                onNavigateToContact={() => handleNavigate('contacto')}
              />
            </div>

            <AboutSection t={t} onNavigateToContact={() => handleNavigate('contacto')} />

            <ServicesSection
              t={t}
              onNavigateToContact={() => handleNavigate('contacto')}
              onNavigateToQuote={(serviceId) => handleNavigateToQuote({ serviceId })}
            />

            <ProjectsSection
              projects={projects}
              currentLang={currentLang}
              t={t}
              onNavigateToQuote={(category) => handleNavigateToQuote({ category })}
            />

            <ContactSection t={t} />
          </>
        )}
      </main>

      <Footer
        t={t}
        onNavigate={handleNavigate}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      <CookieBanner
        onOpenPolicy={() => setLegalModalType('cookies')}
      />

      <WhatsAppWidget />
    </div>
  );
}
