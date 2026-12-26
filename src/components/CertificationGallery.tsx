import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Certification, UIContent } from '../types';

interface CertificationGalleryProps {
  certifications: Certification[];
  ui: UIContent['education'];
}

const isRtlPage = () => document.documentElement.dir === 'rtl';

const arrowClass =
  'card rounded-full w-11 h-11 flex-shrink-0 flex items-center justify-center text-gray-700 dark:text-gray-200 hover:text-primary-500 disabled:opacity-40 disabled:pointer-events-none';

const CertificationGallery: React.FC<CertificationGalleryProps> = ({ certifications, ui }) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    // scrollLeft runs from 0 to negative values in right-to-left pages
    const scrolled = Math.abs(el.scrollLeft);
    const start = scrolled <= 4;
    const end = scrolled + el.clientWidth >= el.scrollWidth - 4;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // New language: the reading direction may have changed, so start again from the first certificate
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: 'auto' });
    updateEdges();
  }, [certifications, updateEdges]);

  const scrollTrack = (direction: 1 | -1) => {
    const el = trackRef.current;
    const item = el?.querySelector('li');
    if (!el || !item) return;
    // Whole cards only, so the next one always lands on the starting edge
    const step = item.offsetWidth + 20;
    const count = Math.max(1, Math.floor(el.clientWidth / step));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * step * count * (isRtlPage() ? -1 : 1), behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <div className="flex justify-end gap-3 mb-4">
        <button type="button" onClick={() => scrollTrack(-1)} disabled={edges.start} aria-label={ui.certsPrev} className={arrowClass}>
          <ChevronLeft size={20} className="rtl:rotate-180" />
        </button>
        <button type="button" onClick={() => scrollTrack(1)} disabled={edges.end} aria-label={ui.certsNext} className={arrowClass}>
          <ChevronRight size={20} className="rtl:rotate-180" />
        </button>
      </div>

      <ul
        ref={trackRef}
        onScroll={updateEdges}
        className="cert-track flex gap-5 overflow-x-auto snap-x scrollbar-hide px-1 py-2 -mx-1"
      >
        {certifications.map((cert, index) => (
          <li key={cert.id} className="snap-start flex-shrink-0 w-[80%] sm:w-[300px] lg:w-[340px]">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-haspopup="dialog"
              className="group card rounded-2xl overflow-hidden w-full h-full text-start flex flex-col"
            >
              <span className="relative block w-full aspect-[4/3] bg-slate-100 dark:bg-slate-800">
                <img
                  src={cert.image.replace('.jpg', '-thumb.jpg')}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 w-full h-full p-3 object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 end-3 w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-md">
                  <Maximize2 size={16} aria-hidden="true" />
                </span>
              </span>
              <span className="block p-5">
                <span className="block font-semibold text-gray-900 dark:text-white mb-1">{cert.title}</span>
                <span className="block text-sm text-gray-600 dark:text-gray-400">{cert.issuer} · {cert.date}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {createPortal(
        <AnimatePresence>
          {openIndex !== null && (
            <CertificationLightbox
              certifications={certifications}
              index={openIndex}
              ui={ui}
              onChange={setOpenIndex}
              onClose={() => setOpenIndex(null)}
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
};

interface CertificationLightboxProps extends CertificationGalleryProps {
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

const CertificationLightbox: React.FC<CertificationLightboxProps> = ({ certifications, index, ui, onChange, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cert = certifications[index];
  const total = certifications.length;

  // Lock the page behind the dialog and give the focus back on close
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const forward = (e.key === 'ArrowRight') !== isRtlPage();
        onChange((index + (forward ? 1 : -1) + total) % total);
      }
      else if (e.key === 'Tab') {
        const items = dialogRef.current?.querySelectorAll<HTMLElement>('button, a[href]');
        if (!items?.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, total, onChange, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="min-h-full flex items-center justify-center p-3 sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-dialog-title"
          aria-describedby="cert-dialog-description"
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400" aria-live="polite" dir="ltr">{index + 1} / {total}</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => onChange((index - 1 + total) % total)} aria-label={ui.certsPrev} className={arrowClass}>
                <ChevronLeft size={20} className="rtl:rotate-180" />
              </button>
              <button type="button" onClick={() => onChange((index + 1) % total)} aria-label={ui.certsNext} className={arrowClass}>
                <ChevronRight size={20} className="rtl:rotate-180" />
              </button>
              <button ref={closeRef} type="button" onClick={onClose} aria-label={ui.certsClose} className={arrowClass}>
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="bg-slate-100 dark:bg-slate-800 p-2 sm:p-4">
            <img
              key={cert.id}
              src={cert.image}
              alt={`${cert.title} – ${cert.issuer}`}
              className="block w-full h-auto sm:h-[56vh] object-contain"
            />
          </div>

          <div className="p-5 sm:p-6">
            <h4 id="cert-dialog-title" className="text-xl font-bold text-gray-900 dark:text-white">{cert.title}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-3">
              {cert.issuer}{cert.platform !== cert.issuer && ` · ${cert.platform}`} · {cert.date}
            </p>
            <p id="cert-dialog-description" className="text-gray-700 dark:text-gray-300 leading-relaxed">{cert.description}</p>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 px-5 py-2 text-sm mt-4"
              >
                {ui.verifyBtn}
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CertificationGallery;
