import React from 'react';
import { Modal } from './Modal';
import { Translations } from '../i18n/translations';

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  details?: {
    scope: string[];
    benefit: string;
    modality: string;
  };
}

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  imageUrl: string;
  onClose: () => void;
  onQuoteClick: (serviceId: string) => void;
  t: Translations;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  imageUrl,
  onClose,
  onQuoteClick,
  t,
}) => {
  if (!service) return null;

  return (
    <Modal title={service.title} onClose={onClose} closeLabel={t.services.modalClose}
      media={<img src={imageUrl} alt="" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/gadmicon_hero_building.webp'; }} />}
      actions={<button type="button" onClick={() => onQuoteClick(service.id)} className="min-h-12 px-7 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer">{t.services.modalCta}</button>}>
      <p className="text-lg text-slate-900">{service.desc}</p>
      {service.details && (
        <>
          <section>
            <h3 className="mb-2 font-semibold text-slate-900">{t.services.scopeTitle}</h3>
            <ul className="divide-y divide-slate-200">
              {service.details.scope.map((item) => <li key={item} className="py-3">{item}</li>)}
            </ul>
          </section>
          <dl className="grid sm:grid-cols-2 gap-6 rounded-3xl bg-slate-50 p-6">
            {[[t.services.benefitTitle, service.details.benefit], [t.services.modalityTitle, service.details.modality]].map(([term, value]) => (
              <div key={term}><dt className="font-semibold text-slate-900">{term}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </>
      )}
    </Modal>
  );
};
