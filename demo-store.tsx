'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { initialBilling, initialMemory, initialProfile, initialSessions, initialTasks } from '@/lib/mock-data';
import { AgentMode, BillingState, MemoryItem, ProfileState, Session, TaskItem } from '@/lib/types';

interface DemoStoreContextValue {
  sessions: Session[];
  tasks: TaskItem[];
  memory: MemoryItem[];
  billing: BillingState;
  profile: ProfileState;
  createSession: (prompt: string, mode: AgentMode) => void;
  addTask: (title: string, description: string, source?: TaskItem['source']) => void;
  updateTaskStatus: (id: string, status: TaskItem['status']) => void;
  saveMemory: (title: string, content: string, linkedSessionId?: string) => void;
  updateProfile: (payload: Partial<ProfileState>) => void;
  changePlan: (plan: BillingState['plan']) => void;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

const storageKey = 'hunterx-demo-store';

function buildAssistantReply(prompt: string, mode: AgentMode) {
  const intros: Record<AgentMode, string> = {
    Balanced: 'سأتعامل مع الطلب بشكل متوازن بين التفكير والتنفيذ.',
    Planning: 'سأحوّل المطلوب إلى خطة واضحة بخطوات مرتبة.',
    Research: 'سأبدأ بتفكيك السؤال إلى محاور بحث وتحليل.',
    Writing: 'سأصيغ المخرج بصياغة قوية واحترافية قابلة للاستخدام.',
    Business: 'سأركز على القيمة، المخاطر، والأثر التجاري.',
    Execution: 'سأحوّل المطلوب إلى مهام قابلة للتنفيذ فورًا.',
    Strategy: 'سأقدّم منظورًا استراتيجيًا يوازن بين الأولوية والنتيجة.',
  };

  return `${intros[mode]}\n\nملخص الطلب: ${prompt}\n\nالخطوة التالية المقترحة: راجع هذا المخرج ثم حوّله إلى مهمة أو احفظه داخل Memory للاستفادة منه لاحقًا.`;
}

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<Session[]>(initialSessions);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [memory, setMemory] = useState<MemoryItem[]>(initialMemory);
  const [billing, setBilling] = useState<BillingState>(initialBilling);
  const [profile, setProfile] = useState<ProfileState>(initialProfile);

  useEffect(() => {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as {
        sessions: Session[];
        tasks: TaskItem[];
        memory: MemoryItem[];
        billing: BillingState;
        profile: ProfileState;
      };

      setSessions(parsed.sessions ?? initialSessions);
      setTasks(parsed.tasks ?? initialTasks);
      setMemory(parsed.memory ?? initialMemory);
      setBilling(parsed.billing ?? initialBilling);
      setProfile(parsed.profile ?? initialProfile);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ sessions, tasks, memory, billing, profile }),
    );
  }, [sessions, tasks, memory, billing, profile]);

  const value = useMemo<DemoStoreContextValue>(
    () => ({
      sessions,
      tasks,
      memory,
      billing,
      profile,
      createSession: (prompt, mode) => {
        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        const title = prompt.slice(0, 36) || 'جلسة جديدة';
        const session: Session = {
          id,
          title,
          mode,
          status: 'active',
          updatedAt: now,
          messages: [
            { id: crypto.randomUUID(), role: 'user', content: prompt, createdAt: now },
            {
              id: crypto.randomUUID(),
              role: 'assistant',
              content: buildAssistantReply(prompt, mode),
              createdAt: new Date(Date.now() + 1000).toISOString(),
            },
          ],
        };
        setSessions((current) => [session, ...current]);
        setBilling((current) => ({ ...current, usage: Math.min(current.limit, current.usage + 3) }));
        toast.success('تم إنشاء جلسة جديدة داخل hunterx');
      },
      addTask: (title, description, source = 'Manual') => {
        const task: TaskItem = {
          id: crypto.randomUUID(),
          title,
          description,
          priority: 'Medium',
          status: 'Active',
          dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
          source,
        };
        setTasks((current) => [task, ...current]);
        toast.success('تم إنشاء المهمة بنجاح');
      },
      updateTaskStatus: (id, status) => {
        setTasks((current) => current.map((task) => (task.id === id ? { ...task, status } : task)));
        toast.success('تم تحديث حالة المهمة');
      },
      saveMemory: (title, content, linkedSessionId) => {
        const item: MemoryItem = {
          id: crypto.randomUUID(),
          title,
          content,
          linkedSessionId,
          tags: ['saved', 'workspace'],
          type: 'Insight',
          updatedAt: new Date().toISOString(),
        };
        setMemory((current) => [item, ...current]);
        toast.success('تم حفظ العنصر داخل Memory');
      },
      updateProfile: (payload) => {
        setProfile((current) => ({ ...current, ...payload }));
        toast.success('تم حفظ الإعدادات');
      },
      changePlan: (plan) => {
        const limits: Record<BillingState['plan'], number> = {
          Free: 25,
          Pro: 100,
          Business: 250,
        };
        setBilling((current) => ({ ...current, plan, limit: limits[plan] }));
        toast.success(`تم التبديل إلى خطة ${plan}`);
      },
    }),
    [sessions, tasks, memory, billing, profile],
  );

  return <DemoStoreContext.Provider value={value}>{children}</DemoStoreContext.Provider>;
}

export function useDemoStore() {
  const context = useContext(DemoStoreContext);
  if (!context) {
    throw new Error('useDemoStore must be used within DemoStoreProvider');
  }
  return context;
}
