'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { GlossaryTerm } from '@/types';

interface GlossaryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  terms: GlossaryTerm[];
}

export default function GlossaryDialog({ isOpen, onClose, terms }: GlossaryDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      dialogRef.current?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fade-in"
      onClick={onClose}
      tabIndex={-1}
    >
      <div
        className="relative w-full max-w-2xl max-h-[80vh] m-4 bg-card border border-border rounded-lg shadow-xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between p-4 border-b border-border sticky top-0 bg-card">
          <h2 id="glossary-title" className="text-2xl font-serif text-foreground">
            Glossary
          </h2>
          <button
            onClick={onClose}
            aria-label="Close glossary"
            className="p-1 rounded-full text-foreground-muted hover:bg-border hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <div className="p-6 overflow-y-auto h-full max-h-[calc(80vh-70px)]">
          <dl>
            {terms.map((item) => (
              <div key={item.term} className="mb-6">
                <dt className="text-lg font-serif text-accent">{item.term}</dt>
                <dd className="mt-1 text-foreground-muted">{item.definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
