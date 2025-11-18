import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Aman Hooda — Portfolio',
  description: 'Neon Hacker themed portfolio'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-hackerBg text-slate-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
