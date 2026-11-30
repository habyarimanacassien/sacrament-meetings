import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { site } from '@/lib/site';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

/**
 * Site-wide defaults. Every page inherits these; a page's own `metadata`
 * or `generateMetadata` overrides only the fields it sets.
 */
export const metadata: Metadata = {
  // Turns relative URLs (like the Open Graph image) into full URLs.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.appName} | ${site.wardName}`,
    template: `%s | ${site.wardName}`, // "Meetings" → "Meetings | Maple Grove Ward"
  },
  description: site.description,
  applicationName: site.appName,
  keywords: ['sacrament meeting', 'program', 'bishopric', 'ward', site.wardName],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: site.appName,
    title: `${site.appName} | ${site.wardName}`,
    description: site.description,
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.appName} | ${site.wardName}`,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
