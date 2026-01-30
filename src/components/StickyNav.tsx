import React from 'react';
import { cn } from '@/lib/utils';
import type { SectionData } from '@/types';

interface StickyNavProps {
  sections: SectionData[];
  activeSection: string | null;
  onGlossaryOpen: () => void;
}

export default function StickyNav({ sections, activeSection, onGlossaryOpen }: StickyNavProps) {
  return (
    <nav className="hidden lg:block lg:col-span-3 py-24">
      <div className="sticky top-24">
        <h3 className="font-serif text-lg font-bold text-foreground">Exhibit Sections</h3>
        <ul className="mt-4 space-y-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={cn(
                  'block text-sm transition-all duration-200',
                  activeSection === section.id
                    ? 'font-bold text-accent -translate-x-2'
                    : 'text-foreground-muted hover:text-foreground'
                )}
              >
                {section.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 border-t border-border pt-4">
          <button 
            onClick={onGlossaryOpen}
            className="text-sm text-foreground-muted hover:text-accent transition-colors"
          >
            Glossary
          </button>
          <p className="text-xs text-foreground-muted/50 mt-1">
            (Cmd/Ctrl + G)
          </p>
        </div>
      </div>
    </nav>
  );
}
