export interface ManagedProject {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  areas: { id: string; name: string; capacity: number; description: string }[];
  apartments: string[];
}

export const OFFICE_PHONE_DISPLAY = '809-799-0916';
export const OFFICE_PHONE_TEL = '+18097990916';
export const OFFICE_WHATSAPP = '18097990916';
export const OFFICE_EMAIL = 'gadmicon@gmail.com';
export const OFFICE_ADDRESS =
  'Calle Gral. Eusebio Manzueta No. F-23, Módulo B, Los Jardines Metropolitanos, Santiago, Rep. Dominicana';

export const TIME_SLOTS = [
  { id: '09:00-13:00', label: '09:00 – 13:00' },
  { id: '14:00-18:00', label: '14:00 – 18:00' },
  { id: '18:00-22:00', label: '18:00 – 22:00' },
];

export const ACTIVITY_TYPES = [
  'Reunión familiar',
  'Cumpleaños',
  'Celebración privada',
  'Encuentro vecinal',
  'Otro',
];

export const MANAGED_PROJECTS: ManagedProject[] = [
  {
    id: 'yojas-residences',
    name: 'Yojas Residences',
    subtitle: 'Santiago, República Dominicana',
    image: '/images/proyectos/yojas-1.jpeg',
    areas: [
      {
        id: 'area-social',
        name: 'Área social',
        capacity: 35,
        description: 'Espacio para reuniones, celebraciones y encuentros entre residentes.',
      },
      {
        id: 'terraza',
        name: 'Terraza común',
        capacity: 25,
        description: 'Área al aire libre para compartir en familia o con invitados.',
      },
    ],
    apartments: [
      'A-101', 'A-102', 'A-201', 'A-202', 'A-301', 'A-302', 'A-401', 'A-402',
      'B-101', 'B-102', 'B-201', 'B-202', 'B-301', 'B-302', 'B-401', 'B-402',
    ],
  },
  {
    id: 'residencial-don-candido',
    name: 'Residencial Don Cándido',
    subtitle: 'Santiago, República Dominicana',
    image: '/images/proyectos/don-candido-piscina-1.jpeg',
    areas: [
      {
        id: 'piscina',
        name: 'Área de piscina',
        capacity: 40,
        description: 'Piscina y área de descanso para actividades recreativas.',
      },
      {
        id: 'gazebo-social',
        name: 'Gazebo / Área social',
        capacity: 40,
        description: 'Espacio techado ideal para celebraciones y reuniones familiares.',
      },
    ],
    apartments: [
      '1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B',
      '5A', '5B', '6A', '6B', '7A', '7B', '8A', '8B',
    ],
  },
];

export interface BookingRecord {
  id: string;
  createdAt: string;
  projectId: string;
  projectName: string;
  areaId: string;
  areaName: string;
  date: string; // YYYY-MM-DD
  slot: string;
  residentName: string;
  apartment: string;
  activityType: string;
  email: string;
  phone: string;
  guests: number;
  status: 'pendiente' | 'confirmada';
}

export const INITIAL_BOOKINGS: BookingRecord[] = [];
