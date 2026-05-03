'use client';

import { useMemo, useState } from 'react';
import { Filter, Plus } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';
import { PageHeading } from '@/components/ui/page-heading';
import { ShellCard } from '@/components/ui/shell-card';
import { formatDate } from '@/lib/utils';
import { TaskItem } from '@/lib/types';

const filters: TaskItem['status'][] = ['Active', 'Waiting', 'Completed', 'Archived'];

export function TasksPage() {
  const { tasks, addTask, updateTaskStatus } = useDemoStore();
  const [activeFilter, setActiveFilter] = useState<TaskItem['status'] | 'All'>('All');

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return tasks;
    return tasks.filter((task) => task.status === activeFilter);
  }, [activeFilter, tasks]);

  return (
    <div className="space-y-6">
      <PageHeading
        title="Tasks"
        description="إدارة العمل التنفيذي الذي ينتج من جلسات hunterx أو من إدخالك المباشر، مع حالات واضحة وأولوية قابلة للتحديث."
        action={<button type="button" onClick={() => addTask('مهمة جديدة', 'تم إنشاؤها من صفحة Tasks')} className="gradient-button"><Plus className="ml-2 h-4 w-4" /> New Task</button>}
      />

      <ShellCard className="p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-600"><Filter className="h-4 w-4" /> Filters</span>
          {['All', ...filters].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter as TaskItem['status'] | 'All')}
              className={`rounded-full px-4 py-2 text-xs font-bold ${activeFilter === filter ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-right text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="pb-3 font-semibold">Task</th>
                <th className="pb-3 font-semibold">Priority</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Due Date</th>
                <th className="pb-3 font-semibold">Source</th>
                <th className="pb-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((task) => (
                <tr key={task.id} className="border-b border-slate-100">
                  <td className="py-4">
                    <div className="font-bold text-slate-950">{task.title}</div>
                    <div className="mt-1 text-xs text-slate-500">{task.description}</div>
                  </td>
                  <td className="py-4 text-slate-600">{task.priority}</td>
                  <td className="py-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">{task.status}</span>
                  </td>
                  <td className="py-4 text-slate-600">{task.dueDate ? formatDate(task.dueDate) : '—'}</td>
                  <td className="py-4 text-slate-600">{task.source}</td>
                  <td className="py-4">
                    <button type="button" onClick={() => updateTaskStatus(task.id, task.status === 'Completed' ? 'Active' : 'Completed')} className="soft-button !px-3 !py-2">
                      {task.status === 'Completed' ? 'Re-open' : 'Mark Done'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShellCard>
    </div>
  );
}
