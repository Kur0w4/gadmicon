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
import { TeamSection } from './components/TeamSection';
import { BookingCalendar } from './components/BookingCalendar';
import { Footer } from './components/Footer';
import { QuoteSection } from './components/QuoteSection';
import { LegalModal, CookieBanner, LegalModalType } from './components/LegalModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';

const VALID_PAGES = new Set([
  'home',
  'nosotros',
  'servicios',
  'equipo',
  'reservas',
  'proyectos',
  'contacto',
  'cotizacion',
]);

function readPageFromHash(): string {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw || raw === 'inicio') return 'home';
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [legalModalType, setLegalModalType] = useState<LegalModalType>(null);
  const [currentLang, setCurrentLang] = useState<Language>('es');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [activeSection, setActiveSection] = useState<string>(() => readPageFromHash());
  const [projects, setProjects] = useState<PortfolioProject[]>(getPortfolioProjects());
  const [quotePreset, setQuotePreset] = useState<{ serviceId?: string; category?: string } | undefined>();

  const t = translations[currentLang] || translations.es;

  useEffect(() => {
    const unsubscribe = subscribeToDatabase(() => {
      setProjects(getPortfolioProjects());
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setActiveSection(readPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = VALID_PAGES.has(sectionId) ? sectionId : 'home';
    setActiveSection(target);
    const nextHash = target === 'home' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToQuote = (preset: { serviceId?: string; category?: string }) => {
    setQuotePreset(preset);
    handleNavigate('cotizacion');
  };

  const renderPage = () => {
    switch (activeSection) {
      case 'nosotros':
        return <AboutSection t={t} onNavigateToContact={() => handleNavigate('contacto')} />;
      case 'servicios':
        return (
          <ServicesSection
            t={t}
            onNavigateToContact={() => handleNavigate('contacto')}
            onNavigateToQuote={(serviceId) => handleNavigateToQuote({ serviceId })}
          />
        );
      case 'reservas':
        return <BookingCalendar lang={currentLang} />;
      case 'proyectos':
        return (
          <ProjectsSection
            projects={projects}
            currentLang={currentLang}
            t={t}
            onNavigateToQuote={(category) => handleNavigateToQuote({ category })}
          />
        );
      case 'equipo':
      case 'contacto':
        return (
          <>
            <TeamSection lang={currentLang} />
            <ContactSection t={t} />
          </>
        );
      case 'cotizacion':
        return (
          <QuoteSection
            t={t}
            onNavigateToContact={() => handleNavigate('contacto')}
            onBack={() => handleNavigate('home')}
            preset={quotePreset}
          />
        );
      case 'home':
      default:
        return (
          <>
            <HeroSection
              t={t}
              onNavigateToProjects={() => handleNavigate('proyectos')}
              onNavigateToContact={() => handleNavigate('contacto')}
            />
            <AboutSection t={t} onNavigateToContact={() => handleNavigate('contacto')} />
            <ProjectsSection
              projects={projects}
              currentLang={currentLang}
              t={t}
              onNavigateToQuote={(category) => handleNavigateToQuote({ category })}
            />
            <ContactSection t={t} />
          </>
        );
    }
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
        {renderPage()}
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
