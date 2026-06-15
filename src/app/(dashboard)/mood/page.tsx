'use client';

import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { MOOD_EMOJIS, MOOD_TRIGGERS } from '@/lib/constants';
import { MoodLog } from '@/types';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const STORAGE_KEY = 'heartheal_mood_logs';

export default function MoodPage() {
  const [logs, setLogs] = useState<MoodLog[]>([]);
  const [showLogModal, setShowLogModal] = useState(false);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [selectedTrigger, setSelectedTrigger] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [viewRange, setViewRange] = useState<7 | 14 | 30>(7);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setLogs(JSON.parse(stored));
    }
  }, []);

  const saveLogs = (newLogs: MoodLog[]) => {
    setLogs(newLogs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newLogs));
  };

  const logMood = () => {
    if (!selectedMood) return;

    const newLog: MoodLog = {
      id: Date.now().toString(),
      user_id: 'local',
      mood_score: selectedMood,
      trigger: selectedTrigger || undefined,
      notes: notes || undefined,
      logged_date: new Date().toISOString().split('T')[0],
      created_at: new Date().toISOString(),
    };

    saveLogs([newLog, ...logs]);
    setShowLogModal(false);
    setSelectedMood(null);
    setSelectedTrigger('');
    setNotes('');
  };

  const recentLogs = logs.slice(0, viewRange).reverse();

  const chartData = {
    labels: recentLogs.map(log => {
      const date = new Date(log.logged_date);
      return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    }),
    datasets: [
      {
        label: 'Mood Score',
        data: recentLogs.map(log => log.mood_score),
        borderColor: '#ec4899',
        backgroundColor: 'rgba(236, 72, 153, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#ec4899',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        min: 0,
        max: 6,
        ticks: {
          stepSize: 1,
          callback: function(value: string | number) {
            const moods: Record<number, string> = { 1: '😞', 2: '😔', 3: '😐', 4: '🙂', 5: '😊' };
            return moods[Number(value)] || '';
          },
        },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  const averageMood = recentLogs.length > 0
    ? (recentLogs.reduce((sum, log) => sum + log.mood_score, 0) / recentLogs.length).toFixed(1)
    : '-';

  const moodCounts = MOOD_EMOJIS.map(mood => ({
    ...mood,
    count: logs.filter(l => l.mood_score === mood.score).length,
  }));

  const getMoodEmoji = (score: number) => {
    return MOOD_EMOJIS.find(m => m.score === score)?.emoji || '😐';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Mood Tracker</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Pantau perjalanan healingmu</p>
        </div>
        <button
          onClick={() => setShowLogModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Log Mood
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <p className="text-3xl mb-1">{getMoodEmoji(Math.round(Number(averageMood) || 3))}</p>
          <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{averageMood}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Rata-rata Mood</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-primary-500">{logs.length}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Total Log</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-teal-500">
            {logs.filter(l => {
              const d = new Date(l.logged_date);
              const now = new Date();
              return d.toDateString() === now.toDateString();
            }).length}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Hari Ini</p>
        </div>
        <div className="card text-center">
          <p className="text-2xl font-bold text-lavender-500">
            {logs.length >= 2 ? logs.length : 0}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Hari Berturut</p>
        </div>
      </div>

      {recentLogs.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 dark:text-gray-100">Trend Mood</h2>
            <div className="flex gap-2">
              {[7, 14, 30].map(range => (
                <button
                  key={range}
                  onClick={() => setViewRange(range as 7 | 14 | 30)}
                  className={`px-3 py-1 rounded-lg text-sm ${
                    viewRange === range
                      ? 'bg-primary-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {range} hari
                </button>
              ))}
            </div>
          </div>
          <div className="h-64">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      )}

      <div className="card">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">Riwayat Mood</h2>
        {logs.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">Belum ada log mood.</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Mulai catat mood harianmu!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.slice(0, 10).map(log => (
              <div key={log.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <span className="text-2xl">{getMoodEmoji(log.mood_score)}</span>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 dark:text-gray-200">
                    {new Date(log.logged_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </p>
                  {log.trigger && (
                    <span className="text-xs bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded-full">
                      {log.trigger}
                    </span>
                  )}
                  {log.notes && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{log.notes}</p>}
                </div>
                <span className="text-lg font-bold text-primary-500">{log.mood_score}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">Distribusi Mood</h2>
        <div className="space-y-2">
          {moodCounts.map(mood => (
            <div key={mood.score} className="flex items-center gap-3">
              <span className="text-xl w-8">{mood.emoji}</span>
              <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full transition-all"
                  style={{
                    width: logs.length > 0 ? `${(mood.count / logs.length) * 100}%` : '0%',
                  }}
                />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 w-8 text-right">{mood.count}</span>
            </div>
          ))}
        </div>
      </div>

      {showLogModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Log Mood Hari Ini</h2>
              <button
                onClick={() => setShowLogModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Bagaimana perasaanmu?
                </label>
                <div className="flex justify-center gap-3">
                  {MOOD_EMOJIS.map(mood => (
                    <button
                      key={mood.score}
                      onClick={() => setSelectedMood(mood.score)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                        selectedMood === mood.score
                          ? 'bg-primary-100 dark:bg-primary-900 ring-2 ring-primary-500 scale-110'
                          : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                      }`}
                    >
                      <span className="text-3xl">{mood.emoji}</span>
                      <span className="text-xs text-gray-600 dark:text-gray-400">{mood.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Trigger (opsional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {MOOD_TRIGGERS.map(trigger => (
                    <button
                      key={trigger}
                      onClick={() => setSelectedTrigger(selectedTrigger === trigger ? '' : trigger)}
                      className={`px-3 py-1.5 rounded-full text-sm transition ${
                        selectedTrigger === trigger
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {trigger}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Catatan (opsional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="input-field resize-none"
                  rows={3}
                  placeholder="Ceritakan sedikit tentang harimu..."
                />
              </div>

              <button
                onClick={logMood}
                disabled={!selectedMood}
                className="btn-primary w-full"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
