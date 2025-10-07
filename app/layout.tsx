import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from 'sonner';
import { ThemeProvider } from '@/components/theme-provider';
import { StoreInitializer } from '@/components/store-initializer';
import { StateMonitor } from '@/components/state-monitor';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'HDL AI Proteus - Generate HDL with AI',
  description: 'Transform natural language into VHDL/Verilog code using AI',
  keywords: ['HDL', 'VHDL', 'Verilog', 'AI', 'Proteus', 'Hardware', 'FPGA', 'Circuit Design'],
  authors: [{ name: 'HDL AI Team' }],
  creator: 'HDL AI Team',
  publisher: 'HDL AI Team',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'HDL AI Proteus',
    description: 'Transform natural language into VHDL/Verilog code using AI',
    url: '/',
    siteName: 'HDL AI Proteus',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/icon.svg',
        width: 512,
        height: 512,
        alt: 'HDL AI Proteus Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HDL AI Proteus',
    description: 'Transform natural language into VHDL/Verilog code using AI',
    images: ['/icon.svg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <StoreInitializer />
          {children}
          {process.env.NODE_ENV === 'development' && <StateMonitor />}
          <Toaster />
          <Sonner 
            position="top-right"
            toastOptions={{
              style: {
                background: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                color: 'hsl(var(--foreground))',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
