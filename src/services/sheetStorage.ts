import { BookingRecord, INITIAL_BOOKINGS } from '../data/reservas';

const BOOKINGS_STORAGE_KEY = 'gadmicon_reservas_excel_v1';
const LEADS_STORAGE_KEY = 'gadmicon_solicitudes_excel_v1';

// URL opcional de Google Apps Script Web App conectada a una hoja de cálculo (compatible con AppSheet).
// Configurar en .env como VITE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
const SHEETS_WEBHOOK_URL =
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_SHEETS_WEBHOOK_URL) || '';

export interface LeadRecord {
  id: string;
  createdAt: string;
  type: 'cotizacion' | 'contacto';
  name: string;
  email: string;
  phone: string;
  project: string;
  message: string;
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // localStorage no disponible
  }
}

async function postToSheet(sheetName: 'Reservas' | 'Solicitudes', row: Record<string, string | number>): Promise<boolean> {
  if (!SHEETS_WEBHOOK_URL) return false;
  try {
    await fetch(SHEETS_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sheet: sheetName, row }),
    });
    return true;
  } catch {
    return false;
  }
}

export function getBookings(): BookingRecord[] {
  return safeRead<BookingRecord[]>(BOOKINGS_STORAGE_KEY, INITIAL_BOOKINGS);
}

export async function saveBooking(booking: Omit<BookingRecord, 'id' | 'createdAt' | 'status'>): Promise<BookingRecord> {
  const record: BookingRecord = {
    ...booking,
    id: `RES-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'pendiente',
  };

  const current = getBookings();
  safeWrite(BOOKINGS_STORAGE_KEY, [record, ...current]);

  await postToSheet('Reservas', {
    ID: record.id,
    FechaRegistro: record.createdAt,
    Proyecto: record.projectName,
    Area: record.areaName,
    FechaReserva: record.date,
    Horario: record.slot,
    Residente: record.residentName,
    Apartamento: record.apartment,
    TipoActividad: record.activityType,
    Correo: record.email,
    Celular: record.phone,
    Asistentes: record.guests,
    Estado: record.status,
  });

  return record;
}

export async function saveLead(lead: Omit<LeadRecord, 'id' | 'createdAt'>): Promise<LeadRecord> {
  const record: LeadRecord = {
    ...lead,
    id: `SOL-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };

  const current = safeRead<LeadRecord[]>(LEADS_STORAGE_KEY, []);
  safeWrite(LEADS_STORAGE_KEY, [record, ...current]);

  await postToSheet('Solicitudes', {
    ID: record.id,
    Fecha: record.createdAt,
    Tipo: record.type,
    Nombre: record.name,
    Correo: record.email,
    Telefono: record.phone,
    Proyecto: record.project,
    Mensaje: record.message,
  });

  return record;
}

function escapeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  if (/[",\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportBookingsToCsv(): void {
  const rows = getBookings();
  const headers = [
    'ID',
    'Fecha de registro',
    'Proyecto',
    'Área social',
    'Fecha reserva',
    'Horario',
    'Nombre completo',
    'Apartamento',
    'Tipo de actividad',
    'Correo',
    'Celular',
    'Asistentes',
    'Estado',
  ];

  const lines = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.id,
        r.createdAt,
        r.projectName,
        r.areaName,
        r.date,
        r.slot,
        r.residentName,
        r.apartment,
        r.activityType,
        r.email,
        r.phone,
        r.guests,
        r.status,
      ]
        .map(escapeCsvCell)
        .join(',')
    ),
  ];

  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gadmicon-reservas-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
