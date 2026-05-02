'use client';

import Link from 'next/link';
import { Bell, Plus, Search } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';

export function Topbar() {
  const { billing, profile } = useDemoStore();

  return (
    <div className="sticky top-0 z-30 border-b border-white/70 bg-slate-50/90 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex min-w-[280px] flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            aria-label="بحث"
            placeholder="ابحث داخل الجلسات أو المهام أو الذاكرة"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-3">
          <Link href="/app/workspace" className="gradient-button">
            <Plus className="ml-2 h-4 w-4" />
            New Session
          </Link>
          <button type="button" className="soft-button !px-3" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </button>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm">
            <div className="text-xs text-slate-500">Usage</div>
            <div className="font-bold text-slate-950">{billing.usage}/{billing.limit}</div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-right shadow-sm">
            <div className="text-sm font-bold text-slate-950">{profile.name}</div>
            <div className="text-xs text-slate-500">{profile.title}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
