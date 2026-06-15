'use client';

import Link from 'next/link';
import { Heart, Shield, Users, BookOpen, MessageCircle, BarChart3, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen gradient-bg">
      <header className="container mx-auto px-4 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-teal-400 rounded-xl flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gradient">HeartHeal</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 transition-all"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
          <Link href="/login" className="btn-outline text-sm px-4 py-2">
            Masuk
          </Link>
          <Link href="/register" className="btn-primary text-sm px-4 py-2">
            Daftar
          </Link>
        </div>
      </header>

      <section className="container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-sm text-gray-600 dark:text-gray-400">Platform Self-Healing untuk Remaja Indonesia</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-gray-100 mb-6 leading-tight">
            Kamu Tidak Sendirian.{' '}
            <span className="text-gradient">Kami Ada di Sini.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            HeartHeal membantu kamu memahami dan mengelola kesehatan mental dengan AI supportif, 
            ebook self-healing, dan komunitas yang peduli.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
              Mulai Perjalananmu ❤️
            </Link>
            <Link href="#features" className="btn-outline text-lg px-8 py-4 w-full sm:w-auto">
              Pelajari Lebih Lanjut
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100 mb-12">
          Fitur yang Membantu Kamu
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: MessageCircle,
              title: 'AI Chatbot Supportif',
              description: 'Curhat tanpa takut dijudge. AI kami memahami dan mendampingimu dengan empati.',
              color: 'from-primary-400 to-primary-600',
            },
            {
              icon: BookOpen,
              title: 'Ebook Self-Healing',
              description: 'Materi terstruktur tentang teknik pernapasan, grounding, dan mengelola emosi.',
              color: 'from-teal-400 to-teal-600',
            },
            {
              icon: BarChart3,
              title: 'Mood Tracker',
              description: 'Pantau perjalanan healingmu dengan visualisasi mood harian.',
              color: 'from-lavender-400 to-lavender-600',
            },
            {
              icon: Users,
              title: 'Komunitas Peduli',
              description: 'Berbagi cerita dengan remaja lain yang memahami. moderated oleh psikolog.',
              color: 'from-amber-400 to-orange-500',
            },
            {
              icon: Shield,
              title: 'Krisis Detection',
              description: 'AI mendeteksi tanda-tanda krisis dan langsung mengarahkan ke bantuan profesional.',
              color: 'from-red-400 to-rose-600',
            },
            {
              icon: Heart,
              title: 'Gratis & Aman',
              description: 'Platform ini didukung NGO. Data kamu aman dan tidak dijual.',
              color: 'from-pink-400 to-pink-600',
            },
          ].map((feature, index) => (
            <div key={index} className="card-hover">
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-2xl p-6 max-w-3xl mx-auto text-center">
          <h3 className="text-lg font-semibold text-red-700 dark:text-red-400 mb-2">
            ⚠️ Butuh Bantuan Sekarang?
          </h3>
          <p className="text-red-600 dark:text-red-400 mb-4 text-sm">
            Jika kamu atau seseorang yang kamu kenal sedang dalam krisis, hubungi segera:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:02745147646" className="bg-red-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-red-700 transition">
              Sambas: (0274) 514 7646
            </a>
            <a href="tel:+6281281144144" className="bg-red-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-red-700 transition">
              JBD: +62 812 81 144 144
            </a>
          </div>
        </div>
      </section>

      <footer className="container mx-auto px-4 py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>© 2026 HeartHeal. Platform ini bukan pengganti konseling profesional.</p>
        <p className="mt-2">Didukung oleh NGO & relawan psikolog ❤️</p>
      </footer>
    </div>
  );
}
