import type { TimelineEvent, GlossaryTerm, SectionData } from '@/types';

export const sections: SectionData[] = [
  { id: 'timeline', name: 'Timeline' },
  { id: 'definition', name: 'What It Is' },
  { id: 'design', name: 'Design & Tech' },
  { id: 'culture', name: 'Culture' },
  { id: 'future', name: 'Today & Beyond' },
  { id: 'break', name: 'Take a Break' },
];

export const timelineData: TimelineEvent[] = [
  {
    year: 'c. 2006',
    title: 'The Birth of Infinite Scroll',
    description: 'Developer Aza Raskin creates the first "infinite scroll" for the web. The goal was to reduce clicks, but it laid the groundwork for a new kind of user interaction: the endless feed.',
  },
  {
    year: 'c. 2009-2012',
    title: 'Social Media Adoption',
    description: 'Platforms like Twitter and Facebook integrate infinite scroll into their core experience. The "feed" becomes the dominant way we consume information online, shifting from pages to a continuous stream.',
  },
  {
    year: 'c. 2010',
    title: 'The Smartphone Accelerant',
    description: 'The release of high-resolution devices like the iPhone 4 makes scrolling the primary mobile interaction. The thumb-flick becomes muscle memory, perfectly suited for endless feeds.',
  },
  {
    year: 'c. 2018',
    title: 'The Term "Doomscrolling" Emerges',
    description: 'Amidst growing political and social anxiety, the term begins to appear on social media. It perfectly captures the feeling of compulsively consuming negative news.',
  },
  {
    year: '2020',
    title: 'The Pandemic & The Mainstream',
    description: 'The global COVID-19 pandemic, combined with social and political unrest, makes doomscrolling a household term. Publications like the New York Times and Quartz document the phenomenon, cementing its place in the lexicon.',
  },
  {
    year: '2022-Present',
    title: 'The Algorithmic Evolution',
    description: 'The behavior evolves. Short-form video platforms like TikTok use powerful algorithms to create hyper-personalized, endless feeds that are even more engaging, moving beyond just news to a constant stream of varied content.',
  },
];

export const glossaryData: GlossaryTerm[] = [
    {
        term: 'Doomscrolling',
        definition: 'The act of spending an excessive amount of screen time devoted to the absorption of negative news. The behavior is often compulsive and difficult to stop.'
    },
    {
        term: 'Infinite Scroll',
        definition: 'A web-design technique that loads content continuously as the user scrolls down the page, eliminating the need for pagination. It creates a seamless but potentially unending user experience.'
    },
    {
        term: 'Variable Reward',
        definition: 'A powerful psychological concept where a user is rewarded at unpredictable intervals. In social feeds, the next scroll might reveal a fascinating article, a mundane update, or an upsetting video, keeping the user engaged in search of the next "hit".'
    },
    {
        term: 'Algorithmic Feed',
        definition: 'A content stream where the order of information is determined by a computer program (an algorithm) rather than chronological order. It prioritizes content it predicts the user will find most engaging, often based on past behavior.'
    },
    {
        term: 'Outrage Cycle',
        definition: 'A phenomenon where emotionally charged or controversial content is amplified by algorithms because it generates high engagement (likes, shares, comments). This can create a feedback loop that prioritizes divisive information.'
    }
];
