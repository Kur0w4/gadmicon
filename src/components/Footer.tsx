import React from 'react';
import { Translations } from '../i18n/translations';
import { LegalModalType } from './LegalModal';
import { OFFICE_ADDRESS, OFFICE_EMAIL, OFFICE_PHONE_DISPLAY, OFFICE_PHONE_TEL } from '../data/reservas';

interface FooterProps {
  t: Translations;
  onNavigate: (section: string) => void;
  onOpenLegal: (type: LegalModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigate, onOpenLegal }) => {
  const link = 'min-h-11 text-left hover:underline cursor-pointer';
  const nav = [
    ['nosotros', t.footer.aboutLink],
    ['servicios', t.nav.services],
    ['reservas', 'Reservas'],
    ['proyectos', t.nav.projects],
    ['contacto', t.footer.contactLink],
  ];
  const legal = [
    ['privacy', 'Política de privacidad'],
    ['terms', 'Términos y condiciones'],
    ['cookies', 'Política de cookies'],
    ['legal', 'Aviso legal y Ley 5038'],
  ] as const;

  return (
    <footer className="bg-slate-950 text-white px-5 pt-16 pb-8">
      <div className="max-w-6xl mx-auto">
        <p className="text-3xl font-semibold tracking-tight">Gadmicon</p>
        <p className="mt-4 max-w-md text-slate-300">{t.footer.tagline}</p>
        <div className="mt-12 grid sm:grid-cols-3 gap-8">
          <nav aria-label="Navegación del pie de página" className="flex flex-col items-start">
            {nav.map(([id, label]) => (
              <button key={id} type="button" className={link} onClick={() => onNavigate(id)}>
                {label}
              </button>
            ))}
          </nav>
          <div className="flex flex-col items-start">
            {legal.map(([id, label]) => (
              <button key={id} type="button" className={link} onClick={() => onOpenLegal(id)}>
                {label}
              </button>
            ))}
          </div>
          <address className="not-italic flex flex-col gap-3">
            <a href={`tel:${OFFICE_PHONE_TEL}`} className="text-xl font-semibold hover:underline">
              {OFFICE_PHONE_DISPLAY}
            </a>
            <a href={`mailto:${OFFICE_EMAIL}`} className="hover:underline">
              {OFFICE_EMAIL}
            </a>
            <span className="text-slate-300 text-sm leading-relaxed">
              {OFFICE_ADDRESS}
            </span>
          </address>
        </div>
        <p className="mt-12 text-sm text-slate-400">
          © {new Date().getFullYear()} GADMICON · Dependencia de Alero Real Estate, SRL. Ley 5038 de Condominios y Ley 172-13 de Protección de Datos.
        </p>
      </div>
    </footer>
  );
};
