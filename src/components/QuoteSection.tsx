import React, { useState, useEffect } from 'react';
import { Building2, CheckCircle2 } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { MANAGED_PROJECTS, OFFICE_PHONE_DISPLAY, OFFICE_WHATSAPP } from '../data/reservas';
import { saveLead } from '../services/sheetStorage';

interface QuotePreset {
  serviceId?: string;
  category?: string;
}

interface QuoteSectionProps {
  t: Translations;
  onNavigateToContact: () => void;
  onBack?: () => void;
  preset?: QuotePreset;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({
  t,
  onNavigateToContact,
  onBack,
  preset,
}) => {
  const [selectedProject, setSelectedProject] = useState<string>(MANAGED_PROJECTS[0].name);
  const [otherProject, setOtherProject] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preset?.serviceId) {
      setNotes(`Interés en servicio: ${preset.serviceId}`);
    }
  }, [preset]);

  const finalProjectName =
    selectedProject === 'otro' ? otherProject.trim() || 'Proyecto nuevo' : selectedProject;

  const waMessage =
    `Hola, deseo solicitar una cotización a un agente de GADMICON.\n` +
    `• Proyecto: ${finalProjectName}\n` +
    (name ? `• Nombre: ${name}\n` : '') +
    (phone ? `• Teléfono: ${phone}\n` : '') +
    (email ? `• Correo: ${email}\n` : '') +
    (notes ? `• Detalles: ${notes}` : '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await saveLead({
      type: 'cotizacion',
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      project: finalProjectName,
      message: notes.trim(),
    });
    window.open(
      `https://wa.me/${OFFICE_WHATSAPP}?text=${encodeURIComponent(waMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputClass =
    'mt-1 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600';

  return (
    <section id="cotizacion" className="min-h-[calc(100vh-5rem)] pb-20 bg-slate-50">
      <header className="bg-slate-950 text-white px-5 pt-10 pb-12">
        <div className="max-w-4xl mx-auto">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="min-h-11 mb-4 underline underline-offset-4 text-sm cursor-pointer"
            >
              {t.nav.home}
            </button>
          )}
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Solicitar cotización a un agente
          </h1>
          <p className="mt-3 max-w-2xl text-slate-300 leading-relaxed">
            Cada condominio tiene necesidades distintas. Selecciona el proyecto y un agente de GADMICON preparará una propuesta personalizada para tu comunidad.
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-5 pt-10">
        {submitted ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-semibold text-slate-900">Solicitud lista</h2>
            <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
              Registramos tu solicitud para <strong>{finalProjectName}</strong> y abrimos WhatsApp ({OFFICE_PHONE_DISPLAY}) para que un agente te atienda directamente.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="min-h-11 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium cursor-pointer"
              >
                Enviar otra solicitud
              </button>
              <button
                type="button"
                onClick={onNavigateToContact}
                className="min-h-11 px-5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
              >
                Ver datos de oficina
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-3">
                Selecciona el proyecto
              </h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {MANAGED_PROJECTS.map((proj) => {
                  const active = selectedProject === proj.name;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedProject(proj.name)}
                      className={`p-4 rounded-xl border-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-red-600 bg-red-50/50 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <Building2 className={`w-5 h-5 mb-2 ${active ? 'text-red-600' : 'text-slate-500'}`} />
                      <span className="block font-semibold text-sm">{proj.name}</span>
                      <span className="block text-xs text-slate-500 mt-0.5">{proj.subtitle}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-pressed={selectedProject === 'otro'}
                  onClick={() => setSelectedProject('otro')}
                  className={`p-4 rounded-xl border-2 text-left transition-colors cursor-pointer ${
                    selectedProject === 'otro'
                      ? 'border-red-600 bg-red-50/50 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Building2 className={`w-5 h-5 mb-2 ${selectedProject === 'otro' ? 'text-red-600' : 'text-slate-500'}`} />
                  <span className="block font-semibold text-sm">Otro proyecto</span>
                  <span className="block text-xs text-slate-500 mt-0.5">Nuevo condominio o residencial</span>
                </button>
              </div>

              {selectedProject === 'otro' && (
                <label className="block text-sm font-medium text-slate-800 mt-4">
                  Nombre del proyecto o residencial
                  <input
                    type="text"
                    required
                    value={otherProject}
                    onChange={(e) => setOtherProject(e.target.value)}
                    placeholder="Ej. Residencial Las Palmas"
                    className={inputClass}
                  />
                </label>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <label className="block text-sm font-medium text-slate-800">
                Nombre completo
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium text-slate-800">
                Teléfono / WhatsApp
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="809-000-0000"
                  className={inputClass}
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-slate-800">
              Correo electrónico
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                className={inputClass}
              />
            </label>

            <label className="block text-sm font-medium text-slate-800">
              Detalles de la solicitud (opcional)
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cantidad aproximada de apartamentos, servicios de interés o cualquier detalle útil para el agente."
                className={`${inputClass} py-2.5`}
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="min-h-12 px-7 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold text-sm cursor-pointer"
              >
                Solicitar cotización a un agente
              </button>
              <p className="text-xs text-slate-500">
                Atención directa por WhatsApp: {OFFICE_PHONE_DISPLAY}
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
