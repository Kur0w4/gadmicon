import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { PortfolioProject, Language } from '../types';
import { Translations } from '../i18n/translations';

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onNavigateToQuote?: (category: string) => void;
  currentLang: Language;
  t: Translations;
}

const DEFAULT_SERVICES_BY_CATEGORY: Record<string, string[]> = {
  torre: [
    'Administración Contable y Cobranzas Mensuales',
    'Mantenimiento Técnico de Planta Eléctrica y Bombas',
    'Conserjería 24/7 y Control de Acceso Riguroso',
    'Cumplimiento Legal y Asambleas Ordinarias (Ley 5038)'
  ],
  villa: [
    'Gestión Operativa de Renta Corta y Estadías',
    'Supervisión de Muelle Privado, Piscina y Jardines',
    'Mantenimiento Técnico Preventivo Continuo',
    'Rendición Contable Mensual y Reportes al Propietario'
  ],
  penthouse: [
    'Mantenimiento de Climatización Central y Bombas de Alta Presión',
    'Supervisión de Helipuerto y Accesos Exclusivos',
    'Protocolo de Seguridad Discreta y Conserjería Premium',
    'Auditoría de Gastos Comunes y Gestión de Proveedores'
  ],
  residence: [
    'Protocolos de Convivencia y Registro de Huéspedes',
    'Mantenimiento de Cisternas e Infraestructura Costera',
    'Housekeeping Especializado y Cuidado de Áreas Verdes',
    'Canal Continuo de Atención Directa a Propietarios'
  ]
};

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onNavigateToQuote,
  currentLang,
  t,
}) => {
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);

  useEffect(() => {
    if (!project) return;
    setActivePhotoIdx(0);

  }, [project]);

  if (!project) return null;

  const photos = project.gallery_urls?.length > 0 ? project.gallery_urls : [project.main_image_url];

  const localizedDesc = 
    currentLang === 'en'
      ? project.description_en
      : currentLang === 'fr'
      ? project.description_fr
      : project.description_es;

  const servicesList = 
    project.services_provided && project.services_provided.length > 0
      ? project.services_provided
      : (DEFAULT_SERVICES_BY_CATEGORY[project.category] || DEFAULT_SERVICES_BY_CATEGORY.torre);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${project.title}, ${project.location}`
  )}`;

  return (
    <Modal title={project.title} onClose={onClose} closeLabel={t.projects.modalClose}
      media={<>
        <img src={photos[activePhotoIdx]} alt={`${project.title}, ${activePhotoIdx + 1}`} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/gadmicon_hero_building.webp'; }} />
        {photos.length > 1 && (
          <div className="absolute inset-x-0 bottom-0 flex gap-2 overflow-x-auto bg-slate-950/60 p-3">
            {photos.map((url, idx) => (
              <button key={url} type="button" onClick={() => setActivePhotoIdx(idx)} aria-pressed={activePhotoIdx === idx} aria-label={`${idx + 1} / ${photos.length}`}
                className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 cursor-pointer ${activePhotoIdx === idx ? 'border-white' : 'border-transparent opacity-60'}`}>
                <img src={url} alt="" />
              </button>
            ))}
          </div>
        )}
      </>}
      actions={<>
        {onNavigateToQuote && (
          <button type="button" onClick={() => { onClose(); onNavigateToQuote(project.category); }} className="min-h-12 px-7 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer">{t.projects.quoteProject}</button>
        )}
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{t.projects.viewOnMap}</a>
      </>}>
      <p className="text-slate-900">{project.location}. {project.units_count ?? 1} {project.units_count === 1 ? t.projects.unitSingular : t.projects.unitPlural}.</p>
      <p>{localizedDesc}</p>
      <section>
        <h3 className="mb-2 font-semibold text-slate-900">{t.projects.servicesTitle}</h3>
        <ul className="divide-y divide-slate-200">
          {servicesList.map((srv) => <li key={srv} className="py-3">{srv}</li>)}
        </ul>
      </section>
    </Modal>
  );
};
