import type { Metadata } from 'next';
import { Anton, Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { dualSkillContent, dualSkillTitle } from '@/components/portfolios/dual-skill';
import { Glide } from '@/components/portfolios/shared/glide';
import { themeScript } from '@/components/portfolios/shared/theme-script';
import './globals.css';

const sans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const poster = Anton({ variable: '--font-condensed', weight: '400', subsets: ['latin'] });

export const metadata: Metadata = {
  title: dualSkillTitle('/'),
  description: dualSkillContent.intro,
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${poster.variable} scroll-smooth antialiased motion-reduce:scroll-auto`}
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
