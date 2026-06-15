'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { EBOOK_CHAPTERS } from '@/lib/constants';

export default function EbookPage() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);

  if (selectedChapter !== null) {
    const chapter = EBOOK_CHAPTERS.find(c => c.id === selectedChapter);
    if (!chapter) return null;

    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setSelectedChapter(null)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Kembali</span>
          </button>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Clock className="w-4 h-4" />
            <span>~{chapter.readingTime} menit baca</span>
          </div>
        </div>

        <div className="card">
          <div className="mb-6">
            <span className="text-sm text-primary-500 font-medium">Chapter {chapter.id}</span>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1">{chapter.title}</h1>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">
              {chapter.content.split('\n').map((line, i) => {
                if (line.startsWith('## ')) {
                  return <h2 key={i} className="text-xl font-bold text-gray-800 dark:text-gray-100 mt-8 mb-4">{line.replace('## ', '')}</h2>;
                }
                if (line.startsWith('### ')) {
                  return <h3 key={i} className="text-lg font-semibold text-gray-800 dark:text-gray-100 mt-6 mb-3">{line.replace('### ', '')}</h3>;
                }
                if (line.startsWith('> ')) {
                  return (
                    <div key={i} className="bg-primary-50 dark:bg-primary-950 border-l-4 border-primary-400 p-4 my-4 rounded-r-lg">
                      <p className="text-sm text-primary-800 dark:text-primary-300">{line.replace('> ', '')}</p>
                    </div>
                  );
                }
                if (line.startsWith('- ')) {
                  return <li key={i} className="text-gray-700 dark:text-gray-300 ml-4 mb-1">{line.replace('- ', '')}</li>;
                }
                if (line.match(/^\d+\. /)) {
                  return <li key={i} className="text-gray-700 dark:text-gray-300 ml-4 mb-1 list-decimal">{line.replace(/^\d+\. /, '')}</li>;
                }
                if (line.trim() === '') {
                  return <br key={i} />;
                }
                return <p key={i} className="text-gray-700 dark:text-gray-300 mb-2">{line}</p>;
              })}
            </div>
          </div>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
            {selectedChapter > 1 ? (
              <button
                onClick={() => setSelectedChapter(selectedChapter - 1)}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 transition"
              >
                <ArrowLeft className="w-4 h-4" />
                Chapter Sebelumnya
              </button>
            ) : (
              <div />
            )}
            {selectedChapter < EBOOK_CHAPTERS.length ? (
              <button
                onClick={() => setSelectedChapter(selectedChapter + 1)}
                className="flex items-center gap-2 text-primary-500 hover:text-primary-600 transition font-medium"
              >
                Chapter Selanjutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="text-teal-500 font-medium">🎉 Selesai!</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Ebook Self-Healing</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Materi terstruktur untuk perjalanan healingmu</p>
      </div>

      <div className="card bg-gradient-to-r from-teal-50 to-teal-100 dark:from-teal-950 dark:to-teal-900 border-0">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 dark:text-gray-100">Self-Healing untuk Remaja</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{EBOOK_CHAPTERS.length} chapters • ~{EBOOK_CHAPTERS.reduce((a, c) => a + c.readingTime, 0)} menit total</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {EBOOK_CHAPTERS.map((chapter) => (
          <button
            key={chapter.id}
            onClick={() => setSelectedChapter(chapter.id)}
            className="w-full card-hover text-left flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold text-primary-600 dark:text-primary-400">{chapter.id}</span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-800 dark:text-gray-100">{chapter.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">~{chapter.readingTime} menit baca</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
