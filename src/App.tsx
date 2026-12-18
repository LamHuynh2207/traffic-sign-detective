/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useState } from 'react';
import { ArrowLeft, CheckCircle2, Home, RotateCcw } from 'lucide-react';
import { HowToPlayModal } from './components/HowToPlayModal';
import { StartScreen } from './components/StartScreen';
import { QUESTIONS, type OptionId } from './data/questions';
import {
  advanceGameQuestion,
  buildOfficialResultSnapshot,
  calculateGameStats,
  createNewGameState,
  selectOptionForCurrentQuestion,
  type AppView,
  type GameState,
  type OfficialResultSnapshot,
} from './utils/gameLogic';

const AchievementsScreen = lazy(() =>
  import('./components/AchievementsScreen').then((m) => ({ default: m.AchievementsScreen })),
);
const KnowledgeCorner = lazy(() =>
  import('./components/KnowledgeCorner').then((m) => ({ default: m.KnowledgeCorner })),
);
const LessonSummary = lazy(() =>
  import('./components/LessonSummary').then((m) => ({ default: m.LessonSummary })),
);
const RealLifeChallenge = lazy(() =>
  import('./components/RealLifeChallenge').then((m) => ({ default: m.RealLifeChallenge })),
);
const QuizScreen = lazy(() =>
  import('./components/QuizScreen').then((m) => ({ default: m.QuizScreen })),
);
const ResultScreen = lazy(() =>
  import('./components/ResultScreen').then((m) => ({ default: m.ResultScreen })),
);

export default function App() {
  const [view, setView] = useState<AppView>('HOME');
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);

  const [gameState, setGameState] = useState<GameState>(() => createNewGameState());
  const [latestOfficialResult, setLatestOfficialResult] =
    useState<OfficialResultSnapshot | null>(null);
  const [practiceState, setPracticeState] = useState<GameState | null>(null);

  const handleStartGame = () => {
    setPracticeState(null);
    setGameState(createNewGameState(QUESTIONS));
    setView('PLAYING');
  };

  const handleSelectOfficialOption = (optionId: OptionId) => {
    setGameState((prev) => selectOptionForCurrentQuestion(prev, optionId));
  };

  const handleNextOfficialQuestion = () => {
    const { nextState, completed } = advanceGameQuestion(gameState);
    if (completed) {
      const snapshot = buildOfficialResultSnapshot(gameState);
      setLatestOfficialResult(snapshot);
      setView('RESULTS');
      return;
    }
    setGameState(nextState);
  };

  const handleStartPracticeMistakes = () => {
    if (!latestOfficialResult || latestOfficialResult.mistakes.length === 0) {
      return;
    }
    const missedBaseQuestions = latestOfficialResult.mistakes
      .map((m) => QUESTIONS.find((q) => q.id === m.question.id))
      .filter((q): q is (typeof QUESTIONS)[number] => q !== undefined);

    setPracticeState(createNewGameState(missedBaseQuestions));
    setView('PRACTICE_MISTAKES');
  };

  const handleSelectPracticeOption = (optionId: OptionId) => {
    setPracticeState((prev) =>
      prev ? selectOptionForCurrentQuestion(prev, optionId) : prev,
    );
  };

  const handleNextPracticeQuestion = () => {
    if (!practiceState) return;
    const { nextState, completed } = advanceGameQuestion(practiceState);
    if (completed) {
      setView('PRACTICE_DONE');
      return;
    }
    setPracticeState(nextState);
  };

  return (
    <>
      {view === 'HOME' && (
        <StartScreen
          onStartGame={handleStartGame}
          onOpenKnowledge={() => setView('KNOWLEDGE')}
          onOpenAchievements={() => setView('ACHIEVEMENTS')}
          onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
          onOpenChallenge={() => setView('CHALLENGE')}
          onOpenSummary={() => setView('SUMMARY')}
        />
      )}

      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center p-6 text-lg font-display font-bold text-[#2196F3]">
            Loading...
          </div>
        }
      >
        {view === 'KNOWLEDGE' && (
          <KnowledgeCorner
            onBackHome={() => setView('HOME')}
            onStartGame={handleStartGame}
            onOpenChallenge={() => setView('CHALLENGE')}
            onOpenSummary={() => setView('SUMMARY')}
          />
        )}

        {view === 'SUMMARY' && (
          <LessonSummary
            onBackHome={() => setView('HOME')}
            onOpenKnowledge={() => setView('KNOWLEDGE')}
            onQuizMe={handleStartGame}
          />
        )}

        {view === 'CHALLENGE' && (
          <RealLifeChallenge
            onBackHome={() => setView('HOME')}
            onStartGame={handleStartGame}
          />
        )}

        {view === 'ACHIEVEMENTS' && (
          <AchievementsScreen
            latestResult={latestOfficialResult}
            onBackHome={() => setView('HOME')}
            onStartGame={handleStartGame}
          />
        )}

        {view === 'PLAYING' && (() => {
          const currentQuestion = gameState.sessionQuestions[gameState.currentIndex];
          const stats = calculateGameStats(gameState.answers, gameState.sessionQuestions);
          return (
            <QuizScreen
              question={currentQuestion}
              questionIndex={gameState.currentIndex}
              totalQuestions={gameState.sessionQuestions.length}
              score={stats.score}
              selectedOption={gameState.answers[currentQuestion.id]}
              currentCombo={gameState.currentCombo}
              mode="OFFICIAL"
              onSelectOption={handleSelectOfficialOption}
              onNextQuestion={handleNextOfficialQuestion}
              onGoHome={() => setView('HOME')}
            />
          );
        })()}

        {view === 'RESULTS' && latestOfficialResult && (
          <ResultScreen
            result={latestOfficialResult}
            onPlayAgain={handleStartGame}
            onPractiseMistakes={handleStartPracticeMistakes}
            onOpenAchievements={() => setView('ACHIEVEMENTS')}
            onBackHome={() => setView('HOME')}
          />
        )}

        {view === 'PRACTICE_MISTAKES' && practiceState && (() => {
          const currentQuestion = practiceState.sessionQuestions[practiceState.currentIndex];
          const practiceStats = calculateGameStats(
            practiceState.answers,
            practiceState.sessionQuestions,
          );
          return (
            <QuizScreen
              question={currentQuestion}
              questionIndex={practiceState.currentIndex}
              totalQuestions={practiceState.sessionQuestions.length}
              score={practiceStats.score}
              selectedOption={practiceState.answers[currentQuestion.id]}
              currentCombo={practiceState.currentCombo}
              mode="PRACTICE"
              onSelectOption={handleSelectPracticeOption}
              onNextQuestion={handleNextPracticeQuestion}
              onGoHome={() => setView('HOME')}
              onBackToResults={() => setView('RESULTS')}
            />
          );
        })()}
      </Suspense>

      {view === 'PRACTICE_DONE' && practiceState && (() => {
        const practiceStats = calculateGameStats(
          practiceState.answers,
          practiceState.sessionQuestions,
        );
        return (
          <main className="min-h-screen flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-xl bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_10px_0_0_#D8E6F8] p-6 sm:p-10 text-center animate-question-enter">
              <CheckCircle2 className="w-14 h-14 text-[#37B76A] mx-auto mb-3" aria-hidden="true" />
              <h1 className="font-display text-3xl font-extrabold text-[#16243E] mb-2">
                PRACTICE COMPLETED!
              </h1>
              <p className="text-base text-[#475569] mb-6">
                Bạn đã hoàn thành phần ôn tập các câu trả lời sai. Điểm luyện tập không làm thay đổi điểm chính thức của lượt chơi trước.
              </p>

              <div className="bg-[#FFF7ED] border-2 border-[#FF8A34] rounded-2xl p-5 mb-7">
                <div className="text-xs font-extrabold text-[#C2410C] mb-1">
                  PRACTICE SCORE
                </div>
                <div className="font-display text-4xl font-extrabold text-[#16243E] tabular-nums">
                  {practiceStats.correctCount} / {practiceStats.totalQuestions}
                </div>
                <div className="text-sm font-bold text-[#9A3412] mt-1 tabular-nums">
                  ({practiceStats.score} practice points)
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setView('RESULTS')}
                  className="min-h-[50px] px-6 py-3 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display font-extrabold rounded-2xl shadow-[0_4px_0_0_#1565C0] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  <span>BACK TO RESULTS</span>
                </button>
                <button
                  type="button"
                  onClick={handleStartGame}
                  className="min-h-[50px] px-6 py-3 bg-[#37B76A] hover:bg-[#2E9E5A] text-white font-display font-extrabold rounded-2xl shadow-[0_4px_0_0_#1F7A43] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" aria-hidden="true" />
                  <span>PLAY AGAIN</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView('HOME')}
                  className="min-h-[50px] px-6 py-3 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display font-extrabold rounded-2xl border-2 border-[#DCE8F8] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Home className="w-5 h-5 text-[#2196F3]" aria-hidden="true" />
                  <span>HOME</span>
                </button>
              </div>
            </div>
          </main>
        );
      })()}

      <HowToPlayModal
        isOpen={isHowToPlayOpen}
        onClose={() => setIsHowToPlayOpen(false)}
      />
    </>
  );
}
