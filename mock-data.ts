import { BillingState, MemoryItem, ProfileState, Session, TaskItem } from './types';

export const initialSessions: Session[] = [
  {
    id: 's1',
    title: 'خطة إطلاق hunterx',
    mode: 'Strategy',
    status: 'active',
    updatedAt: '2026-05-02T09:00:00.000Z',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'أريد خطة إطلاق SaaS لوكيل hunterx خلال 30 يوم.',
        createdAt: '2026-05-02T09:00:00.000Z',
      },
      {
        id: 'm2',
        role: 'assistant',
        content: 'ممتاز. سأقسم الإطلاق إلى 4 مسارات: المنتج، الهوية، التسعير، وخطة الوصول للسوق مع أولويات أسبوعية واضحة.',
        createdAt: '2026-05-02T09:01:00.000Z',
      },
    ],
  },
  {
    id: 's2',
    title: 'صياغة عرض المستثمرين',
    mode: 'Writing',
    status: 'completed',
    updatedAt: '2026-05-01T14:20:00.000Z',
    messages: [
      {
        id: 'm3',
        role: 'user',
        content: 'حوّل فكرتي إلى narrative واضح لعرض مستثمرين.',
        createdAt: '2026-05-01T14:00:00.000Z',
      },
      {
        id: 'm4',
        role: 'assistant',
        content: 'تم إعداد narrative يوضح المشكلة، الحل، نموذج الإيراد، والميزة التنافسية بأسلوب احترافي.',
        createdAt: '2026-05-01T14:20:00.000Z',
      },
    ],
  },
];

export const initialTasks: TaskItem[] = [
  {
    id: 't1',
    title: 'إكمال صفحة التسعير',
    description: 'مراجعة الـ plans النهائية قبل الإطلاق.',
    priority: 'High',
    status: 'Active',
    dueDate: '2026-05-06',
    source: 'Workspace',
    linkedSessionId: 's1',
  },
  {
    id: 't2',
    title: 'ربط Notion وSlack',
    description: 'تجهيز integrations مبدئية للنظام.',
    priority: 'Medium',
    status: 'Waiting',
    dueDate: '2026-05-10',
    source: 'Manual',
  },
];

export const initialMemory: MemoryItem[] = [
  {
    id: 'mem1',
    title: 'وعد القيمة الأساسي',
    type: 'Insight',
    content: 'hunterx هو وكيل شخصي شامل يجمع التفكير والتنفيذ والتنظيم داخل Workspace واحدة.',
    tags: ['branding', 'positioning'],
    linkedSessionId: 's1',
    updatedAt: '2026-05-02T10:00:00.000Z',
  },
  {
    id: 'mem2',
    title: 'تفضيل النبرة',
    type: 'Fact',
    content: 'المستخدم يفضّل أسلوبًا احترافيًا رسميًا مع وضوح وتنفيذ مباشر.',
    tags: ['persona', 'tone'],
    updatedAt: '2026-05-02T10:05:00.000Z',
  },
];

export const initialBilling: BillingState = {
  plan: 'Pro',
  usage: 74,
  limit: 100,
  renewsAt: '2026-06-01T00:00:00.000Z',
};

export const initialProfile: ProfileState = {
  name: 'Hunterx Owner',
  email: 'owner@hunterx.ai',
  title: 'Founder',
  language: 'العربية',
  timezone: 'Africa/Cairo',
  tone: 'احترافي رسمي',
  defaultMode: 'Balanced',
};
