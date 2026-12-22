import React, { useState, useMemo } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';
import { Language } from '../types';
import {
  ACTIVITY_TYPES,
  BookingRecord,
  MANAGED_PROJECTS,
  OFFICE_WHATSAPP,
  TIME_SLOTS,
} from '../data/reservas';
import { getBookings, saveBooking } from '../services/sheetStorage';

const COPY: Record<
  Language,
  {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Sub: string;
    step2Title: string;
    step3Title: string;
    areaLabel: string;
    selectProjectFirst: string;
    selectProjectHint: string;
    chooseProjectBtn: string;
    available: string;
    unavailable: string;
    selected: string;
    windowNote: string;
    today: string;
    prev: string;
    next: string;
    capacityPrefix: string;
    people: string;
    slotsTitle: string;
    pickDateFirst: string;
    pickDateHint: string;
    nameLabel: string;
    namePlaceholder: string;
    aptLabel: string;
    aptPlaceholder: string;
    activityLabel: string;
    activityPlaceholder: string;
    emailLabel: string;
    phoneLabel: string;
    guestsLabel: string;
    termsLabel: string;
    submitBtn: string;
    exportBtn: string;
    successTitle: string;
    successBody: string;
    notifyWaBtn: string;
    newBookingBtn: string;
    privacyNote: string;
  }
> = {
  es: {
    title: 'Reserva de áreas sociales',
    subtitle: 'Elige tu residencial, verifica la disponibilidad y envía tu solicitud en pocos pasos.',
    step1Title: '1. ¿Dónde vives?',
    step1Sub: 'Selecciona tu proyecto para comenzar',
    step2Title: '2. Área social y fecha',
    step3Title: '3. Horario y datos del residente',
    areaLabel: 'Área social',
    selectProjectFirst: 'Selecciona tu proyecto',
    selectProjectHint: 'Elige Yojas Residences o Residencial Don Cándido para ver los espacios y su disponibilidad.',
    chooseProjectBtn: 'Elegir mi proyecto',
    available: 'Disponible',
    unavailable: 'Sin disponibilidad',
    selected: 'Tu selección',
    windowNote: 'Puedes reservar desde mañana y hasta 180 días antes.',
    today: 'Hoy',
    prev: 'Mes anterior',
    next: 'Mes siguiente',
    capacityPrefix: 'Aforo:',
    people: 'personas',
    slotsTitle: 'Horarios disponibles',
    pickDateFirst: 'Elige una fecha',
    pickDateHint: 'Selecciona un día disponible del calendario.',
    nameLabel: 'Nombre completo',
    namePlaceholder: 'Como aparece en tu documento',
    aptLabel: 'Apartamento',
    aptPlaceholder: 'Elige tu apartamento',
    activityLabel: 'Tipo de actividad',
    activityPlaceholder: 'Elige el tipo de actividad',
    emailLabel: 'Correo electrónico',
    phoneLabel: 'Celular',
    guestsLabel: 'Cantidad de asistentes',
    termsLabel: 'Acepto las normas de uso y autorizo el tratamiento de mis datos para gestionar esta reserva.',
    submitBtn: 'Confirmar reserva',
    exportBtn: 'Exportar registro (Excel / CSV)',
    successTitle: 'Solicitud de reserva registrada',
    successBody: 'Tu reserva quedó guardada en el registro. Para agilizar la confirmación, puedes enviarla también por WhatsApp a la administración.',
    notifyWaBtn: 'Enviar confirmación por WhatsApp',
    newBookingBtn: 'Hacer otra reserva',
    privacyNote: 'Tus datos son privados y solo se utilizan para gestionar tu reserva.',
  },
  en: {
    title: 'Social area booking',
    subtitle: 'Select your residential complex, check availability, and submit your request in a few steps.',
    step1Title: '1. Where do you live?',
    step1Sub: 'Select your project to begin',
    step2Title: '2. Social area and date',
    step3Title: '3. Time slot and resident details',
    areaLabel: 'Social area',
    selectProjectFirst: 'Select your project',
    selectProjectHint: 'Choose Yojas Residences or Residencial Don Cándido to view available spaces.',
    chooseProjectBtn: 'Choose my project',
    available: 'Available',
    unavailable: 'Unavailable',
    selected: 'Selected',
    windowNote: 'You can book starting tomorrow and up to 180 days in advance.',
    today: 'Today',
    prev: 'Previous month',
    next: 'Next month',
    capacityPrefix: 'Capacity:',
    people: 'people',
    slotsTitle: 'Available time slots',
    pickDateFirst: 'Pick a date',
    pickDateHint: 'Select an available day on the calendar.',
    nameLabel: 'Full name',
    namePlaceholder: 'As shown on your ID',
    aptLabel: 'Apartment',
    aptPlaceholder: 'Choose your apartment',
    activityLabel: 'Activity type',
    activityPlaceholder: 'Choose activity type',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    guestsLabel: 'Number of guests',
    termsLabel: 'I accept the usage rules and authorize processing of my data to manage this booking.',
    submitBtn: 'Confirm booking',
    exportBtn: 'Export log (Excel / CSV)',
    successTitle: 'Booking request saved',
    successBody: 'Your booking was saved. You can also send it via WhatsApp to management for faster confirmation.',
    notifyWaBtn: 'Send confirmation on WhatsApp',
    newBookingBtn: 'Make another booking',
    privacyNote: 'Your data is private and used only to manage your booking.',
  },
  fr: {
    title: 'Réservation des espaces communs',
    subtitle: 'Choisissez votre résidence, vérifiez les disponibilités et envoyez votre demande en quelques étapes.',
    step1Title: '1. Où habitez-vous ?',
    step1Sub: 'Sélectionnez votre projet pour commencer',
    step2Title: '2. Espace commun et date',
    step3Title: '3. Horaire et coordonnées du résident',
    areaLabel: 'Espace commun',
    selectProjectFirst: 'Sélectionnez votre projet',
    selectProjectHint: 'Choisissez Yojas Residences ou Residencial Don Cándido pour voir les disponibilités.',
    chooseProjectBtn: 'Choisir mon projet',
    available: 'Disponible',
    unavailable: 'Indisponible',
    selected: 'Votre sélection',
    windowNote: 'Vous pouvez réserver à partir de demain et jusqu’à 180 jours à l’avance.',
    today: 'Aujourd’hui',
    prev: 'Mois précédent',
    next: 'Mois suivant',
    capacityPrefix: 'Capacité :',
    people: 'personnes',
    slotsTitle: 'Horaires disponibles',
    pickDateFirst: 'Choisissez une date',
    pickDateHint: 'Sélectionnez un jour disponible sur le calendrier.',
    nameLabel: 'Nom complet',
    namePlaceholder: 'Tel qu’indiqué sur votre pièce d’identité',
    aptLabel: 'Appartement',
    aptPlaceholder: 'Choisissez votre appartement',
    activityLabel: 'Type d’activité',
    activityPlaceholder: 'Choisissez le type d’activité',
    emailLabel: 'Courriel',
    phoneLabel: 'Téléphone',
    guestsLabel: 'Nombre d’invités',
    termsLabel: 'J’accepte les règles d’utilisation et j’autorise le traitement de mes données pour cette réservation.',
    submitBtn: 'Confirmer la réservation',
    exportBtn: 'Exporter (Excel / CSV)',
    successTitle: 'Demande de réservation enregistrée',
    successBody: 'Votre réservation a été enregistrée. Vous pouvez aussi la transmettre sur WhatsApp à l’administration.',
    notifyWaBtn: 'Envoyer confirmation sur WhatsApp',
    newBookingBtn: 'Faire une autre réservation',
    privacyNote: 'Vos données sont privées et utilisées uniquement pour gérer votre réservation.',
  },
};

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const BookingCalendar: React.FC<{ lang: Language }> = ({ lang }) => {
  const c = COPY[lang];
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const tomorrow = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return d;
  }, [today]);
  const maxDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 180);
    return d;
  }, [today]);

  const [bookings, setBookings] = useState<BookingRecord[]>(() => getBookings());
  const [projectId, setProjectId] = useState<string>('');
  const [areaId, setAreaId] = useState<string>('');
  const [monthOffset, setMonthOffset] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  const [residentName, setResidentName] = useState('');
  const [apartment, setApartment] = useState('');
  const [activityType, setActivityType] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState<number>(1);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedRecord, setSavedRecord] = useState<BookingRecord | null>(null);

  const project = MANAGED_PROJECTS.find((p) => p.id === projectId);
  const area = project?.areas.find((a) => a.id === areaId) ?? project?.areas[0];

  const monthDate = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const leadingBlanks = (monthDate.getDay() + 6) % 7; // lunes
  const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();

  const handleSelectProject = (id: string) => {
    const chosen = MANAGED_PROJECTS.find((p) => p.id === id);
    setProjectId(id);
    setAreaId(chosen?.areas[0]?.id ?? '');
    setSelectedDate('');
    setSelectedSlot('');
    setApartment('');
    setSavedRecord(null);
  };

  const isSlotTaken = (date: string, slotId: string) => {
    if (!project || !area) return false;
    return bookings.some(
      (b) => b.projectId === project.id && b.areaId === area.id && b.date === date && b.slot === slotId
    );
  };

  const isDayFullyBooked = (date: string) => {
    if (!project || !area) return false;
    return TIME_SLOTS.every((s) => isSlotTaken(date, s.id));
  };

  const canSubmit =
    Boolean(project && area && selectedDate && selectedSlot && residentName.trim() && apartment && activityType && email.trim() && phone.trim() && acceptedTerms) &&
    !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !project || !area) return;
    setSubmitting(true);
    const record = await saveBooking({
      projectId: project.id,
      projectName: project.name,
      areaId: area.id,
      areaName: area.name,
      date: selectedDate,
      slot: selectedSlot,
      residentName: residentName.trim(),
      apartment,
      activityType,
      email: email.trim(),
      phone: phone.trim(),
      guests: Math.max(1, Math.min(area.capacity, Number(guests) || 1)),
    });
    setBookings(getBookings());
    setSavedRecord(record);
    setSubmitting(false);
  };

  const resetForm = () => {
    setSelectedDate('');
    setSelectedSlot('');
    setResidentName('');
    setApartment('');
    setActivityType('');
    setEmail('');
    setPhone('');
    setGuests(1);
    setAcceptedTerms(false);
    setSavedRecord(null);
  };

  const waUrl = savedRecord
    ? `https://wa.me/${OFFICE_WHATSAPP}?text=${encodeURIComponent(
        `Hola, acabo de registrar una solicitud de reserva (${savedRecord.id}):\n` +
          `• Proyecto: ${savedRecord.projectName}\n` +
          `• Área: ${savedRecord.areaName}\n` +
          `• Fecha: ${savedRecord.date}\n` +
          `• Horario: ${savedRecord.slot}\n` +
          `• Residente: ${savedRecord.residentName} (Apto. ${savedRecord.apartment})\n` +
          `• Actividad: ${savedRecord.activityType} (${savedRecord.guests} personas)\n` +
          `• Contacto: ${savedRecord.phone} / ${savedRecord.email}`
      )}`
    : '';

  const formatDate = (d: Date, options: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString(lang, options);

  const inputClass =
    'mt-1 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600';

  return (
    <section id="reservas" className="py-14 sm:py-20 bg-slate-50 min-h-[calc(100vh-5rem)]">
      <div className="max-w-6xl mx-auto px-5 space-y-12">
        <header className="border-b border-slate-200 pb-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              {c.title}
            </h1>
            <p className="mt-2 text-slate-600 leading-relaxed">{c.subtitle}</p>
          </div>
        </header>

        {/* Paso 1: Selección de proyecto */}
        <div id="paso-proyecto" className="space-y-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="text-xl font-semibold text-slate-900">{c.step1Title}</h2>
            <p className="text-sm text-slate-600">{c.step1Sub}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {MANAGED_PROJECTS.map((proj) => {
              const isSelected = projectId === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleSelectProject(proj.id)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl overflow-hidden border-2 bg-white transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-red-600'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div className="aspect-[16/9] w-full bg-slate-200 overflow-hidden">
                    <img
                      src={proj.image}
                      alt={proj.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{proj.name}</h3>
                      <p className="text-sm text-slate-600 mt-0.5">{proj.subtitle}</p>
                    </div>
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-600 text-white shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pasos 2 y 3 */}
        <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8 items-start">
          {/* Paso 2: Área social y calendario */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">{c.step2Title}</h2>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-800">
                {c.areaLabel}
                <select
                  className={inputClass}
                  value={area?.id ?? ''}
                  disabled={!project}
                  onChange={(e) => {
                    setAreaId(e.target.value);
                    setSelectedDate('');
                    setSelectedSlot('');
                  }}
                >
                  {!project ? (
                    <option value="">{c.selectProjectFirst}</option>
                  ) : (
                    project.areas.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))
                  )}
                </select>
              </label>

              {area && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                  <span>{area.description}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                    <Users className="w-4 h-4 text-red-600" />
                    {c.capacityPrefix} {area.capacity} {c.people}
                  </span>
                </div>
              )}
            </div>

            <div className="relative rounded-2xl bg-white border border-slate-200 p-4 sm:p-6">
              {!project && (
                <div className="absolute inset-0 z-10 rounded-2xl bg-white/95 flex flex-col items-center justify-center text-center p-6">
                  <CalendarDays className="w-10 h-10 text-slate-400 mb-3" />
                  <h3 className="text-lg font-semibold text-slate-900">{c.selectProjectFirst}</h3>
                  <p className="text-sm text-slate-600 max-w-sm mt-1">{c.selectProjectHint}</p>
                  <button
                    type="button"
                    onClick={() => document.getElementById('paso-proyecto')?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-4 min-h-11 px-5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
                  >
                    {c.chooseProjectBtn}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <h3 aria-live="polite" className="text-base sm:text-lg font-semibold text-slate-900 first-letter:uppercase">
                  {formatDate(monthDate, { month: 'long', year: 'numeric' })}
                </h3>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMonthOffset(0)}
                    disabled={monthOffset === 0}
                    className="min-h-10 px-3 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  >
                    {c.today}
                  </button>
                  <button
                    type="button"
                    aria-label={c.prev}
                    disabled={monthOffset === 0}
                    onClick={() => setMonthOffset((m) => Math.max(0, m - 1))}
                    className="size-10 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label={c.next}
                    disabled={monthOffset >= 6}
                    onClick={() => setMonthOffset((m) => Math.min(6, m + 1))}
                    className="size-10 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 disabled:opacity-30 cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-1">
                {Array.from({ length: 7 }, (_, i) => (
                  <span key={i} aria-hidden="true" className="text-xs font-medium uppercase text-slate-500 py-1">
                    {formatDate(new Date(2024, 0, 1 + i), { weekday: 'short' })}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: leadingBlanks }, (_, i) => (
                  <span key={`b-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const dayDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), i + 1);
                  const iso = toIsoDate(dayDate);
                  const outOfWindow = dayDate < tomorrow || dayDate > maxDate;
                  const full = !outOfWindow && isDayFullyBooked(iso);
                  const isSelected = selectedDate === iso;
                  const disabled = !project || outOfWindow || full;

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={disabled}
                      aria-pressed={isSelected}
                      aria-label={`${formatDate(dayDate, { day: 'numeric', month: 'long' })}${
                        outOfWindow ? '' : full ? `, ${c.unavailable}` : `, ${c.available}`
                      }`}
                      onClick={() => {
                        setSelectedDate(iso);
                        setSelectedSlot('');
                      }}
                      className={`min-h-12 sm:min-h-14 rounded-lg border text-sm tabular-nums flex flex-col items-center justify-center gap-0.5 transition-colors ${
                        isSelected
                          ? 'bg-red-600 border-red-600 text-white font-semibold cursor-pointer'
                          : outOfWindow
                          ? 'border-transparent text-slate-300 cursor-default'
                          : full
                          ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                          : 'border-slate-200 text-slate-900 hover:border-red-600 cursor-pointer'
                      }`}
                    >
                      <span>{i + 1}</span>
                      {!outOfWindow && (
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-white' : full ? 'bg-red-400' : 'bg-emerald-600'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  {c.available}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  {c.unavailable}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-600" />
                  {c.selected}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500">{c.windowNote}</p>
          </div>

          {/* Paso 3: Horario y formulario */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6">
            {savedRecord ? (
              <div className="py-6 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-semibold text-slate-900">{c.successTitle}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{c.successBody}</p>
                <dl className="bg-slate-50 rounded-xl p-4 text-sm space-y-1.5 border border-slate-200">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Código:</dt>
                    <dd className="font-semibold text-slate-900">{savedRecord.id}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Proyecto:</dt>
                    <dd className="font-medium text-slate-900">{savedRecord.projectName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Área:</dt>
                    <dd className="font-medium text-slate-900">{savedRecord.areaName}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Fecha:</dt>
                    <dd className="font-medium text-slate-900">{savedRecord.date}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Horario:</dt>
                    <dd className="font-medium text-slate-900">{savedRecord.slot}</dd>
                  </div>
                </dl>
                <div className="flex flex-col gap-2 pt-2">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-12 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm flex items-center justify-center"
                  >
                    {c.notifyWaBtn}
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full min-h-11 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 font-medium text-sm cursor-pointer"
                  >
                    {c.newBookingBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{c.step3Title}</h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {selectedDate
                      ? formatDate(new Date(`${selectedDate}T00:00:00`), {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      : c.pickDateFirst}
                  </p>
                </div>

                {/* Horarios */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-800 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-500" />
                    {c.slotsTitle}
                  </p>
                  <div className="grid gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const taken = selectedDate ? isSlotTaken(selectedDate, slot.id) : false;
                      const active = selectedSlot === slot.id;
                      const disabled = !selectedDate || taken;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          disabled={disabled}
                          aria-pressed={active}
                          onClick={() => setSelectedSlot(slot.id)}
                          className={`min-h-11 px-4 rounded-lg border text-left text-sm font-medium tabular-nums transition-colors ${
                            active
                              ? 'bg-red-600 border-red-600 text-white cursor-pointer'
                              : disabled
                              ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                              : 'border-slate-300 text-slate-800 hover:border-red-600 cursor-pointer'
                          }`}
                        >
                          {slot.label}
                          {taken && ` (${c.unavailable})`}
                        </button>
                      );
                    })}
                  </div>
                  {!selectedDate && <p className="text-xs text-slate-500">{c.pickDateHint}</p>}
                </div>

                {/* Datos del residente */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <label className="block text-sm font-medium text-slate-800">
                    {c.nameLabel}
                    <input
                      type="text"
                      required
                      value={residentName}
                      onChange={(e) => setResidentName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      className={inputClass}
                    />
                  </label>

                  <label className="block text-sm font-medium text-slate-800">
                    {c.aptLabel}
                    <select
                      required
                      value={apartment}
                      disabled={!project}
                      onChange={(e) => setApartment(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">{c.aptPlaceholder}</option>
                      {project?.apartments.map((apt) => (
                        <option key={apt} value={apt}>
                          {apt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium text-slate-800">
                    {c.activityLabel}
                    <select
                      required
                      value={activityType}
                      onChange={(e) => setActivityType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">{c.activityPlaceholder}</option>
                      {ACTIVITY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium text-slate-800">
                    {c.emailLabel}
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className={inputClass}
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block text-sm font-medium text-slate-800">
                      {c.phoneLabel}
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="809-000-0000"
                        className={inputClass}
                      />
                    </label>
                    <label className="block text-sm font-medium text-slate-800">
                      {c.guestsLabel}
                      <input
                        type="number"
                        min={1}
                        max={area?.capacity ?? 40}
                        required
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value) || 1)}
                        className={inputClass}
                      />
                    </label>
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      className="mt-0.5 size-4 accent-red-600 shrink-0"
                    />
                    <span>{c.termsLabel}</span>
                  </label>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full min-h-12 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    {c.submitBtn}
                  </button>

                  <p className="text-xs text-slate-500 text-center">{c.privacyNote}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
