import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Café Tierra — Cafetería artesanal en CDMX',
  description:
    'Cafetería artesanal en la Roma Norte, Ciudad de México. Granos de origen seleccionados de Chiapas, Veracruz y Oaxaca. Tostado en casa, servido lento.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-crema font-sans antialiased">{children}</body>
    </html>
  );
}
