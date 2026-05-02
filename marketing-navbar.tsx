import Link from 'next/link';
import { ArrowLeft, BrainCircuit } from 'lucide-react';

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-slate-50/85 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-soft">
            <BrainCircuit className="h-5 w-5" />
          </span>
          <div>
            <div className="text-base font-black text-slate-950">hunterx</div>
            <div className="text-xs text-slate-500">AI Agent OS</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          <a href="#product" className="transition hover:text-primary-700">المنتج</a>
          <a href="#modules" className="transition hover:text-primary-700">الموديولات</a>
          <a href="#plans" className="transition hover:text-primary-700">الخطط</a>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/auth/sign-in" className="soft-button hidden sm:inline-flex">تسجيل الدخول</Link>
          <Link href="/app" className="gradient-button">
            افتح المنصة
            <ArrowLeft className="mr-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
