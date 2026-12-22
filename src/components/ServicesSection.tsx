import React, { useState } from 'react';
import { Translations } from '../i18n/translations';
import { ServiceDetailModal, ServiceItem } from './ServiceDetailModal';

interface ServicesSectionProps {
  t: Translations;
  onNavigateToContact?: () => void;
  onNavigateToQuote?: (serviceId: string) => void;
}

// Map service IDs to local images and fallback Unsplash URLs
const SERVICE_IMAGES: Record<string, string> = {
  'gestion-integral':
    '/images/services/service_gestion_integral_1791104752657.webp',
  'mantenimiento-tecnico':
    '/images/services/service_mantenimiento_1791104773304.webp',
  'housekeeping-5star':
    '/images/services/service_housekeeping_1791104802539.webp',
  'renta-vacacional':
    '/images/services/service_renta_vacacional_1791104832844.webp',
  'auditoria-dgii':
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
  'tecnologia-supabase':
    'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&q=80',
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ t, onNavigateToContact, onNavigateToQuote }) => {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <section id="servicios" className="py-20 border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-slate-500 text-base sm:text-lg mt-3 max-w-2xl leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        <ul className="border-t border-slate-900">
          {t.services.items.map((item) => (
            <li key={item.id} className="border-b border-slate-300">
              <button type="button" onClick={() => setActiveService(item)} aria-haspopup="dialog"
                className="group w-full grid grid-cols-[5rem_1fr] md:grid-cols-[11rem_1fr_1.2fr] items-center gap-4 md:gap-8 py-5 text-left cursor-pointer hover:bg-slate-50">
                <img src={SERVICE_IMAGES[item.id]} alt="" loading="lazy" width={352} height={220} className="w-full aspect-[8/5] object-cover" />
                <h3 className="text-lg md:text-2xl font-semibold tracking-tight group-hover:text-red-700">{item.title}</h3>
                <p className="col-span-2 md:col-span-1 text-slate-600 leading-relaxed">{item.desc}</p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Modal View for Service Details */}
      <ServiceDetailModal
        service={activeService}
        imageUrl={activeService ? SERVICE_IMAGES[activeService.id] : ''}
        onClose={() => setActiveService(null)}
        onQuoteClick={(serviceId) => {
          setActiveService(null);
          if (onNavigateToQuote) onNavigateToQuote(serviceId);
        }}
        t={t}
      />
    </section>
  );
};
