import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Roboto } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin', 'latin-ext'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin', 'cyrillic'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AI-диагностика ЖКТ — Узнай, что происходит с твоим кишечником',
  description:
    'Бесплатная AI-диагностика состояния ЖКТ за 2 минуты. Персональный отчёт, план восстановления и рекомендации от нутрициолога.',
  openGraph: {
    title: 'AI-диагностика ЖКТ',
    description: 'Бесплатная AI-диагностика за 2 минуты. Персональный отчёт + план восстановления.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#006B5B',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${bebasNeue.variable} ${roboto.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
