import React, { useState } from 'react';
import { CheckCircle2, Compass, Home, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { REAL_LIFE_SITUATIONS } from '../data/knowledgeData';
import { soundManager } from '../utils/soundManager';
import { TrafficIllustration } from './TrafficIllustrations';

interface RealLifeChallengeProps {
  onBackHome: () => void;
  onStartGame: () => void;
}

export const RealLifeChallenge: React.FC<RealLifeChallengeProps> = ({
  onBackHome,
  onStartGame,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, 'A' | 'B' | 'C'>>({});

  const handleChoose = (situationId: number, optionId: 'A' | 'B' | 'C') => {
    if (selectedAnswers[situationId] !== undefined) return;
    const situation = REAL_LIFE_SITUATIONS.find((s) => s.id === situationId);
    if (situation && optionId === situation.correctAnswer) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }
    setSelectedAnswers((prev) => ({ ...prev, [situationId]: optionId }));
  };

  const handleReset = () => {
    soundManager.playClick();
    setSelectedAnswers({});
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = REAL_LIFE_SITUATIONS.filter(
    (s) => selectedAnswers[s.id] === s.correctAnswer,
  ).length;

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 sm:py-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_6px_0_0_#D8E6F8] p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#FF8A34] shrink-0">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E]">
                  REAL-LIFE CHALLENGE
                </h1>
                <p className="text-sm sm:text-base font-medium text-[#475569]">
                  Vận dụng kiến thức vào các tình huống giao thông thực tế
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackHome}
                className="min-h-[44px] px-4 py-2.5 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display font-extrabold text-sm sm:text-base rounded-xl border border-[#DCE8F8] inline-flex items-center gap-2 cursor-pointer"
              >
                <Home className="w-4 h-4 text-[#2196F3] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">HOME</span>
              </button>
              <button
                type="button"
                onClick={onStartGame}
                className="min-h-[44px] px-5 py-2.5 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display font-extrabold text-sm sm:text-base rounded-xl shadow-[0_3px_0_0_#1565C0] cursor-pointer whitespace-nowrap"
              >
                START GAME
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 text-sm font-bold tabular-nums">
            <span className="text-[#475569]">
              Completed: {answeredCount} / {REAL_LIFE_SITUATIONS.length} situations · Correct:{' '}
              <span className="text-[#37B76A]">{correctCount}</span>
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-1.5 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] rounded-xl border border-[#DCE8F8] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Try Situations Again</span>
              </button>
            )}
          </div>
        </header>

        <div className="space-y-6">
          {REAL_LIFE_SITUATIONS.map((sit) => {
            const chosen = selectedAnswers[sit.id];
            const isAnswered = chosen !== undefined;
            const isCorrect = chosen === sit.correctAnswer;

            return (
              <section
                key={sit.id}
                className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7 animate-question-enter"
              >
                <div className="flex flex-col md:flex-row gap-5 items-center mb-5">
                  <div className="w-full md:w-[300px] shrink-0 flex justify-center">
                    <TrafficIllustration visual={sit.visual} size="lg" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="font-display text-sm font-extrabold text-[#FF8A34] tracking-wide mb-1.5">
                      {sit.title}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E] leading-snug text-balance">
                      {sit.question}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {sit.options.map((opt) => {
                    const isPicked = chosen === opt.id;
                    const isRight = opt.id === sit.correctAnswer;

                    let cardClass =
                      'bg-[#F8FAFC] border-2 border-[#DCE8F8] hover:border-[#2196F3] hover:bg-[#F2F8FF] text-[#16243E] cursor-pointer';
                    if (isAnswered) {
                      if (isRight) {
                        cardClass =
                          'bg-[#ECFDF3] border-2 border-[#37B76A] text-[#14532D] cursor-default';
                      } else if (isPicked) {
                        cardClass =
                          'bg-[#FEF2F2] border-2 border-[#F15B5B] text-[#7F1D1D] cursor-default';
                      } else {
                        cardClass =
                          'bg-[#F8FAFC] border-2 border-[#E2E8F0] text-[#94A3B8] cursor-default';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleChoose(sit.id, opt.id)}
                        className={`min-h-[56px] rounded-2xl px-4 py-3 flex items-center gap-3 text-left transition-all ${cardClass}`}
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#2196F3] text-white font-display font-extrabold flex items-center justify-center shrink-0">
                          {opt.id}
                        </span>
                        <span className="text-base font-bold leading-snug">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`mt-5 rounded-2xl p-4 sm:p-5 border-2 ${
                      isCorrect
                        ? 'bg-[#ECFDF3] border-[#37B76A]'
                        : 'bg-[#FEF2F2] border-[#F15B5B]'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-[#37B76A]" aria-hidden="true" />
                          <span className="font-display text-lg font-extrabold text-[#14532D]">
                            CORRECT! ({sit.correctAnswer}. {sit.options.find((o) => o.id === sit.correctAnswer)?.text})
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-[#F15B5B]" aria-hidden="true" />
                          <span className="font-display text-lg font-extrabold text-[#7F1D1D]">
                            Đáp án đúng: {sit.correctAnswer}. {sit.options.find((o) => o.id === sit.correctAnswer)?.text}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-medium text-[#1E293B] mb-2">
                      {sit.explanation}
                    </p>
                    <div className="flex items-start gap-2 text-sm font-bold text-[#1565C0] bg-white/80 rounded-xl px-3.5 py-2.5 border border-[#DCE8F8]">
                      <ShieldCheck className="w-5 h-5 text-[#37B76A] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Lời khuyên an toàn: {sit.safetyAdvice}</span>
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
