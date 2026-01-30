'use client';

import React, { useState, useEffect } from 'react';
import { sections, glossaryData } from '@/lib/data';
import useScrollSpy from '@/lib/hooks/useScrollSpy';

import Hero from '@/components/Hero';
import Section from '@/components/Section';
import Timeline from '@/components/Timeline';
import PlacardCard from '@/components/PlacardCard';
import StickyNav from '@/components/StickyNav';
import ProgressBar from '@/components/ProgressBar';
import Footer from '@/components/Footer';
import GlossaryDialog from '@/components/ui/GlossaryDialog';

export default function Home() {
  const activeSection = useScrollSpy(sections.map(s => s.id));
  const [isGlossaryOpen, setGlossaryOpen] = useState(false);

  // Handle keyboard accessibility for glossary
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'g' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setGlossaryOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <ProgressBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <StickyNav 
            sections={sections} 
            activeSection={activeSection} 
            onGlossaryOpen={() => setGlossaryOpen(true)}
          />
          
          <div className="lg:col-span-9">
            <Hero />

            <Section id="timeline" title="An Endless History">
              <Timeline />
            </Section>

            <Section id="definition" title="What It Is">
              <div className="space-y-6">
                <p className="text-lg text-foreground-muted">
                  Doomscrolling is the act of compulsively consuming large quantities of negative online news and information, often to the detriment of one's mental well-being. It's a modern term for an ancient behavior: seeking information in times of uncertainty.
                </p>
                <p className="text-lg text-foreground-muted">
                  This behavior is driven by a potent mix of human psychology and technological design. Our brains are wired to pay attention to threats, a survival instinct from a time when threats were physical and immediate. In the digital age, this instinct is hijacked by a constant stream of global crises, political turmoil, and social anxieties, delivered directly to our pockets. The system is amplified by a "variable reward" schedule: the next scroll might bring a crucial update, a moment of connection, or more bad news, creating a feedback loop similar to a slot machine.
                </p>
              </div>
            </Section>

            <Section id="design" title="The Architecture of Compulsion">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <PlacardCard title="Infinite Scroll" description="Eliminates natural stopping points, turning a finite page into a bottomless stream of content. It removes the cognitive 'cost' of deciding to see more." />
                <PlacardCard title="Autoplay" description="Seamlessly transitions from one piece of content to the next, primarily in video. It makes the decision to continue for you, fostering passive consumption." />
                <PlacardCard title="Push Notifications" description="Pulls you back into the application with alerts about breaking news, social interactions, or algorithmically-surfaced content, creating a fear of missing out." />
                <PlacardCard title="Algorithmic Ranking" description="Prioritizes content that generates high emotional engagement-positive or negative. Outrage is a powerful driver of clicks and comments, so it often gets amplified." />
                <PlacardCard title="Pull-to-Refresh" description="A gestural interaction that mimics the lever of a slot machine, providing a satisfying, tactile action that delivers an unpredictable reward of new content." />
                <PlacardCard title="Metrics & Social Proof" description="Displays of likes, shares, and view counts act as social signals, suggesting what is important or urgent. This can create pressure to stay informed on trending (and often negative) topics." />
              </div>
            </Section>

            <Section id="culture" title="A Cultural Diagnosis">
              <div className="space-y-6">
                <p className="text-lg text-foreground-muted">
                  The term "doomscrolling" resonated so deeply because it gave a name to a shared, unspoken experience. It became a form of gallows humor, a meme-able coping mechanism for a world grappling with overlapping crises: from pandemics to political polarization and climate change.
                </p>
                <p className="text-lg text-foreground-muted">
                  News cycles became faster and more intense, fueled by platforms designed for instant reaction. The term itself became a shorthand, a way to acknowledge the anxiety of being hyper-connected in a turbulent world. It reflects a paradox: the feeling of being simultaneously overwhelmed by information and obligated to stay informed.
                </p>
              </div>
            </Section>

            <Section id="future" title="Today & Beyond">
              <div className="space-y-6">
                <p className="text-lg text-foreground-muted">
                  The core behavior of doomscrolling is not disappearing; it is evolving. The endless scroll of text-based news feeds is giving way to the hyper-personalized, algorithmically-perfected streams of short-form video. AI-driven feeds promise even more relevance, learning our anxieties and curiosities with frightening precision.
                </p>
                <p className="text-lg text-foreground-muted">
                  This is not a simple story of technological evil. These systems also connect us, inform us, and create communities. The challenge is not to abandon technology, but to build a more intentional relationship with it. The future of our attention depends on both better design from tech companies and more mindful habits from users.
                </p>
              </div>
            </Section>

            <Section id="break" title="Take a Break">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <PlacardCard title="Set a 'News Window'" icon="time" description="Designate specific, limited times to check the news, such as 15 minutes in the morning and evening. Avoid checking outside these windows." />
                <PlacardCard title="Curate Your Feeds" icon="filter" description="Actively unfollow or mute accounts that consistently cause stress. Follow sources that are informative but less sensational." />
                <PlacardCard title="Turn Off Notifications" icon="bell" description="Disable non-essential push notifications, especially from news and social media apps. Reclaim control over when you engage." />
                <PlacardCard title="Introduce Friction" icon="lock" description="Move social media apps off your home screen and into a folder. The extra step can break the cycle of mindless opening." />
                <PlacardCard title="Switch to 'Slow' Media" icon="book" description="Supplement or replace scrolling with finite media like books, long-form articles, or podcasts. They have a beginning and an end." />
                <PlacardCard title="Schedule 'Do Nothing' Time" icon="pause" description="Set aside short periods to simply be bored. Let your mind wander without digital input. It's a crucial mental reset." />
              </div>
            </Section>
          </div>
        </div>
      </main>
      <Footer />
      <GlossaryDialog 
        isOpen={isGlossaryOpen} 
        onClose={() => setGlossaryOpen(false)}
        terms={glossaryData}
      />
    </>
  );
}