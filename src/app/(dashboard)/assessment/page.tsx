'use client';

import { useState } from 'react';
import { ClipboardCheck, ArrowLeft, ArrowRight, RotateCcw, AlertTriangle } from 'lucide-react';
import { ASSESSMENT_QUESTIONS, getAssessmentResult } from '@/lib/constants';

export default function AssessmentPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(ASSESSMENT_QUESTIONS.length).fill(-1));
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = value;
    setAnswers(newAnswers);
  };

  const goNext = () => {
    if (currentQuestion < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const goPrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restart = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(ASSESSMENT_QUESTIONS.length).fill(-1));
    setShowResult(false);
  };

  const totalScore = answers.reduce((sum, a) => sum + (a >= 0 ? a : 0), 0);
  const result = getAssessmentResult(totalScore);
  const progress = ((currentQuestion + 1) / ASSESSMENT_QUESTIONS.length) * 100;

  if (showResult) {
    const getCategoryColor = (cat: string) => {
      switch (cat) {
        case 'Minimal': return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800';
        case 'Ringan': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800';
        case 'Sedang': return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800';
        case 'Cukup Berat': return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800';
        case 'Berat': return 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-950 border-red-300 dark:border-red-800';
        default: return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
      }
    };

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="card text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-teal-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardCheck className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">Hasil Assessment</h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
            Ini adalah hasil skrining, bukan diagnosis profesional
          </p>

          <div className={`inline-block px-6 py-3 rounded-xl border-2 ${getCategoryColor(result.category)} mb-4`}>
            <p className="text-3xl font-bold">{totalScore}</p>
            <p className="text-sm font-medium">{result.category}</p>
          </div>

          <p className="text-gray-700 dark:text-gray-300 mt-4 text-sm leading-relaxed">
            {result.interpretation}
          </p>
        </div>

        <div className="card">
          <h2 className="font-semibold text-gray-800 dark:text-gray-100 mb-4">Rekomendasi</h2>
          <div className="space-y-3">
            {result.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400">{i + 1}</span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {totalScore >= 15 && (
          <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-700 dark:text-red-400">Perlu Perhatian Serius</p>
                <p className="text-xs text-red-600 dark:text-red-500 mt-1">
                  Hasilmu menunjukkan gejala yang cukup signifikan. Sangat disarankan untuk berbicara dengan profesional.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <a href="tel:+6281281144144" className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition">
                    Hubungi JBD
                  </a>
                  <a href="tel:02745147646" className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 transition">
                    Hubungi Sambas
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="card bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800">
          <p className="text-xs text-amber-700 dark:text-amber-400">
            <strong>Disclaimer:</strong> Assessment ini bukan diagnosis medis. 
            Ini adalah alat skrining untuk membantu kamu memahami kondisi. 
            Untuk diagnosis yang akurat, konsultasi dengan psikolog atau psikiater.
          </p>
        </div>

        <button onClick={restart} className="btn-outline w-full flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" />
          Ulangi Assessment
        </button>
      </div>
    );
  }

  const question = ASSESSMENT_QUESTIONS[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Mental Health Assessment</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Skrining kesehatan mental singkat (~5 menit)</p>
      </div>

      <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
        <p className="text-xs text-amber-700 dark:text-amber-400">
          ⚠️ Ini bukan diagnosis. Hanya alat skrining untuk memahami kondisimu lebih baik.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>Pertanyaan {currentQuestion + 1} dari {ASSESSMENT_QUESTIONS.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary-400 to-teal-400 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-6">
          {question.question}
        </h2>

        <div className="space-y-3">
          {question.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(option.value)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                answers[currentQuestion] === option.value
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  answers[currentQuestion] === option.value
                    ? 'border-primary-500'
                    : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {answers[currentQuestion] === option.value && (
                    <div className="w-3 h-3 bg-primary-500 rounded-full" />
                  )}
                </div>
                <span className="text-sm">{option.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={goPrev}
          disabled={currentQuestion === 0}
          className="btn-outline flex items-center gap-2 disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" />
          Sebelumnya
        </button>
        <button
          onClick={goNext}
          disabled={answers[currentQuestion] < 0}
          className="btn-primary flex items-center gap-2 disabled:opacity-50"
        >
          {currentQuestion === ASSESSMENT_QUESTIONS.length - 1 ? 'Lihat Hasil' : 'Selanjutnya'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
