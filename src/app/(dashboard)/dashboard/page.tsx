'use client';

import Link from 'next/link';
import { MessageCircle, BookOpen, BarChart3, Users, ClipboardCheck, Heart, Calendar } from 'lucide-react';

const features = [
  {
    icon: MessageCircle,
    title: 'Chat dengan AI',
    description: 'Curhat tanpa takut dijudge',
    href: '/chat',
    color: 'from-primary-400 to-primary-600',
  },
  {
    icon: BookOpen,
    title: 'Baca Ebook',
    description: 'Self-healing step by step',
    href: '/ebook',
    color: 'from-teal-400 to-teal-600',
  },
  {
    icon: BarChart3,
    title: 'Track Mood',
    description: 'Lihat trend perjalananmu',
    href: '/mood',
    color: 'from-lavender-400 to-lavender-600',
  },
  {
    icon: Users,
    title: 'Forum Komunitas',
    description: 'Kamu tidak sendirian',
    href: '/forum',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: ClipboardCheck,
    title: 'Tes Kesehatan Mental',
    description: 'Kenali kondisimu',
    href: '/assessment',
    color: 'from-green-400 to-emerald-500',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
            Halo, Selamat Datang! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Bagaimana kabarmu hari ini?</p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-white dark:bg-gray-800 rounded-xl px-4 py-2 shadow-sm">
          <Calendar className="w-5 h-5 text-primary-500" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
        </div>
      </div>

      <div className="card bg-gradient-to-r from-primary-50 to-lavender-50 dark:from-primary-950 dark:to-lavender-950 border-0">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Mood Check 🌈</h2>
        <div className="flex flex-wrap gap-4">
          {[
            { score: 5, emoji: '😊', label: 'Sangat Baik' },
            { score: 4, emoji: '🙂', label: 'Baik' },
            { score: 3, emoji: '😐', label: 'Biasa' },
            { score: 2, emoji: '😔', label: 'Sedih' },
            { score: 1, emoji: '😞', label: 'Sangat Sedih' },
          ].map((mood) => (
            <Link
              key={mood.score}
              href={`/mood?log=${mood.score}`}
              className="flex flex-col items-center gap-1 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
            >
              <span className="text-3xl">{mood.emoji}</span>
              <span className="text-xs text-gray-600 dark:text-gray-400">{mood.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Fitur HeartHeal</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href} className="card-hover group">
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">{feature.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="card bg-gradient-to-r from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border-0">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">Kamu Hebat Hari Ini</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Setiap langkah kecil adalah kemajuan. Terima kasih sudah ada di sini dan berusaha menjadi lebih baik. 💪
            </p>
          </div>
        </div>
      </div>

      <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-2xl p-4">
        <p className="text-sm text-red-700 dark:text-red-400">
          <strong>Butuh bantuan sekarang?</strong> Hubungi{' '}
          <a href="tel:+6281281144144" className="underline font-medium">Jangan Bunuh Diri: +62 812 81 144 144</a>
          {' '}atau{' '}
          <a href="tel:02745147646" className="underline font-medium">Sambas: (0274) 514 7646</a>
        </p>
      </div>
    </div>
  );
}
