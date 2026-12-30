import { LanguageProvider } from '@/components/language';
import { ProjectTransitions } from '@/components/portfolio/project-transitions';
import type { Metadata } from 'next';
import { Geist, Geist_Mono, Pixelify_Sans, Silkscreen } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const pixelifySans = Pixelify_Sans({
  variable: '--font-pixelify',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  preload: false,
});

const silkscreen = Silkscreen({
  variable: '--font-silkscreen',
  subsets: ['latin'],
  weight: ['400', '700'],
  preload: false,
});

const siteUrl = process.env.SITE_URL ?? 'https://hayverson.me';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hayverson Monteiro | Developer and game creator',
  description:
    'Explore Hayverson Monteiro’s collection of games, web applications and research in an interactive retro console.',
  icons: {
    icon: '/favicon.svg',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Hayverson Monteiro | Developer and game creator',
    description:
      'A retro cartridge collection with game development, web projects, source code and technical notes.',
    images: [{ url: '/og.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hayverson Monteiro | Developer and game creator',
    description:
      'A retro cartridge collection with game development, web projects, source code and technical notes.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pixelifySans.variable} ${silkscreen.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('hayversong-theme');if(t!=='light'&&t!=='dark')t='dark';document.documentElement.classList.add(t)}catch(e){document.documentElement.classList.add('dark')}try{if(sessionStorage.getItem('warp-arrival')){sessionStorage.removeItem('warp-arrival');document.documentElement.dataset.warp='arriving'}}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          <ProjectTransitions />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
