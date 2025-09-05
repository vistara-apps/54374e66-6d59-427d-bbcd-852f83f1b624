import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BountyRun - Decentralized Delivery Marketplace',
  description: 'Turn your errands into earnings with decentralized delivery bounties on Base.',
  keywords: ['delivery', 'bounty', 'base', 'blockchain', 'courier'],
  authors: [{ name: 'BountyRun Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
