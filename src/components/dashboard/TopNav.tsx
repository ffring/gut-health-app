'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

interface NavItem {
  href: string;
  label: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Обзор' },
  { href: '/dashboard/chat', label: 'AI-нутрициолог' },
  { href: '/dashboard/lessons', label: 'Уроки' },
  { href: '/dashboard/nutritionist', label: 'Нутрициолог' },
  { href: '/dashboard/admin', label: 'Админка', adminOnly: true },
];

interface TopNavProps {
  userName: string;
}

export default function TopNav({ userName }: TopNavProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
    return pathname.startsWith(href);
  };

  const initials = userName
    .split(' ')
    .map((n) => n.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="bg-white border-b border-[#EEEEEE] sticky top-0 z-40">
      {/* Main nav row */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
            <span
              className="text-xl md:text-2xl tracking-wide text-primary"
              style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}
            >
              WELLNESS CLUB
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.filter(item => !item.adminOnly).map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[13px] font-medium tracking-wide uppercase transition-colors ${
                    active
                      ? 'text-primary'
                      : 'text-text-secondary hover:text-text'
                  }`}
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side: user info (desktop) + burger (mobile) */}
          <div className="flex items-center gap-3">
            {/* User avatar + name — desktop only */}
            <div className="hidden md:flex items-center gap-3">
              <span className="text-sm text-text-secondary" style={{ fontFamily: 'var(--font-body)' }}>
                {userName}
              </span>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                {initials || 'U'}
              </div>
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-surface-alt transition-colors cursor-pointer"
              aria-label="Меню"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#EEEEEE] animate-fade-in">
          <div className="px-5 py-3 space-y-1">
            {/* User info */}
            <div className="flex items-center gap-3 py-3 mb-2 border-b border-[#EEEEEE]">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-medium">
                {initials || 'U'}
              </div>
              <span className="text-sm font-medium text-text">{userName}</span>
            </div>

            {/* Nav links */}
            {navItems.filter(item => !item.adminOnly).map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'text-primary bg-primary-light'
                      : 'text-text-secondary hover:text-text hover:bg-surface-alt'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
