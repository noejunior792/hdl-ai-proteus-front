'use client';

import { ReactNode } from 'react';
import { Footer } from './footer';

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
  showFooter?: boolean;
  footerCustomText?: string;
}

export function PageLayout({ 
  children, 
  className = "", 
  showFooter = true,
  footerCustomText
}: PageLayoutProps) {
  return (
    <div className={`min-h-screen bg-background text-foreground relative overflow-hidden flex flex-col ${className}`}>
      <div className="relative z-10 flex flex-col min-h-screen">
        {children}
        {showFooter && <Footer customText={footerCustomText} />}
      </div>
    </div>
  );
}

interface PageContentProps {
  children: ReactNode;
  className?: string;
}

export function PageContent({ children, className = "" }: PageContentProps) {
  return (
    <main className={`flex-1 flex flex-col ${className}`}>
      {children}
    </main>
  );
}

interface CenteredContentProps {
  children: ReactNode;
  className?: string;
}

export function CenteredContent({ children, className = "" }: CenteredContentProps) {
  return (
    <section className={`container mx-auto px-4 py-24 text-center flex-1 flex items-center justify-center ${className}`}>
      {children}
    </section>
  );
}