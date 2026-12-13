import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: '0x3ric3mmanu3l — AI Engineer & Software Developer',
  description: 'Building intelligent applications, modern software and decentralized systems.',
  metadataBase: new URL('https://example.com'),
  openGraph: { title: '0x3ric3mmanu3l', description: 'AI Engineer | Software Developer | Web3 & Blockchain Engineer', images: ['/logo.webp'] }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><Header /><main>{children}</main><Footer /></ThemeProvider></body></html>;
}
