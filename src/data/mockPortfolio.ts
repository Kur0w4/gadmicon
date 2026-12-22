import { PortfolioProject } from '../types';

export const initialProjects: PortfolioProject[] = [
  {
    id: 'yojas-residences',
    title: 'Yojas Residences',
    location: 'Santiago, República Dominicana',
    category: 'residence',
    units_count: 1,
    year_completed: 2025,
    featured: true,
    services_provided: [
      'Administración integral del condominio',
      'Control y cobranza de cuota de mantenimiento',
      'Mantenimiento preventivo de áreas comunes',
      'Supervisión de personal y seguridad',
      'Gestión de reservas de áreas sociales',
    ],
    created_at: '2025-01-01T10:00:00.000Z',
    main_image_url: '/images/proyectos/yojas-1.jpeg',
    gallery_urls: [
      '/images/proyectos/yojas-1.jpeg',
      '/images/proyectos/yojas-2.jpeg',
    ],
    description_es:
      'Residencial gestionado por GADMICON con administración transparente, control de cuotas, mantenimiento de áreas comunes y atención directa a los propietarios.',
    description_en:
      'Residential complex managed by GADMICON featuring transparent administration, fee control, common area maintenance, and direct owner support.',
    description_fr:
      'Résidence gérée par GADMICON avec administration transparente, suivi des charges, entretien des espaces communs et accompagnement direct des propriétaires.',
  },
  {
    id: 'residencial-don-candido',
    title: 'Residencial Don Cándido',
    location: 'Santiago, República Dominicana',
    category: 'residence',
    units_count: 1,
    year_completed: 2025,
    featured: true,
    services_provided: [
      'Administración integral y aplicación del régimen de condominio',
      'Mantenimiento de piscina, entrada y áreas verdes',
      'Control y registro de visitantes y seguridad',
      'Control de cobranza y portal de facturación',
      'Gestión de reservas del área social y piscina',
    ],
    created_at: '2025-01-02T10:00:00.000Z',
    main_image_url: '/images/proyectos/don-candido-entrada-1.jpeg',
    gallery_urls: [
      '/images/proyectos/don-candido-entrada-1.jpeg',
      '/images/proyectos/don-candido-entrada-2.jpeg',
      '/images/proyectos/don-candido-piscina-1.jpeg',
      '/images/proyectos/don-candido-piscina-2.jpeg',
    ],
    description_es:
      'Residencial con áreas comunes y piscina administrado por GADMICON, enfocado en la conservación de la infraestructura, seguridad y buena convivencia.',
    description_en:
      'Residential community with common areas and pool managed by GADMICON, focused on infrastructure care, security, and harmonious living.',
    description_fr:
      'Résidence avec espaces communs et piscine gérée par GADMICON, axée sur la préservation des infrastructures, la sécurité et la bonne cohabitation.',
  },
];
