import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Home,
  Star,
  XCircle,
} from 'lucide-react';
import {
  POINTS_PER_QUESTION,
  type OptionId,
  type QuizQuestion,
} from '../data/questions';
import { getComboLabel } from '../utils/gameLogic';
import { TrafficIllustration } from './TrafficIllustrations';

interface QuizScreenProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  score: number;
  selectedOption: OptionId | undefined;
  currentCombo: number;
  mode: 'OFFICIAL' | 'PRACTICE';
  onSelectOption: (optionId: OptionId) => void;
  onNextQuestion: () => void;
  onGoHome: () => void;
  onBackToResults?: () => void;
}

const OPTION_ACCENTS: Record<OptionId, string> = {
  A: 'bg-[#2196F3] text-white',
  B: 'bg-[#FF8A34] text-white',
  C: 'bg-[#37B76A] text-white',
  D: 'bg-[#EAB308] text-[#16243E]',
  E: 'bg-[#6366F1] text-white',
  F: 'bg-[#F15B5B] text-white',
};

export const QuizScreen: React.FC<QuizScreenProps> = ({
  question,
  questionIndex,
  totalQuestions,
  score,
  selectedOption,
  currentCombo,
  mode,
  onSelectOption,
  onNextQuestion,
  onGoHome,
  onBackToResults,
}) => {
  const isAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === question.correctAnswer;
  const questionNumber = questionIndex + 1;
  const completedCount = isAnswered ? questionNumber : questionIndex;
  const progressPercent = (questionNumber / totalQuestions) * 100;
  const comboBanner = isAnswered && isCorrect ? getComboLabel(currentCombo) : null;
  const correctOptionObj = question.options.find((o) => o.id === question.correctAnswer);
  const feedbackRef = useRef<HTMLDivElement | null>(null);

  // Smoothly scroll feedback & NEXT QUESTION button into view on mobile screens
  useEffect(() => {
    if (isAnswered && feedbackRef.current) {
      feedbackRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isAnswered]);

  // Keyboard support for classroom/desktop ease of use (A-F / 1-6 to answer, Enter to advance)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (!isAnswered) {
        const key = event.key.toUpperCase();
        const byLetter = question.options.find((o) => o.id === key);
        if (byLetter) {
          event.preventDefault();
          onSelectOption(byLetter.id);
          return;
        }
        const numIdx = Number(event.key) - 1;
        if (Number.isInteger(numIdx) && numIdx >= 0 && numIdx < question.options.length) {
          event.preventDefault();
          onSelectOption(question.options[numIdx].id);
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        onNextQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswered, onNextQuestion, onSelectOption, question.options]);

  return (
    <div className="min-h-screen flex flex-col px-3 py-4 sm:px-6 sm:py-6">
      {/* Top Game HUD */}
      <header className="w-full max-w-4xl mx-auto mb-4 sm:mb-6 bg-white rounded-2xl border-2 border-[#D8E6F8] px-4 py-3.5 sm:px-6 sm:py-4 shadow-[0_4px_0_0_#D8E6F8]">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 mb-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Quay về trang chủ"
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display font-extrabold text-sm border border-[#DCE8F8] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
            >
              <Home className="w-4 h-4 text-[#2196F3] shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">HOME</span>
            </button>

            {mode === 'PRACTICE' && onBackToResults && (
              <button
                type="button"
                onClick={onBackToResults}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] font-display font-extrabold text-sm border border-[#FED7AA] inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">RESULTS</span>
              </button>
            )}

            <div className="font-display text-base sm:text-xl font-extrabold text-[#16243E] tracking-tight whitespace-nowrap hidden sm:block">
              {mode === 'PRACTICE' ? 'PRACTISE MISTAKES' : 'TRAFFIC SIGN DETECTIVE'}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 text-sm sm:text-base font-bold tabular-nums">
            <span className="text-[#2196F3] whitespace-nowrap">
              ROUND {question.round}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              /
            </span>
            <span className="text-[#16243E] whitespace-nowrap">
              QUESTION {questionNumber}/{totalQuestions}
            </span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#37B76A] font-extrabold whitespace-nowrap">
              {mode === 'PRACTICE' ? `PRACTICE: ${score} PTS` : `SCORE: ${score} POINTS`}
            </span>
            {currentCombo >= 2 && (
              <>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#FF8A34] font-extrabold inline-flex items-center gap-1 whitespace-nowrap">
                  <Flame className="w-4 h-4 fill-[#FF8A34]" aria-hidden="true" />
                  <span>COMBO x{currentCombo}</span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div
            className="w-full h-3.5 bg-[#E6F0FA] rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={questionNumber}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label={`Question ${questionNumber} of ${totalQuestions}`}
          >
            <div
              className={`h-full rounded-full transition-all duration-200 ${
                mode === 'PRACTICE' ? 'bg-[#FF8A34]' : 'bg-[#2196F3]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] tabular-nums">
            <span>
              ROUND {question.round}: {question.roundTitle}
            </span>
            <span>
              {completedCount}/{totalQuestions} answered
            </span>
          </div>
        </div>
      </header>

      {/* Active Question Stage */}
      <main className="w-full max-w-4xl mx-auto flex-1 flex flex-col justify-start">
        <div
          key={`${mode}-${question.id}`}
          className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-8 animate-question-enter"
        >
          {/* Visual & Question Prompt */}
          {question.visualMode === 'large-sign' && (
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7">
              <div className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-3xl p-5 sm:p-6 mb-5 flex items-center justify-center">
                <TrafficIllustration visual={question.visual} size="lg" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E] text-balance">
                {question.question}
              </h2>
            </div>
          )}

          {question.visualMode === 'small-sign' && (
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6 sm:mb-7 bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-2xl p-4 sm:p-6">
              <div className="shrink-0 bg-white rounded-2xl p-3 border border-[#DCE8F8]">
                <TrafficIllustration visual={question.visual} size="sm" />
              </div>
              <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[#16243E] text-center sm:text-left text-balance">
                {question.question}
              </h2>
            </div>
          )}

          {question.visualMode === 'scene' && (
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7">
              <div className="mb-5 flex justify-center w-full">
                <TrafficIllustration visual={question.visual} size="lg" />
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E] max-w-2xl leading-snug text-balance">
                {question.question}
              </h2>
            </div>
          )}

          {/* Answer Options */}
          <div
            className={
              question.options.length === 6
                ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4'
                : 'grid grid-cols-1 gap-3 sm:gap-3.5 max-w-2xl mx-auto'
            }
          >
            {question.options.map((option) => {
              const isChosen = selectedOption === option.id;
              const isRightOption = option.id === question.correctAnswer;

              let cardClasses =
                'bg-white border-2 border-[#D8E6F8] hover:border-[#2196F3] hover:bg-[#F7FBFF] text-[#16243E] shadow-[0_3px_0_0_#D8E6F8] cursor-pointer active:translate-y-0.5';
              let badgeClasses = OPTION_ACCENTS[option.id];

              if (isAnswered) {
                if (isRightOption) {
                  cardClasses =
                    'bg-[#ECFDF3] border-2 border-[#37B76A] text-[#14532D] shadow-[0_3px_0_0_#37B76A] cursor-default';
                  badgeClasses = 'bg-[#37B76A] text-white';
                } else if (isChosen && !isRightOption) {
                  cardClasses =
                    'bg-[#FEF2F2] border-2 border-[#F15B5B] text-[#7F1D1D] shadow-[0_3px_0_0_#F15B5B] cursor-default';
                  badgeClasses = 'bg-[#F15B5B] text-white';
                } else {
                  cardClasses =
                    'bg-[#F8FAFC] border-2 border-[#E2E8F0] text-[#64748B] opacity-75 cursor-default';
                  badgeClasses = 'bg-[#CBD5E1] text-[#475569]';
                }
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => onSelectOption(option.id)}
                  aria-pressed={isChosen}
                  className={`w-full min-h-[58px] rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928] ${cardClasses}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-xl font-display font-extrabold text-lg flex items-center justify-center shrink-0 ${badgeClasses}`}
                    >
                      {option.id}
                    </span>
                    <span className="text-base sm:text-lg font-bold leading-snug break-words">
                      {option.text}
                    </span>
                  </div>

                  {isAnswered && isRightOption && (
                    <CheckCircle2
                      className="w-6 h-6 text-[#37B76A] shrink-0"
                      aria-label="Correct answer"
                    />
                  )}
                  {isAnswered && isChosen && !isRightOption && (
                    <XCircle
                      className="w-6 h-6 text-[#F15B5B] shrink-0"
                      aria-label="Incorrect choice"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Panel after Answering */}
          {isAnswered && (
            <div
              ref={feedbackRef}
              role="status"
              aria-live="polite"
              className={`mt-6 sm:mt-7 rounded-2xl p-4 sm:p-6 border-2 animate-question-enter ${
                isCorrect
                  ? 'bg-[#ECFDF3] border-[#37B76A]'
                  : 'bg-[#FEF2F2] border-[#F15B5B]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  {comboBanner && (
                    <div className="inline-flex items-center gap-1.5 text-sm sm:text-base font-display font-extrabold text-[#EA580C]">
                      <Flame className="w-5 h-5 fill-[#FF8A34] text-[#FF8A34]" aria-hidden="true" />
                      <span>
                        COMBO x{currentCombo}: {comboBanner}
                      </span>
                    </div>
                  )}

                  {isCorrect ? (
                    <>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Star
                          className="w-6 h-6 text-[#FFC928] fill-[#FFC928] shrink-0"
                          aria-hidden="true"
                        />
                        <CheckCircle2
                          className="w-6 h-6 text-[#37B76A] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-display text-xl sm:text-2xl font-extrabold text-[#14532D]">
                          CORRECT! WELL DONE!
                        </span>
                        <span className="font-display text-lg sm:text-xl font-extrabold text-[#37B76A] tabular-nums">
                          +{POINTS_PER_QUESTION} POINTS
                        </span>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-[#166534]">
                        {question.explanation}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2.5">
                        <XCircle
                          className="w-6 h-6 text-[#F15B5B] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-display text-xl sm:text-2xl font-extrabold text-[#7F1D1D]">
                          NOT QUITE! TRY TO REMEMBER!
                        </span>
                      </div>
                      {correctOptionObj && (
                        <p className="text-sm sm:text-base font-bold text-[#14532D]">
                          Đáp án đúng: {correctOptionObj.id}. {correctOptionObj.text}
                        </p>
                      )}
                      <p className="text-sm sm:text-base font-semibold text-[#7F1D1D]">
                        {question.explanation}
                      </p>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onNextQuestion}
                  className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 bg-[#2196F3] hover:bg-[#1976D2] active:translate-y-0.5 text-white font-display text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#1565C0] hover:shadow-[0_2px_0_0_#1565C0] transition-all duration-150 inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
                >
                  <span className="whitespace-nowrap">NEXT QUESTION</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
