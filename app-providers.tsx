'use client';

import { Toaster } from 'sonner';
import { DemoStoreProvider } from './demo-store';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <DemoStoreProvider>
      {children}
      <Toaster position="top-center" richColors dir="rtl" theme="light" />
    </DemoStoreProvider>
  );
}
