'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, BrainCircuit, LockKeyhole } from 'lucide-react';
import { toast } from 'sonner';
import { ShellCard } from '@/components/ui/shell-card';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('owner@hunterx.ai');
  const [password, setPassword] = useState('hunterx-demo');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      toast.error('أدخل البريد وكلمة المرور للمتابعة');
      return;
    }
    toast.success('تم تسجيل الدخول التجريبي');
    router.push('/app');
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="absolute inset-0 -z-10 bg-mesh" />
      <div className="grid w-full max-w-6xl gap-6 lg:grid-cols-[.95fr_1.05fr]">
        <div className="hidden rounded-[2rem] bg-slate-950 p-10 text-white shadow-soft lg:block">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500">
              <BrainCircuit className="h-6 w-6" />
            </span>
            <div>
              <div className="text-xl font-black">hunterx</div>
              <div className="text-sm text-slate-400">Agent SaaS Platform</div>
            </div>
          </div>
          <h1 className="mt-12 text-4xl font-black leading-[1.3]">ادخل إلى منصة التحكم الخاصة بالوكيل الذكي والتشغيل اليومي</h1>
          <p className="mt-5 max-w-lg text-base leading-8 text-slate-300">هذه النسخة جاهزة كمنصة SaaS أمامية، وتشمل Landing + Auth + Dashboard + Workspace + Tasks + Memory + Billing + Settings.</p>
          <div className="mt-8 grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">جلسات، مهام، ميموري، وخطط تسعير ضمن تجربة موحدة.</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">واجهة عربية RTL مناسبة للتحويل إلى منتج حقيقي.</div>
          </div>
        </div>

        <ShellCard className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
              <LockKeyhole className="h-6 w-6" />
            </span>
            <div>
              <div className="text-xl font-black text-slate-950">تسجيل الدخول</div>
              <div className="text-sm text-slate-500">مسار auth تجريبي لاختبار الدخول للمنصة</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-bold text-slate-700">البريد الإلكتروني</label>
              <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
            </div>
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-bold text-slate-700">كلمة المرور</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
            </div>
            <button type="submit" className="gradient-button w-full">دخول إلى hunterx</button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
            <span>بيانات تجريبية جاهزة داخل النموذج</span>
            <Link href="/" className="inline-flex items-center gap-2 font-semibold text-primary-700">
              الرجوع للواجهة التعريفية
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </ShellCard>
      </div>
    </main>
  );
}
