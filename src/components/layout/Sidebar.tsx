'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, MessageCircle, BookOpen, BarChart3, Users, ClipboardCheck, Home } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

const navItems = [
  { href: '/dashboard', label: 'Beranda', icon: Home },
  { href: '/chat', label: 'Chat', icon: MessageCircle },
  { href: '/ebook', label: 'Ebook', icon: BookOpen },
  { href: '/mood', label: 'Mood', icon: BarChart3 },
  { href: '/forum', label: 'Forum', icon: Users },
  { href: '/assessment', label: 'Tes', icon: ClipboardCheck },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700 shadow-sm z-50 flex flex-col">
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-teal-400 rounded-xl flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gradient">HeartHeal</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-primary-50 text-primary-600 font-medium shadow-sm dark:bg-primary-950 dark:text-primary-400'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-500' : ''}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-700 space-y-3">
        <DarkModeToggle />
        <div className="card bg-gradient-to-br from-primary-50 to-teal-50 dark:from-primary-950 dark:to-teal-950 border-0">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Butuh bantuan sekarang?</p>
          <a
            href="tel:+6281281144144"
            className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            Hubungi Hotline →
          </a>
        </div>
      </div>
    </aside>
  );
}
