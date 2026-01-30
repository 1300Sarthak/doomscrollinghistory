import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} data-section-id={id} className="py-16 md:py-24 border-t border-border">
      <header className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}
