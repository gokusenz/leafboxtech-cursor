import type { Metadata } from 'next';
import './globals.css';
import { inter } from './fonts';
import { ThemeProvider } from '@/components/theme-provider';
import { ChristmasThemeProvider } from '@/components/christmas-theme-provider';
import { LanguageProvider } from '@/components/language-provider';
import { Footer } from '@/components/footer';
import { Navigation } from '@/components/navigation';
import { CookieConsent } from '@/components/cookie-consent';
import { FontLoader } from '@/components/font-loader';

export const metadata: Metadata = {
  title: {
    default: 'LeafBox Technologies',
    template: '%s | LeafBox Technologies',
  },
  description:
    'Flexible and reliable digital solutions for your business. Technology that powers the future.',
  keywords: ['technology', 'digital solutions', 'software', 'Thailand'],
  authors: [{ name: 'LeafBox Technologies' }],
  creator: 'LeafBox Technologies',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://leafbox.tech'),
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    url: 'https://leafbox.tech',
    siteName: 'LeafBox Technologies',
    title: 'LeafBox Technologies',
    description: 'Flexible and reliable digital solutions for your business',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LeafBox Technologies',
    description: 'Flexible and reliable digital solutions for your business',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://leafbox.tech',
  },
  other: {
    'google-fonts': 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700&display=swap',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider>
          <ChristmasThemeProvider>
            <LanguageProvider>
              <div className="flex min-h-screen flex-col">
                <Navigation />
                <main className="flex-1" role="main">
                  {children}
                </main>
                <Footer />
              </div>
              <CookieConsent />
              <FontLoader />
            </LanguageProvider>
          </ChristmasThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

