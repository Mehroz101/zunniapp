import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ScrollToTopOnRouteChange } from '@/components/ui/ScrollToTopOnRouteChange';

// ── Fonts Configuration ────────────────────────
const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

// ── Site-wide Metadata ───────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://toolty.online'),

  title: {
    default: 'TOOLty — Free Online Tools, Calculators & Utility Workbench',
    template: '%s | TOOLty',
  },

  description:
    'TOOLty is your free online utility workbench. Explore 100% free developer utilities, financial calculators, unit converters, and online tools.',

  keywords: [
    'free online tools',
    'free calculators',
    'financial calculators',
    'developer tools',
    'code converters',
    'TOOLty',
    'online utilities',
    'hex to pantone',
    'ascii converter',
    'base64 converter',
  ],

  authors: [{ name: 'TOOLty Team', url: 'https://toolty.online' }],
  creator: 'TOOLty',
  publisher: 'TOOLty',

  // ── Alternates (each indexable page declares its own self-referencing canonical) ──
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },

  // ── Open Graph ───────────────────────────────
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://toolty.online',
    siteName: 'TOOLty',
    title: 'TOOLty — Free Online Tools, Calculators & Utility Workbench',
    description:
      'Free online developer tools, format converters, SEO checkers, and calculators that run in your browser.',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'TOOLty',
      },
    ],
  },

  // ── Twitter / X ──────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'TOOLty — Free Online Tools, Calculators & Utility Workbench',
    description:
      'Free online developer tools, format converters, SEO checkers, and calculators that run in your browser.',
    site: '@toolty',
    creator: '@toolty',
    images: ['/og-default.png'],
  },

  // ── Favicon & App Icons ──────────────────────
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo-mark.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icons/icon-192.png',
  },

  // ── Robots ───────────────────────────────────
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

  // ── Verification ─────────────────────────────
  verification: {
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },

  // ── App ──────────────────────────────────────
  applicationName: 'TOOLty',
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#05070c' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

// ── Root Layout ───────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Google Tag Manager / Google Analytics (Global across 100% of pages, blog, tools & new routes) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=G-ZF9QB5CZ7C"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZF9QB5CZ7C');
          `}
        </Script>
      </head>
      <body className="min-h-screen max-w-full overflow-x-clip bg-white dark:bg-[#05070c] text-slate-900 dark:text-slate-100 font-sans antialiased text-rendering-optimizeLegibility selection:bg-[#FF8A00]/30 selection:text-slate-950 transition-colors duration-200">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <ScrollToTopOnRouteChange />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
