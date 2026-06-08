import { Outfit, Source_Sans_3 } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/data/siteConfig';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'RBSW Trust — Rotary Bangalore Southwest Trust',
    template: '%s | RBSW Trust',
  },
  metadataBase: new URL(siteConfig.website),
  description: 'The philanthropic trust of Rotary Club of Bangalore Southwest. Building on four decades of community service to create lasting, scalable impact across healthcare, education, and social welfare.',
  keywords: ['Rotary', 'Bangalore Southwest', 'Trust', 'Philanthropy', 'Healthcare', 'Education', 'NGO', 'Rotary India'],
  openGraph: {
    title: 'RBSW Trust — Rotary Bangalore Southwest Trust',
    description: 'Building Legacy. Scaling Impact. Est. 1981.',
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.website,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
