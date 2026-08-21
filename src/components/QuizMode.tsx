import React, { useState, useMemo } from 'react';
import { EcgCondition } from '../types';
import { EcgGridBackground } from './EcgGridBackground';
import { generateEcgSamples, pointsToSvgPath } from '../utils/ecgGenerator';
import { CheckCircle, XCircle, Award, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';

interface QuizModeProps {
  conditions: EcgCondition[];
  onOpenDetail: (cond: EcgCondition) => void;
}

export const QuizMode: React.FC<QuizModeProps> = ({ conditions, onOpenDetail }) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [completed, setCompleted] = useState<boolean>(false);

  // Shuffle order of conditions for the quiz
  const [quizOrder] = useState<EcgCondition[]>(() => {
    return [...conditions].sort(() => Math.random() - 0.5);
  });

  const currentQuestion = quizOrder[currentIdx];

  // Generate 4 randomized options (1 correct, 3 distractors)
  const options = useMemo(() => {
    if (!currentQuestion) return [];
    const others = conditions.filter((c) => c.id !== currentQuestion.id);
    const shuffledOthers = [...others].sort(() => Math.random() - 0.5).slice(0, 3);
    return [...shuffledOthers, currentQuestion].sort(() => Math.random() - 0.5);
  }, [currentQuestion, conditions]);

  // Waveform SVG path for current question
  const svgPath = useMemo(() => {
    if (!currentQuestion) return '';
    const samples = generateEcgSamples(currentQuestion.id, 3.5, 200);
    return pointsToSvgPath(samples, 700, 120, 0.7);
  }, [currentQuestion]);

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    setIsAnswered(true);
    if (optionId === currentQuestion.id) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizOrder.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / quizOrder.length) * 100);
    return (
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <Award className="w-9 h-9" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Test Tamamlandı!</h2>
        <p className="text-sm text-slate-600 mb-6">
          10 EKQ ritmindən <span className="font-bold text-slate-900">{score}</span> ədədini düzgün müəyyən etdiniz ({percentage}%).
        </p>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6 text-left text-xs">
          <h3 className="font-bold text-slate-800 mb-2">Qiymətləndirmə:</h3>
          {percentage >= 90 ? (
            <p className="text-emerald-700 font-medium">Əla nəticə! EKQ əsasları və ritm diaqnostikasında yüksək hazırlıq səviyyəsi.</p>
          ) : percentage >= 70 ? (
            <p className="text-blue-700 font-medium">Yaxşı nəticə! Bəzi kritik ritmləri (VT, VF, STEMI) yenidən təkrarlamaq faydalı olar.</p>
          ) : (
            <p className="text-amber-700 font-medium">EKQ bələdçisini və dalğa xüsusiyyətlərini yenidən gözdən keçirməyiniz tövsiyə olunur.</p>
          )}
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl inline-flex items-center gap-2 transition-colors shadow-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Yenidən Başla
        </button>
      </div>
    );
  }

  return (
    <div id="quiz-section" className="max-w-3xl mx-auto flex flex-col gap-5">
      {/* Progress Bar */}
      <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
        <span>Sual {currentIdx + 1} / {quizOrder.length}</span>
        <span>Xal: {score}</span>
      </div>

      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div
          className="bg-blue-600 h-full transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / quizOrder.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            Aşağıdakı EKQ lentində hansı ritm qeydə alınıb?
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Dalğa formasını, ritmin müntəzəmliyini və P-QRS-T komplekslərini qiymətləndirin:
          </p>
        </div>

        {/* ECG Strip */}
        <div className="h-28 sm:h-36 w-full rounded-xl overflow-hidden border border-slate-300 shadow-inner">
          <EcgGridBackground
            idPrefix={`quiz-${currentQuestion.id}`}
            theme="paper"
            className="w-full h-full flex items-center justify-center"
          >
            <svg
              className="w-full h-full"
              viewBox="0 0 700 120"
              preserveAspectRatio="none"
            >
              <path
                d={svgPath}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </EcgGridBackground>
        </div>

        {/* Options List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          {options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isCorrect = opt.id === currentQuestion.id;

            let buttonClass = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';
            if (isAnswered) {
              if (isCorrect) {
                buttonClass = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
              } else if (isSelected && !isCorrect) {
                buttonClass = 'bg-rose-100 border-rose-400 text-rose-950';
              } else {
                buttonClass = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt.id)}
                className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${buttonClass}`}
              >
                <span>{opt.title}</span>
                {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Answer Feedback & Explanation */}
        {isAnswered && (
          <div className="mt-2 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-2 text-xs animate-fadeIn">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900">
                Düzgün Cavab: {currentQuestion.title}
              </span>
              <button
                type="button"
                onClick={() => onOpenDetail(currentQuestion)}
                className="text-blue-600 hover:text-blue-700 underline font-medium"
              >
                Ritm haqqında ətraflı bax
              </button>
            </div>
            <p className="text-slate-700 leading-relaxed font-sans">
              <span className="font-semibold">Klinik təsvir:</span> {currentQuestion.subtitleDoc}
            </p>

            <div className="flex justify-end mt-2">
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span>Növbəti Sual</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
