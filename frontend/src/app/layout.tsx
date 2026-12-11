import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'BlogHub — Blog Management Application',
  description: 'Read, create, and manage blog posts.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-background text-ink antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
