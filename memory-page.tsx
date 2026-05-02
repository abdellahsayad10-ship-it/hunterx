'use client';

import { useState } from 'react';
import { BrainCircuit, Plus } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';
import { PageHeading } from '@/components/ui/page-heading';
import { ShellCard } from '@/components/ui/shell-card';
import { formatDate } from '@/lib/utils';

export function MemoryPage() {
  const { memory, saveMemory } = useDemoStore();
  const [query, setQuery] = useState('');

  const filtered = memory.filter((item) => item.title.includes(query) || item.content.includes(query) || item.tags.join(' ').includes(query));

  return (
    <div className="space-y-6">
      <PageHeading
        title="Memory"
        description="طبقة المعرفة طويلة المدى الخاصة بـ hunterx. احفظ الـ insights والحقائق والملفات والسياق القابل لإعادة الاستخدام."
        action={<button type="button" onClick={() => saveMemory('عنصر جديد', 'تمت إضافته يدويًا من صفحة الذاكرة')} className="gradient-button"><Plus className="ml-2 h-4 w-4" /> New Entry</button>}
      />

      <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)]">
        <ShellCard className="p-5">
          <div className="text-sm font-bold text-slate-700">Collections</div>
          <div className="mt-4 space-y-3">
            {['Research', 'Planning', 'Business', 'Writing', 'Saved Insights'].map((collection) => (
              <div key={collection} className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">{collection}</div>
            ))}
          </div>
        </ShellCard>

        <ShellCard className="p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"><BrainCircuit className="h-6 w-6" /></span>
              <div>
                <div className="text-lg font-black text-slate-950">Knowledge Entries</div>
                <div className="text-sm text-slate-500">{filtered.length} عنصر متاح</div>
              </div>
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث داخل الذاكرة"
              className="h-12 rounded-2xl border border-slate-200 bg-white px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {filtered.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-lg font-black text-slate-950">{item.title}</div>
                    <div className="mt-1 text-xs text-slate-500">{item.type} • {formatDate(item.updatedAt)}</div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{item.tags[0]}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{item.content}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">#{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ShellCard>
      </div>
    </div>
  );
}
