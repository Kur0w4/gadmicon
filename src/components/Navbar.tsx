import React from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Currency, Language } from '../types';
import { Translations } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  currency: Currency;
  onCurrencyChange: (curr: Currency) => void;
  activeSection: string;
  onNavigate: (section: string) => void;
  t: Translations;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  currency,
  onCurrencyChange,
  activeSection,
  onNavigate,
  t,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'servicios', label: t.nav.services },
    { id: 'reservas', label: { es: 'Reservas', en: 'Bookings', fr: 'Réservations' }[currentLang] },
    { id: 'proyectos', label: t.nav.projects },
    { id: 'contacto', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo Brand */}
          <button
            type="button"
            id="brand-logo-btn"
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="group text-left cursor-pointer"
          >
            <BrandLogo size="md" />
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${isActive
                    ? 'bg-slate-950 text-white font-semibold'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100'
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Controls: Compact Currency + Language + CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Currency Selector */}
            <label htmlFor="curr-select" className="sr-only">Moneda</label>
            <select
              id="curr-select"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as Currency)}
              className="h-9 px-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none focus:border-red-600"
            >
              <option value="USD">USD</option>
              <option value="DOP">DOP</option>
            </select>

            {/* Language Selector */}
            <label htmlFor="lang-select" className="sr-only">Idioma</label>
            <div className="relative flex items-center">
              <Globe className="w-3.5 h-3.5 text-slate-400 absolute left-2 pointer-events-none" />
              <select
                id="lang-select"
                value={currentLang}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="h-9 pl-7 pr-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold uppercase text-slate-700 cursor-pointer focus:outline-none focus:border-red-600"
              >
                <option value="es">ES</option>
                <option value="en">EN</option>
                <option value="fr">FR</option>
              </select>
            </div>

            {/* Direct CTA */}
            <button
              type="button"
              id="navbar-cta-contact-btn"
              onClick={() => onNavigate('cotizacion')}
              className="px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs tracking-wide transition-colors cursor-pointer"
            >
              {t.nav.ctaContact}
            </button>
          </div>

          {/* Mobile menu hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-600 hover:text-slate-900 bg-white border border-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-md text-sm font-medium ${activeSection === item.id ? 'bg-red-50 text-red-700 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Controls */}
          <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-1 bg-white rounded p-1 border border-slate-200">
              {(['es', 'en', 'fr'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2.5 py-1 text-xs uppercase rounded ${currentLang === lang ? 'bg-red-50 text-red-700 font-bold border border-red-200' : 'text-slate-500'
                    }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-white rounded p-1 border border-slate-200 text-xs">
              <button
                onClick={() => onCurrencyChange('USD')}
                className={`px-2 py-1 rounded ${currency === 'USD' ? 'bg-red-50 text-red-700 font-semibold border border-red-200' : 'text-slate-500'}`}
              >
                USD
              </button>
              <button
                onClick={() => onCurrencyChange('DOP')}
                className={`px-2 py-1 rounded ${currency === 'DOP' ? 'bg-red-50 text-red-700 font-semibold border border-red-200' : 'text-slate-500'}`}
              >
                DOP
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                onNavigate('cotizacion');
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs tracking-wide transition-colors cursor-pointer"
            >
              {t.nav.ctaContact}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
