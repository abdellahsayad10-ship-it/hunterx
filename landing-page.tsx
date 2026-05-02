import Link from 'next/link';
import { ArrowLeft, BadgeDollarSign, Brain, BrainCircuit, CheckCircle2, LayoutDashboard, ListTodo, LockKeyhole, Sparkles } from 'lucide-react';
import { ShellCard } from '@/components/ui/shell-card';
import { formatCurrency } from '@/lib/utils';

const modules = [
  { icon: LayoutDashboard, title: 'Dashboard Home', copy: 'لوحة تنفيذية تعرض الجلسات والمهام والاستهلاك والاقتراحات السريعة.' },
  { icon: BrainCircuit, title: 'Agent Workspace', copy: 'مساحة عمل أساسية للتفاعل مع hunterx وإدارة الجلسات والمخرجات.' },
  { icon: ListTodo, title: 'Tasks', copy: 'تحويل الأفكار والمخرجات إلى مهام قابلة للتتبع والإنجاز.' },
  { icon: Brain, title: 'Memory', copy: 'طبقة معرفة تحفظ الـ insights والملفات والسياق طويل المدى.' },
  { icon: BadgeDollarSign, title: 'Billing', copy: 'خطط، استخدام، فواتير، وواجهة ترقية جاهزة لمنتج SaaS.' },
  { icon: LockKeyhole, title: 'Auth & Settings', copy: 'مسارات دخول، ملف شخصي، إعدادات الوكيل، وأمان الحساب.' },
] as const;

const plans = [
  { name: 'Free', price: 0, desc: 'للتجربة السريعة وبناء أول workflow.' },
  { name: 'Pro', price: 29, desc: 'للأفراد والفرق الصغيرة مع Memory وTasks موسعة.' },
  { name: 'Business', price: 99, desc: 'للشركات والفرق التشغيلية مع limits أعلى وصلاحيات أوسع.' },
] as const;

export function LandingPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-mesh">
        <div className="container grid items-center gap-10 py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white/80 px-4 py-2 text-sm font-semibold text-primary-700 shadow-soft">
              <Sparkles className="h-4 w-4" />
              منصة SaaS احترافية جاهزة لتطوير hunterx
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.25] text-slate-950 sm:text-5xl lg:text-6xl">
              hunterx هو التطبيق الذي يحوّل وكيلك الذكي إلى منصة تشغيل كاملة
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              بنية جاهزة لمنتج SaaS تشمل Dashboard Home وAgent Workspace وTasks وMemory وBilling وSettings، مع تجربة عربية RTL قابلة للتوسعة إلى منتج حقيقي للإطلاق.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/app" className="gradient-button">
                افتح التطبيق الآن
                <ArrowLeft className="mr-2 h-4 w-4" />
              </Link>
              <Link href="/auth/sign-in" className="soft-button">تجربة مسار الدخول</Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Auth وRoles جاهزين</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Workspace + Tasks + Memory</span>
            </div>
          </div>

          <div className="animate-float">
            <ShellCard className="overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-500">Platform Preview</div>
                  <div className="mt-1 text-xl font-black text-slate-950">hunterx Control Center</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">Live Demo</span>
              </div>
              <div className="mt-6 grid gap-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-2xl bg-slate-950 p-4 text-white">
                    <div className="text-xs text-slate-300">Active Tasks</div>
                    <div className="mt-2 text-2xl font-black">12</div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                    <div className="text-xs text-slate-500">Memory Items</div>
                    <div className="mt-2 text-2xl font-black text-slate-950">48</div>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
                    <div className="text-xs text-slate-500">Plan</div>
                    <div className="mt-2 text-2xl font-black text-primary-700">Pro</div>
                  </div>
                </div>
                <div className="rounded-3xl bg-gradient-to-br from-primary-600 to-accent-500 p-5 text-white shadow-soft">
                  <div className="text-sm text-white/80">Workspace Ready</div>
                  <div className="mt-2 text-xl font-black">شات + Context + Outputs + Actions</div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-white/80">
                    <span className="rounded-2xl bg-white/10 px-3 py-2">Save to Memory</span>
                    <span className="rounded-2xl bg-white/10 px-3 py-2">Create Task</span>
                    <span className="rounded-2xl bg-white/10 px-3 py-2">Mode Switch</span>
                  </div>
                </div>
              </div>
            </ShellCard>
          </div>
        </div>
      </section>

      <section id="modules" className="container py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl">كل ما يحتاجه منتج Agentic SaaS في منصة واحدة</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">تم تقسيم hunterx إلى موديولات قابلة للبناء والتوسع وتوصيلها لاحقًا بأي backend أو auth provider أو billing stack.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {modules.map(({ icon: Icon, title, copy }) => (
            <ShellCard key={title} className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
            </ShellCard>
          ))}
        </div>
      </section>

      <section id="plans" className="container py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl">خطط تسعير جاهزة لطبقة الـ SaaS</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">واجهة الخطط والفوترة مبنية داخل المنصة مع مساحة واضحة للترقية والـ usage والـ invoices.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <ShellCard key={plan.name} className="p-6">
              <div className="text-sm font-semibold text-primary-700">{plan.name}</div>
              <div className="mt-4 text-4xl font-black text-slate-950">{formatCurrency(plan.price)}<span className="text-base font-medium text-slate-500">/month</span></div>
              <p className="mt-4 text-sm leading-7 text-slate-600">{plan.desc}</p>
              <Link href="/app/billing" className="soft-button mt-6 w-full">استعرض داخل Billing</Link>
            </ShellCard>
          ))}
        </div>
      </section>
    </main>
  );
}
