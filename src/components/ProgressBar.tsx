'use client';

import React, { useState, useEffect } from 'react';

export default function ProgressBar() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      if (scrollHeight === clientHeight) {
        setScroll(0);
        return;
      }
      const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setScroll(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50 bg-border">
      <div
        className="h-1 bg-accent transition-all duration-150 ease-linear"
        style={{ width: `${scroll}%` }}
      ></div>
    </div>
  );
}
