import type { Metadata } from 'next';
import { inter, lora } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import './globals.css';

export const metadata: Metadata = {
  title: 'The History of Doomscrolling: An Exhibit',
  description: 'A modern museum-style website exploring the origins, mechanisms, and culture of doomscrolling.',
  openGraph: {
    title: 'The History of Doomscrolling: An Exhibit',
    description: 'Explore the origins, mechanisms, and culture of the endless scroll.',
    type: 'website',
    url: 'https://history-of-doomscrolling.vercel.app', // Replace with your actual URL
    images: [
      {
        url: 'https://history-of-doomscrolling.vercel.app/og-image.png', // Replace with your actual OG image URL
        width: 1200,
        height: 630,
        alt: 'The History of Doomscrolling Exhibit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The History of Doomscrolling: An Exhibit',
    description: 'Explore the origins, mechanisms, and culture of the endless scroll.',
    images: ['https://history-of-doomscrolling.vercel.app/og-image.png'], // Replace
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn('dark', inter.variable, lora.variable)}>
      <body>
        {children}
      </body>
    </html>
  );
}

