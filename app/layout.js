export const metadata = {
  title: 'MergeMate ? Merge PDFs in Seconds',
  description: 'Merge PDFs instantly with bank?grade security. No installs. Drag, drop, done.',
  metadataBase: new URL('https://agentic-c7a7e8ed.vercel.app'),
  openGraph: {
    title: 'MergeMate ? Merge PDFs in Seconds',
    description: 'Merge PDFs instantly with bank?grade security. No installs. Drag, drop, done.',
    url: 'https://agentic-c7a7e8ed.vercel.app',
    siteName: 'MergeMate',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'MergeMate' }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MergeMate ? Merge PDFs in Seconds',
    description: 'Merge PDFs instantly with bank?grade security. No installs. Drag, drop, done.',
    images: ['/og.png']
  },
  icons: {
    icon: '/favicon.ico'
  }
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        {children}
      </body>
    </html>
  );
}
