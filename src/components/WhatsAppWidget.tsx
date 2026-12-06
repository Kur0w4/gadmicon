import React, { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';

const WHATSAPP_NUMBER = '18494680001';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.trim() || 'Hola, buen día. Quisiera más información sobre los servicios de Gadmicon.';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setMessage('');
    setIsOpen(false);
  };

  const now = new Date();
  const timeLabel = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Chat de WhatsApp con Gadmicon"
          className="w-[calc(100vw-2rem)] max-w-[330px] rounded-xl overflow-hidden shadow-2xl border border-slate-200 bg-[#efeae2]"
        >
          {/* Header */}
          <div className="bg-[#00b341] text-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white p-1.5 shrink-0 flex items-center justify-center shadow-xs">
                <img
                  src="/build/assets/gadmicon.png"
                  alt="Gadmicon"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight truncate">Gadmicon</p>
                <p className="text-xs font-bold text-white/95 leading-tight">WhatsApp</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar chat de WhatsApp"
              className="w-9 h-9 rounded-full border border-white/60 hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat body */}
          <div className="p-4 space-y-3 min-h-[140px]">
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-md bg-[#d9fdd3] text-slate-700 text-xs font-medium shadow-2xs">
                Hoy
              </span>
            </div>

            <div className="relative bg-white rounded-lg rounded-tl-none p-3 shadow-xs max-w-[90%] text-slate-800 text-sm leading-relaxed">
              <p>Hola, buen día. ¿Cómo puedo ayudarle el día de hoy?</p>
              <span className="block text-right text-[11px] text-slate-400 mt-1">
                {timeLabel}
              </span>
            </div>
          </div>

          {/* Input bar */}
          <form
            onSubmit={handleSend}
            className="bg-[#f0f2f5] p-2.5 flex items-center gap-2 border-t border-slate-200/80"
          >
            <label htmlFor="wa-widget-input" className="sr-only">
              Escribir mensaje de WhatsApp
            </label>
            <input
              id="wa-widget-input"
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enviar mensaje"
              className="flex-1 min-w-0 px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00b341]"
            />
            <button
              type="submit"
              aria-label="Enviar mensaje por WhatsApp"
              className="w-11 h-11 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating WhatsApp trigger button */}
      <button
        type="button"
        id="whatsapp-floating-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Cerrar WhatsApp' : 'Contactar por WhatsApp'}
        aria-expanded={isOpen}
        className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-current"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.74 12.74 0 0 0 6.33 1.68h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05a12.71 12.71 0 0 0-9.06-3.7zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.56 10.56 0 0 1-1.63-5.64c0-5.84 4.75-10.59 10.6-10.59 2.83 0 5.49 1.1 7.49 3.1a10.52 10.52 0 0 1 3.1 7.5c0 5.84-4.76 10.52-10.65 10.52zm5.81-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58-.95-.84-1.58-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.07-.13-.29-.21-.61-.37z" />
        </svg>
      </button>
    </div>
  );
};

