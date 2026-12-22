import React, { useState, useMemo } from 'react';
import { MapPin, Search } from 'lucide-react';
import { PortfolioProject, Language } from '../types';
import { Translations } from '../i18n/translations';
import { ProjectDetailModal } from './ProjectDetailModal';

interface ProjectsSectionProps {
  projects: PortfolioProject[];
  currentLang: Language;
  t: Translations;
  onNavigateToQuote?: (category: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  currentLang,
  t,
  onNavigateToQuote,
}) => {
  const [zoneQuery, setZoneQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<PortfolioProject | null>(null);

  const filteredProjects = useMemo(() => {
    const q = zoneQuery.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.location.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q)
    );
  }, [projects, zoneQuery]);

  return (
    <section id="proyectos" className="py-16 sm:py-24 bg-white relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-900 tracking-tight">
              {t.projects.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl leading-relaxed">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Zone Search */}
          <div className="w-full md:w-80">
            <label htmlFor="zone-search-input" className="sr-only">
              Buscar por zona
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="zone-search-input"
                type="search"
                value={zoneQuery}
                onChange={(e) => setZoneQuery(e.target.value)}
                placeholder="Buscar por zona (ej. Santiago)..."
                className="w-full min-h-11 pl-10 pr-4 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
              />
            </div>
          </div>
        </div>

        {/* Equal-sized cards */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center text-slate-600">
            No encontramos condominios en la zona «{zoneQuery}».
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveModalProject(proj)}
                aria-haspopup="dialog"
                className="group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-slate-950 text-left text-white cursor-pointer aspect-[16/10] w-full"
              >
                <img
                  src={proj.main_image_url}
                  alt={proj.title}
                  loading="lazy"
                  className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                <div className="p-6 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>{proj.location}</span>
                  </p>
                  <h3 className="text-2xl font-semibold tracking-tight">{proj.title}</h3>
                  <p className="text-sm text-slate-200 line-clamp-2 max-w-xl">
                    {currentLang === 'en'
                      ? proj.description_en
                      : currentLang === 'fr'
                      ? proj.description_fr
                      : proj.description_es}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {activeModalProject && (
        <ProjectDetailModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
          onNavigateToQuote={onNavigateToQuote}
          currentLang={currentLang}
          t={t}
        />
      )}
    </section>
  );
};
