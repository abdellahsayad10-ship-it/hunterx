import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/app-providers';

const cairo = Cairo({ subsets: ['arabic', 'latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: 'hunterx | AI Agent SaaS Platform',
  description:
    'منصة hunterx لإدارة الوكيل الذكي: Workspace، Tasks، Memory، Billing، وإعدادات كاملة ضمن تجربة SaaS عربية احترافية.',
  keywords: ['hunterx', 'AI agent SaaS', 'dashboard', 'workspace', 'memory', 'tasks'],
  openGraph: {
    title: 'hunterx | AI Agent SaaS Platform',
    description:
      'منصة متكاملة لإدارة وكيل ذكي شامل مع صفحات Dashboard Home وAgent Workspace وTasks وMemory وBilling وSettings.',
    url: 'https://example.com',
    siteName: 'hunterx',
    locale: 'ar_AR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'hunterx | AI Agent SaaS Platform',
    description: 'SaaS dashboard-ready platform for hunterx with auth, tasks, memory, plans, and agent modes.',
  },
  alternates: { canonical: '/' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
