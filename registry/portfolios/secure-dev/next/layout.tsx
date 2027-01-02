import type { Metadata } from 'next';
import { Geist, Geist_Mono, Source_Serif_4 } from 'next/font/google';
import type { ReactNode } from 'react';
import { secureDevContent, secureDevTitle } from '@/components/portfolios/secure-dev';
import { Glide } from '@/components/portfolios/shared/glide';
import { themeScript } from '@/components/portfolios/shared/theme-script';
import './globals.css';

const sans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const serif = Source_Serif_4({ variable: '--font-serif-text', subsets: ['latin'] });

export const metadata: Metadata = {
  title: secureDevTitle('/'),
  description: secureDevContent.intro,
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${serif.variable} scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: sets the theme before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans!">
        <Glide />
        {children}
      </body>
    </html>
  );
}
