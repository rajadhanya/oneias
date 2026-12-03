import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OneIAS — one calm place to prepare for UPSC & UPPCS',
  description: 'Free PYQ depth maps, CBT tests with R1/R2/R3 analysis, answer evaluation, error books and map practice. Built in public by an aspirant.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=Caveat:wght@500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
