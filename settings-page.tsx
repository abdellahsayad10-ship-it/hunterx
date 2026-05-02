'use client';

import { useState } from 'react';
import { ShieldCheck, SlidersHorizontal, UserCircle2 } from 'lucide-react';
import { useDemoStore } from '@/components/providers/demo-store';
import { PageHeading } from '@/components/ui/page-heading';
import { ShellCard } from '@/components/ui/shell-card';
import { AgentMode } from '@/lib/types';

const tabs = ['Profile', 'Agent Preferences', 'Security'] as const;

export function SettingsPage() {
  const { profile, updateProfile } = useDemoStore();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('Profile');

  return (
    <div className="space-y-6">
      <PageHeading
        title="Settings"
        description="إدارة الحساب، شخصية الوكيل، تفضيلات Workspace، والإعدادات الأمنية ضمن بنية SaaS قابلة للتوسعة."
      />

      <div className="flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`rounded-full px-4 py-2 text-sm font-bold ${activeTab === tab ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-600'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Profile' ? (
        <ShellCard className="p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"><UserCircle2 className="h-6 w-6" /></span>
            <div>
              <div className="text-xl font-black text-slate-950">Profile</div>
              <div className="text-sm text-slate-500">تخصيص بيانات الحساب الرئيسية</div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input value={profile.name} onChange={(e) => updateProfile({ name: e.target.value })} className="h-14 rounded-2xl border border-slate-200 px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
            <input value={profile.email} onChange={(e) => updateProfile({ email: e.target.value })} className="h-14 rounded-2xl border border-slate-200 px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
            <input value={profile.title} onChange={(e) => updateProfile({ title: e.target.value })} className="h-14 rounded-2xl border border-slate-200 px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
            <input value={profile.timezone} onChange={(e) => updateProfile({ timezone: e.target.value })} className="h-14 rounded-2xl border border-slate-200 px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
          </div>
        </ShellCard>
      ) : null}

      {activeTab === 'Agent Preferences' ? (
        <ShellCard className="p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600"><SlidersHorizontal className="h-6 w-6" /></span>
            <div>
              <div className="text-xl font-black text-slate-950">Agent Preferences</div>
              <div className="text-sm text-slate-500">حدد النبرة والـ mode الافتراضي لسلوك hunterx.</div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input value={profile.tone} onChange={(e) => updateProfile({ tone: e.target.value })} className="h-14 rounded-2xl border border-slate-200 px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100" />
            <select value={profile.defaultMode} onChange={(e) => updateProfile({ defaultMode: e.target.value as AgentMode })} className="h-14 rounded-2xl border border-slate-200 px-4 outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-100">
              {['Balanced', 'Planning', 'Research', 'Writing', 'Business', 'Execution', 'Strategy'].map((mode) => (
                <option key={mode} value={mode}>{mode}</option>
              ))}
            </select>
          </div>
        </ShellCard>
      ) : null}

      {activeTab === 'Security' ? (
        <ShellCard className="p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-700"><ShieldCheck className="h-6 w-6" /></span>
            <div>
              <div className="text-xl font-black text-slate-950">Security</div>
              <div className="text-sm text-slate-500">حقل جاهز لتوصيل 2FA وsession management لاحقًا.</div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <button type="button" className="soft-button">Change Password</button>
            <button type="button" className="soft-button">Enable 2FA</button>
            <button type="button" className="soft-button">View Active Sessions</button>
            <button type="button" className="soft-button">Sign out all devices</button>
          </div>
        </ShellCard>
      ) : null}
    </div>
  );
}
