import React from 'react';
import { Header } from './Header';
export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 selection:bg-yellow selection:text-navy">
      <Header />
      <main className="min-h-[calc(100vh-80px)]">
        {children}
      </main>
      <footer className="bg-navy text-white py-12 border-t-4 border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl font-bold mb-4">Made with 🐾 by PawsHome Team</p>
          <p className="text-muted-foreground opacity-70">© 2025 PawsHome. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}