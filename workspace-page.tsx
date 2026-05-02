'use client';

import { useMemo, useState } from 'react';
import { BrainCircuit, Copy, FilePlus2, ListTodo, Save, Send, Sparkles } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';
import { PageHeading } from '@/components/ui/page-heading';
import { ShellCard } from '@/components/ui/shell-card';
import { AgentMode } from '@/lib/types';
import { formatDate } from '@/lib/utils';

const modes: AgentMode[] = ['Balanced', 'Planning', 'Research', 'Writing', 'Business', 'Execution', 'Strategy'];

export function WorkspacePage() {
  const { sessions, memory, createSession, saveMemory, addTask } = useDemoStore();
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState<AgentMode>('Balanced');
  const currentSession = sessions[0];

  const latestAssistantMessage = useMemo(
    () => currentSession?.messages.find((message) => message.role === 'assistant')?.content ?? '',
    [currentSession],
  );

  return (
    <div className="space-y-6">
      <PageHeading
        title="Agent Workspace"
        description="مساحة التشغيل الأساسية لـ hunterx: ابدأ جلسة، اختر mode، ثم حوّل المخرجات إلى Tasks أو Memory بضغطة واحدة."
      />

      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
        <ShellCard className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black text-slate-950">Session History</h2>
            <span className="text-xs font-bold text-slate-500">{sessions.length} جلسة</span>
          </div>
          <div className="mt-5 space-y-3">
            {sessions.map((session) => (
              <div key={session.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="font-bold text-slate-950">{session.title}</div>
                <div className="mt-1 text-sm text-slate-500">{session.mode} • {formatDate(session.updatedAt)}</div>
              </div>
            ))}
          </div>
        </ShellCard>

        <div className="space-y-6">
          <ShellCard className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm text-slate-500">Current Session</div>
                <div className="text-xl font-black text-slate-950">{currentSession?.title ?? 'جلسة جديدة'}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                {modes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMode(item)}
                    className={`rounded-full px-4 py-2 text-xs font-bold transition ${mode === item ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {currentSession?.messages.map((message) => (
                <div
                  key={message.id}
                  className={`rounded-3xl p-4 text-sm leading-7 ${message.role === 'assistant' ? 'bg-primary-50 text-slate-800' : 'bg-slate-950 text-white'}`}
                >
                  <div className="mb-2 text-xs font-bold opacity-70">{message.role === 'assistant' ? 'hunterx' : 'You'}</div>
                  <div>{message.content}</div>
                </div>
              ))}
            </div>
          </ShellCard>

          <ShellCard className="p-5">
            <label htmlFor="prompt" className="mb-2 block text-sm font-bold text-slate-700">Prompt Composer</label>
            <textarea
              id="prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="اكتب ما تريد من hunterx: خطة، تحليل، كتابة، تنظيم، أو قرار تنفيذي"
              className="min-h-[180px] w-full rounded-3xl border border-slate-200 bg-white px-4 py-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => createSession(prompt || 'جلسة تجريبية جديدة', mode)} className="gradient-button">
                <Send className="ml-2 h-4 w-4" />
                Run hunterx
              </button>
              <button type="button" className="soft-button"><FilePlus2 className="ml-2 h-4 w-4" /> Attach File</button>
              <button type="button" className="soft-button"><BrainCircuit className="ml-2 h-4 w-4" /> Use Memory</button>
            </div>
          </ShellCard>
        </div>

        <ShellCard className="p-5">
          <h2 className="text-lg font-black text-slate-950">Output Actions</h2>
          <p className="mt-1 text-sm text-slate-500">حوّل مخرجات الجلسة إلى Assets عملية داخل المنصة.</p>
          <div className="mt-5 space-y-3">
            <button type="button" onClick={() => saveMemory(currentSession?.title ?? 'جلسة محفوظة', latestAssistantMessage, currentSession?.id)} className="soft-button w-full justify-start"><Save className="ml-2 h-4 w-4" /> Save to Memory</button>
            <button type="button" onClick={() => addTask(`متابعة: ${currentSession?.title ?? 'جلسة جديدة'}`, 'تم إنشاؤها من Agent Workspace', 'Workspace')} className="soft-button w-full justify-start"><ListTodo className="ml-2 h-4 w-4" /> Create Task</button>
            <button type="button" className="soft-button w-full justify-start"><Copy className="ml-2 h-4 w-4" /> Copy Summary</button>
          </div>
          <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
            <div className="flex items-center gap-2 text-sm font-bold text-primary-200"><Sparkles className="h-4 w-4" /> Active Context</div>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              {memory.slice(0, 3).map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-3">{item.title}</div>
              ))}
            </div>
          </div>
        </ShellCard>
      </div>
    </div>
  );
}
