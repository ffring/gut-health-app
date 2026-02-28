'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface TabItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function IconHome({ active }: { active: boolean }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'text-primary' : 'text-text-secondary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z" />
    </svg>
  );
}

function IconChat({ active }: { active: boolean }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'text-primary' : 'text-text-secondary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}

function IconLessons({ active }: { active: boolean }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'text-primary' : 'text-text-secondary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  );
}

function IconNutritionist({ active }: { active: boolean }) {
  return (
    <svg className={`w-6 h-6 ${active ? 'text-primary' : 'text-text-secondary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

const tabs: TabItem[] = [
  { href: '/dashboard', label: 'Обзор', icon: <IconHome active={false} /> },
  { href: '/dashboard/chat', label: 'AI-нутрик', icon: <IconChat active={false} /> },
  { href: '/dashboard/lessons', label: 'Уроки', icon: <IconLessons active={false} /> },
  { href: '/dashboard/nutritionist', label: 'Нутрициолог', icon: <IconNutritionist active={false} /> },
];

const activeIcons: Record<string, React.ReactNode> = {
  '/dashboard': <IconHome active={true} />,
  '/dashboard/chat': <IconChat active={true} />,
  '/dashboard/lessons': <IconLessons active={true} />,
  '/dashboard/nutritionist': <IconNutritionist active={true} />,
};

export default function MobileNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#EEEEEE] md:hidden">
      <div className="flex items-center justify-around h-16 px-1">
        {tabs.map((tab) => {
          const active = isActive(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 text-center min-w-[60px] transition-colors"
            >
              {/* Icon — swap active/inactive version */}
              {active ? activeIcons[tab.href] : tab.icon}

              {/* Label */}
              <span
                className={`text-[10px] leading-tight font-medium ${
                  active ? 'text-primary' : 'text-text-secondary'
                }`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {tab.label}
              </span>

              {/* Active dot indicator */}
              {active && (
                <span className="w-1 h-1 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Safe area spacer for notched phones */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
