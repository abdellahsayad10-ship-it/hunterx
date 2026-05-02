'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrainCircuit, Sparkles } from 'lucide-react';
import { mainNav } from '@/lib/nav';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 flex-col border-l border-white/70 bg-slate-950 px-6 py-8 text-white lg:flex">
      <Link href="/app" className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-soft">
          <BrainCircuit className="h-6 w-6" />
        </span>
        <div>
          <div className="text-lg font-black">hunterx</div>
          <div className="text-xs text-slate-400">Agent SaaS Platform</div>
        </div>
      </Link>

      <nav className="mt-10 space-y-2">
        {mainNav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition',
                active ? 'bg-white text-slate-950 shadow-card' : 'text-slate-300 hover:bg-white/10 hover:text-white',
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center gap-2 text-sm font-bold"><Sparkles className="h-4 w-4 text-primary-300" /> Pro Workspace</div>
        <p className="mt-3 text-sm leading-7 text-slate-300">احصل على usage أعلى، ميموري أوسع، ودعم الفريق داخل خطة Business.</p>
        <Link href="/app/billing" className="gradient-button mt-4 w-full">Upgrade Plan</Link>
      </div>
    </aside>
  );
}
