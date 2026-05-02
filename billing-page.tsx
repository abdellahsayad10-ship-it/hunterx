'use client';

import { CreditCard, Receipt, TrendingUp } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';
import { PageHeading } from '@/components/ui/page-heading';
import { ShellCard } from '@/components/ui/shell-card';
import { formatCurrency, formatDate } from '@/lib/utils';

const plans = [
  { name: 'Free', price: 0, limit: 25, seats: '1 seat' },
  { name: 'Pro', price: 29, limit: 100, seats: '3 seats' },
  { name: 'Business', price: 99, limit: 250, seats: '10 seats' },
] as const;

export function BillingPage() {
  const { billing, changePlan } = useDemoStore();

  return (
    <div className="space-y-6">
      <PageHeading
        title="Billing"
        description="إدارة الخطة الحالية، مراقبة الاستهلاك، واستعراض الفواتير ووسائل الدفع ضمن طبقة SaaS جاهزة للتطوير."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
        <ShellCard className="p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"><TrendingUp className="h-6 w-6" /></span>
            <div>
              <h2 className="text-xl font-black text-slate-950">الخطة الحالية</h2>
              <p className="text-sm text-slate-500">Plan: {billing.plan} • التجديد في {formatDate(billing.renewsAt)}</p>
            </div>
          </div>
          <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
            <div className="text-sm text-slate-300">Usage</div>
            <div className="mt-2 text-4xl font-black">{billing.usage}/{billing.limit}</div>
            <div className="mt-4 h-3 rounded-full bg-white/10">
              <div className="h-3 rounded-full bg-gradient-to-r from-primary-400 to-accent-400" style={{ width: `${(billing.usage / billing.limit) * 100}%` }} />
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {plans.map((plan) => (
              <div key={plan.name} className={`rounded-3xl border p-5 ${billing.plan === plan.name ? 'border-primary-200 bg-primary-50' : 'border-slate-200 bg-white'}`}>
                <div className="text-sm font-bold text-primary-700">{plan.name}</div>
                <div className="mt-3 text-3xl font-black text-slate-950">{formatCurrency(plan.price)}</div>
                <div className="mt-1 text-sm text-slate-500">{plan.limit} credits • {plan.seats}</div>
                <button type="button" onClick={() => changePlan(plan.name)} className="soft-button mt-5 w-full">اختيار الخطة</button>
              </div>
            ))}
          </div>
        </ShellCard>

        <div className="grid gap-6">
          <ShellCard className="p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><Receipt className="h-6 w-6" /></span>
              <div>
                <h3 className="text-lg font-black text-slate-950">Invoices</h3>
                <p className="text-sm text-slate-500">آخر فواتير الاشتراك</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {['INV-2026-001', 'INV-2026-002', 'INV-2026-003'].map((invoice, index) => (
                <div key={invoice} className="rounded-2xl border border-slate-200 p-4">
                  <div className="font-bold text-slate-950">{invoice}</div>
                  <div className="mt-1 text-sm text-slate-500">{formatCurrency(index === 0 ? 29 : 99)} • Paid</div>
                </div>
              ))}
            </div>
          </ShellCard>

          <ShellCard className="p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"><CreditCard className="h-6 w-6" /></span>
              <div>
                <h3 className="text-lg font-black text-slate-950">Payment Method</h3>
                <p className="text-sm text-slate-500">Visa ending in 4242</p>
              </div>
            </div>
            <button type="button" className="soft-button mt-5 w-full">Update Card</button>
          </ShellCard>
        </div>
      </div>
    </div>
  );
}
