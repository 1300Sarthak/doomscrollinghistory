import React from 'react';

export default function Hero() {
  const scrollToTimeline = () => {
    document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="min-h-screen flex flex-col justify-center items-start text-left animate-fade-in">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground tracking-tighter leading-tight">
          The History of Doomscrolling
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-foreground-muted">
          An exhibit on the endless scroll and the architecture of our anxiety.
        </p>
        <div className="mt-10">
          <button
            onClick={scrollToTimeline}
            className="inline-flex items-center px-8 py-4 bg-accent text-background font-bold text-lg rounded-md hover:bg-accent-hover transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-accent"
          >
            Begin the Exhibit
            <svg className="ml-2 -mr-1 w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.707-4.293a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L10 11.586l-2.293-2.293a1 1 0 00-1.414 1.414l3 3z" clipRule="evenodd"></path></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
