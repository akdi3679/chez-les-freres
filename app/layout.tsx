import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import MobileNav from '@/components/MobileNav';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Chez Les Frères — Tacos, Kebab & Fast Food à Metz et Bouzonville',
  description: 'Tacos, kebabs, burgers halal à Metz (6 Rue de Paris) et Bouzonville (14 Rue de Chauvigny). Portions généreuses, service rapide depuis 2013.',
  keywords: 'tacos metz, kebab metz, restaurant halal metz, tacos bouzonville, kebab bouzonville, fast food metz',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${bricolage.variable} ${inter.variable} font-[family-name:var(--font-body)]`}>
        <Nav />
        <main className=" md:pb-0">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}