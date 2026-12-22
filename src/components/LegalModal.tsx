import React, { useState, useEffect } from 'react';
import { Cookie, Check } from 'lucide-react';
import { Modal } from './Modal';
import { OFFICE_ADDRESS, OFFICE_EMAIL, OFFICE_PHONE_DISPLAY } from '../data/reservas';

export type LegalModalType = 'privacy' | 'terms' | 'cookies' | 'legal' | null;

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const titles: Record<Exclude<LegalModalType, null>, string> = {
    privacy: 'Política de privacidad y recolección de datos',
    terms: 'Términos y condiciones',
    cookies: 'Política de cookies',
    legal: 'Aviso legal y Ley 5038',
  };

  return (
    <Modal
      title={titles[type]}
      onClose={onClose}
      closeLabel="Cerrar"
      actions={
        <button
          type="button"
          onClick={onClose}
          className="min-h-12 px-7 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold cursor-pointer"
        >
          Entendido y cerrar
        </button>
      }
    >
      <p className="text-sm text-slate-500">
        GADMICON · Dependencia de Alero Real Estate, SRL · Santiago, República Dominicana. Última actualización: diciembre de 2026.
      </p>

      {type === 'privacy' && (
        <>
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-900 text-xs leading-relaxed">
            <strong>Cumplimiento de la Ley 172-13:</strong> GADMICON protege los datos personales conforme a la Ley No. 172-13 sobre Protección Integral de los Datos Personales de la República Dominicana. Tus datos no se venden ni se ceden a terceros con fines comerciales.
          </div>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">1. Información que recolectamos</h3>
            <p>
              Solo recolectamos los datos que nos proporcionas voluntariamente a través de los formularios de este sitio web:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Reservas de áreas sociales:</strong> nombre completo, proyecto (Yojas Residences o Residencial Don Cándido), apartamento, área social, fecha, horario, tipo de actividad, cantidad de asistentes, correo electrónico y teléfono/celular.</li>
              <li><strong>Solicitudes de cotización y contacto:</strong> nombre completo, correo electrónico, teléfono/WhatsApp, nombre o tipo de proyecto y detalles de la consulta.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">2. Finalidad del uso de los datos</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Gestionar y confirmar reservas de áreas comunes en los residenciales administrados por GADMICON.</li>
              <li>Atender solicitudes de cotización e información a través de nuestros agentes.</li>
              <li>Comunicarnos contigo respecto a consultas administrativas, operativas o de convivencia.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">3. Almacenamiento y canales</h3>
            <p>
              La información enviada mediante formularios se registra en hojas de cálculo administrativas gestionadas por GADMICON (Google Sheets / AppSheet) con acceso restringido únicamente al personal autorizado. Cuando el usuario elige continuar por WhatsApp, la comunicación se realiza a través de nuestro número oficial ({OFFICE_PHONE_DISPLAY}).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">4. Derechos ARCO</h3>
            <p>
              Puedes solicitar el acceso, rectificación, cancelación u oposición sobre tus datos personales escribiendo a <strong>{OFFICE_EMAIL}</strong> o llamando al <strong>{OFFICE_PHONE_DISPLAY}</strong>.
            </p>
          </section>
        </>
      )}

      {type === 'terms' && (
        <>
          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">1. Aceptación de los términos</h3>
            <p>
              Al navegar o enviar solicitudes en este sitio web, aceptas estos Términos y Condiciones. Si no estás de acuerdo, por favor no utilices los formularios del portal.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">2. Cotizaciones y reservas</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Cotizaciones:</strong> toda solicitud de cotización es revisada y preparada de manera personalizada por un agente de GADMICON según las características del condominio.</li>
              <li><strong>Reservas de áreas sociales:</strong> el envío de una solicitud en el calendario queda sujeto a verificación de disponibilidad y confirmación final de la administración, conforme a las normas de convivencia del residencial.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">3. Propiedad intelectual</h3>
            <p>
              El logotipo, textos, fotografías de proyectos y demás contenidos de este sitio pertenecen a GADMICON / Alero Real Estate, SRL o son usados con autorización. No está permitida su reproducción sin permiso escrito.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">4. Limitación de responsabilidad</h3>
            <p>
              GADMICON no se responsabiliza por interrupciones temporales del servicio web o de servicios externos (como WhatsApp o Google Sheets) ajenos a nuestro control.
            </p>
          </section>
        </>
      )}

      {type === 'cookies' && (
        <>
          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">1. ¿Qué son las cookies y el almacenamiento local?</h3>
            <p>
              Son pequeños datos que tu navegador guarda localmente para recordar tus preferencias de navegación y mejorar el funcionamiento del sitio.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">2. ¿Qué guardamos en tu navegador?</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Preferencia de cookies:</strong> para recordar si aceptaste o rechazaste este aviso y no volver a mostrarlo en cada visita.</li>
              <li><strong>Funcionamiento del sitio:</strong> idioma seleccionado, moneda visualizada y caché temporal de disponibilidad del calendario de reservas.</li>
            </ul>
            <p className="text-sm text-slate-600">
              No utilizamos cookies publicitarias ni vendemos tu historial de navegación.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">3. Cómo gestionarlas</h3>
            <p>
              Puedes borrar o bloquear las cookies y el almacenamiento local desde la configuración de tu navegador en cualquier momento.
            </p>
          </section>
        </>
      )}

      {type === 'legal' && (
        <>
          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">1. Identificación del titular</h3>
            <p>
              Este portal corresponde a <strong>GADMICON</strong>, dependencia de <strong>Alero Real Estate, SRL</strong>, con sede en {OFFICE_ADDRESS}.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">2. Marco legal (Ley No. 5038)</h3>
            <p>
              GADMICON opera en apego al régimen de propiedad en condominio regulado por la <strong>Ley No. 5038</strong> de la República Dominicana, respetando los reglamentos internos y las decisiones de cada junta o consejo directivo.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold text-slate-900">3. Canal oficial de notificaciones</h3>
            <p>
              Para comunicaciones formales o legales: correo <strong>{OFFICE_EMAIL}</strong> y teléfono de oficina <strong>{OFFICE_PHONE_DISPLAY}</strong>.
            </p>
          </section>
        </>
      )}
    </Modal>
  );
};

export const CookieBanner: React.FC<{ onOpenPolicy: () => void }> = ({ onOpenPolicy }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('gadmicon_cookie_consent');
      if (!consent) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem('gadmicon_cookie_consent', choice);
    } catch {
      // ignore storage errors
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso sobre uso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 bg-slate-950 text-white p-5 border-t-4 border-red-600 shadow-lg"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Cookie className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed text-slate-200">
            <p className="font-semibold text-white mb-0.5">Aviso sobre uso de cookies</p>
            <p>
              Usamos almacenamiento local y cookies esenciales para recordar tu idioma, moneda y el funcionamiento del calendario de reservas.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPolicy}
            className="min-h-10 px-2 text-xs font-medium text-red-300 hover:text-red-200 underline underline-offset-4 cursor-pointer"
          >
            Más información
          </button>
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="min-h-10 px-4 rounded-lg border border-slate-600 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer"
          >
            Solo esenciales
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-xs cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Aceptar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
