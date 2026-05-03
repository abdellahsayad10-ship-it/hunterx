import { BadgeDollarSign, BrainCircuit, House, ListTodo, MessageSquareText, Settings } from 'lucide-react';

export const mainNav = [
  { href: '/app', label: 'Dashboard Home', icon: House },
  { href: '/app/workspace', label: 'Agent Workspace', icon: MessageSquareText },
  { href: '/app/tasks', label: 'Tasks', icon: ListTodo },
  { href: '/app/memory', label: 'Memory', icon: BrainCircuit },
  { href: '/app/billing', label: 'Billing', icon: BadgeDollarSign },
  { href: '/app/settings', label: 'Settings', icon: Settings },
] as const;
