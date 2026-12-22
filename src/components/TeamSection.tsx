import React from 'react';
import { Language } from '../types';

const TEAM: { name: string; photo: string; role: Record<Language, string> }[] = [
  {
    name: 'Ingeniero Alberto Quezada',
    photo: '/images/equipo/alberto.png',
    role: {
      es: 'Administración y dirección',
      en: 'Management and direction',
      fr: 'Administration et direction',
    },
  },
  {
    name: 'Viceleana Molina',
    photo: '/images/equipo/asistente.png',
    role: {
      es: 'Asistente administrativa',
      en: 'Administrative assistant',
      fr: 'Assistante administrative',
    },
  },
];

const TITLE = {
  es: 'Quién atiende tu condominio',
  en: 'Who looks after your building',
  fr: 'Qui s’occupe de votre immeuble',
};

export const TeamSection: React.FC<{ lang: Language }> = ({ lang }) => (
  <section id="equipo" className="bg-slate-50 py-16 sm:py-24">
    <div className="max-w-5xl mx-auto px-5">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 mb-10">
        {TITLE[lang]}
      </h1>
      <ul className="grid sm:grid-cols-2 gap-8">
        {TEAM.map((person) => (
          <li key={person.name} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <img
              src={person.photo}
              alt={`${person.name} — ${person.role[lang]}`}
              loading="lazy"
              width={480}
              height={600}
              className="w-full aspect-[4/5] object-cover object-top"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold text-slate-900">{person.name}</h2>
              <p className="text-slate-600 mt-1">{person.role[lang]}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
