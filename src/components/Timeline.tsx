import React from 'react';
import { timelineData } from '@/lib/data';

export default function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-border" aria-hidden="true"></div>
      <div className="space-y-16">
        {timelineData.map((event, index) => (
          <div key={event.title} className="relative flex items-start">
            <div className="absolute left-4 md:left-1/2 top-2 -ml-2 w-4 h-4 bg-accent rounded-full border-2 border-background" aria-hidden="true"></div>
            <div className={
              `flex-1 pl-10 md:pl-0 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`
            }>
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:ml-auto' : ''}`}>
                <p className="text-lg font-serif font-bold text-accent">{event.year}</p>
                <h3 className="mt-1 text-2xl font-serif font-bold text-foreground">{event.title}</h3>
                <p className="mt-2 text-foreground-muted">{event.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
