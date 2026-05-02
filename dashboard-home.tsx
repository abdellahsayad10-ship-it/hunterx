'use client';

import Link from 'next/link';
import { ArrowUpLeft, BrainCircuit, Clock3, FolderKanban, Sparkles } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';
import { PageHeading } from '@/components/ui/page-heading';
import { ShellCard } from '@/components/ui/shell-card';
import { formatDate } from '@/lib/utils';

export function DashboardHome() {
  const { sessions, tasks, memory, billing, profile } = useDemoStore();
  const activeTasks = tasks.filter((task) => task.status === 'Active').length;
  const waitingTasks = tasks.filter((task) => task.status === 'Waiting').length;

  return (
    <div className="space-y-6">
      <PageHeading
        title={`مرحبًا ${profile.name}`}
        description="هذه لوحة القيادة التنفيذية الخاصة بمنصة hunterx. راقب الجلسات، المهام، الذاكرة، والاستهلاك من مكان واحد."
        action={<Link href="/app/workspace" className="gradient-button">ابدأ جلسة جديدة</Link>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'الجلسات', value: sessions.length, hint: 'نشاط workspace الحالي' },
          { label: 'المهام المفتوحة', value: activeTasks, hint: `${waitingTasks} مهمة في الانتظار` },
          { label: 'عناصر الذاكرة', value: memory.length, hint: 'سياق محفوظ وقابل لإعادة الاستخدام' },
          { label: 'الاستخدام', value: `${billing.usage}%`, hint: `الخطة الحالية: ${billing.plan}` },
        ].map((metric) => (
          <ShellCard key={metric.label} className="p-5">
            <div className="text-sm text-slate-500">{metric.label}</div>
            <div className="mt-2 text-3xl font-black text-slate-950">{metric.value}</div>
            <div className="mt-2 text-sm text-slate-500">{metric.hint}</div>
          </ShellCard>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
        <ShellCard className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-950">آخر الجلسات</h2>
              <p className="mt-1 text-sm text-slate-500">افتح أي session لمواصلة العمل مع hunterx.</p>
            </div>
            <Link href="/app/workspace" className="soft-button">عرض الكل</Link>
          </div>
          <div className="mt-5 space-y-4">
            {sessions.slice(0, 3).map((session) => (
              <div key={session.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-slate-950">{session.title}</div>
                    <div className="mt-1 text-sm text-slate-500">{session.mode} • {formatDate(session.updatedAt)}</div>
                  </div>
                  <Link href="/app/workspace" className="inline-flex items-center gap-2 text-sm font-bold text-primary-700">
                    فتح
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </ShellCard>

        <div className="grid gap-6">
          <ShellCard className="p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"><FolderKanban className="h-6 w-6" /></span>
              <div>
                <h3 className="text-lg font-black text-slate-950">Focus اليوم</h3>
                <p className="text-sm text-slate-500">الأولوية التالية المقترحة لك داخل المنصة.</p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-slate-950 p-5 text-white">
              <div className="text-sm text-slate-300">Suggested next step</div>
              <div className="mt-2 text-xl font-black">راجع صفحة Billing ثم اربط الخطة مع limits الخاصة بالـ Workspace</div>
            </div>
          </ShellCard>

          <ShellCard className="p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><BrainCircuit className="h-6 w-6" /></span>
              <div>
                <h3 className="text-lg font-black text-slate-950">آخر عناصر الذاكرة</h3>
                <p className="text-sm text-slate-500">سياق محفوظ يمكن إعادة استخدامه فورًا.</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {memory.slice(0, 2).map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="font-bold text-slate-950">{item.title}</div>
                  <div className="mt-1 text-sm text-slate-500">{item.tags.join(' • ')}</div>
                </div>
              ))}
            </div>
          </ShellCard>
        </div>
      </div>

      <ShellCard className="p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-black text-slate-950">Quick workflows</h2>
            <p className="mt-1 text-sm text-slate-500">اختصارات جاهزة لتبدأ من خلالها بسرعة داخل المنصة.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/app/workspace" className="soft-button"><Sparkles className="ml-2 h-4 w-4" /> Start Research</Link>
            <Link href="/app/tasks" className="soft-button"><Clock3 className="ml-2 h-4 w-4" /> Review Tasks</Link>
          </div>
        </div>
      </ShellCard>
    </div>
  );
}
