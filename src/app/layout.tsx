import type { Metadata, Viewport } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/providers/ThemeProvider';

// Configure Inter font for body text
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

// Configure Fira Code for code blocks
const firaCode = Fira_Code({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fira-code',
});

// Viewport metadata for responsive design
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1f2937' },
  ],
};

// Site metadata (SEO)
export const metadata: Metadata = {
  title: {
    default: 'System Design Wiki',
    template: '%s | System Design Wiki',
  },
  description:
    'A modular, open-source knowledge base for senior engineers preparing for system design interviews.',
  keywords: [
    'system design',
    'interview prep',
    'software architecture',
    'distributed systems',
    'scalability',
  ],
  authors: [{ name: 'Shardul Lingwal' }],
  creator: 'Shardul Lingwal',
  publisher: 'Shardul Lingwal',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'System Design Wiki',
    title: 'System Design Wiki',
    description:
      'A modular, open-source knowledge base for senior engineers preparing for system design interviews.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'System Design Wiki',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'System Design Wiki',
    description:
      'A modular, open-source knowledge base for senior engineers preparing for system design interviews.',
    creator: '@shardul_lingwal',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// Root layout component
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${firaCode.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        {/* Theme Provider - Handles dark mode without flash */}
        <ThemeProvider>
          {/* Skip Link for Accessibility */}
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          {/* Header */}
          <Header />

          {/* Main Content Area */}
          <main id="main-content" className="flex-1 pt-16" role="main" aria-label="Main content">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
