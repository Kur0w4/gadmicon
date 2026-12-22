import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  title: string;
  onClose: () => void;
  closeLabel: string;
  media?: React.ReactNode;
  actions: React.ReactNode;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ title, onClose, closeLabel, media, actions, children }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} aria-label={title} className={`modal ${media ? 'modal-media' : ''}`}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-grid">
        {media && <div className="modal-figure">{media}</div>}
        <div className="flex min-h-0 flex-col">
          <header className="flex items-start gap-4 p-6 sm:px-10 sm:pt-10">
            <h2 className="flex-1 text-2xl sm:text-4xl font-semibold leading-tight tracking-tight text-balance">{title}</h2>
            <button type="button" onClick={onClose} aria-label={closeLabel} className="grid size-11 shrink-0 place-items-center rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer">
              <X className="size-5" />
            </button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 sm:px-10 pb-8 space-y-8 leading-relaxed text-slate-600">{children}</div>
          <footer className="flex flex-wrap items-center gap-4 border-t border-slate-200 p-4 sm:px-10">{actions}</footer>
        </div>
      </div>
    </dialog>
  );
};
