import { cn } from '@/lib/utils';

export function ShellCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn('rounded-3xl border border-white/70 bg-white/85 shadow-card backdrop-blur-xl', className)}>{children}</div>;
}
