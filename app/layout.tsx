import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
  title: 'LinkedLingo — Decode Corporate BS',
  description:
    'Translate between Real English and LinkedIn Speak. Decode corporate buzzwords, generate satirical LinkedIn posts, and score the cringe level of any post.',
  openGraph: {
    title: 'LinkedLingo — Decode Corporate BS',
    description: 'Finally, a Google Translate for LinkedIn language.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinkedLingo',
    description: 'Translate between Real English and LinkedIn Speak 🔗',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
