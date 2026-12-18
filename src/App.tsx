/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Home, RotateCcw } from 'lucide-react';
import { SoundControl } from './components/SoundControl';
import { StartScreen } from './components/StartScreen';
import { QUESTIONS, type OptionId } from './data/questions';
import {
  DEFAULT_RACE_CONFIG,
  advanceGameQuestion,
  buildOfficialResultSnapshot,
  calculateGameStats,
  createNewGameState,
  selectOptionForCurrentQuestion,
  type AppView,
  type GameState,
  type OfficialResultSnapshot,
  type RaceConfig,
} from './utils/gameLogic';
import { soundManager } from './utils/soundManager';

const HowToPlayModal = lazy(() =>
  import('./components/HowToPlayModal').then((m) => ({ default: m.HowToPlayModal })),
);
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
const RoundCompleteCard = lazy(() =>
  import('./components/RoundCompleteCard').then((m) => ({ default: m.RoundCompleteCard })),
);

export default function App() {
  const [view, setView] = useState<AppView>('HOME');
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [raceConfig, setRaceConfig] = useState<RaceConfig>(() => ({ ...DEFAULT_RACE_CONFIG }));

  const [gameState, setGameState] = useState<GameState>(() =>
    createNewGameState(QUESTIONS, Math.random, DEFAULT_RACE_CONFIG),
  );
  const [completedRound, setCompletedRound] = useState<1 | 2 | null>(null);
  const [latestOfficialResult, setLatestOfficialResult] =
    useState<OfficialResultSnapshot | null>(null);
  const [practiceState, setPracticeState] = useState<GameState | null>(null);

  useEffect(() => {
    return () => {
      soundManager.stopBackgroundMusic();
    };
  }, []);

  const isGameActive =
    view === 'PLAYING' || view === 'ROUND_COMPLETE' || view === 'PRACTICE_MISTAKES';

  const navigateWithClick = (nextView: AppView) => {
    soundManager.playClick();
    if (nextView === 'HOME' || nextView === 'RESULTS') {
      soundManager.stopBackgroundMusic();
    }
    setView(nextView);
  };

  const handleStartGame = () => {
    setPracticeState(null);
    setCompletedRound(null);
    setGameState(createNewGameState(QUESTIONS, Math.random, raceConfig));
    setView('PLAYING');
    soundManager.playEngineStart();
    soundManager.startBackgroundMusic();
  };

  const handleSelectOfficialOption = (optionId: OptionId) => {
    const currentQuestion = gameState.sessionQuestions[gameState.currentIndex];
    if (!currentQuestion || gameState.answers[currentQuestion.id] !== undefined) {
      return;
    }

    const nextState = selectOptionForCurrentQuestion(gameState, optionId);
    setGameState(nextState);

    if (optionId === currentQuestion.correctAnswer) {
      soundManager.playCorrect();
      soundManager.playCollectItem();
      if (nextState.currentCombo === 2) {
        soundManager.playBoost('speed_up');
      } else if (nextState.currentCombo >= 3) {
        soundManager.playBoost('turbo');
      }
    } else if (nextState.speedState === 'shielded') {
      soundManager.playShieldBlock();
    } else {
      soundManager.playWrong();
    }
  };

  const handleNextOfficialQuestion = () => {
    const currentQuestion = gameState.sessionQuestions[gameState.currentIndex];
    if (!currentQuestion || gameState.answers[currentQuestion.id] === undefined) {
      return;
    }

    const { nextState, completed } = advanceGameQuestion(gameState);
    if (completed) {
      const snapshot = buildOfficialResultSnapshot(gameState);
      setLatestOfficialResult(snapshot);
      setView('RESULTS');
      soundManager.playVictory();
      return;
    }

    // Stage 1 completes after Q4 (index 3), Stage 2 completes after Q7 (index 6)
    if (gameState.currentIndex === 3) {
      setGameState(nextState);
      setCompletedRound(1);
      setView('ROUND_COMPLETE');
      soundManager.playRoundComplete();
      return;
    }

    if (gameState.currentIndex === 6) {
      setGameState(nextState);
      setCompletedRound(2);
      setView('ROUND_COMPLETE');
      soundManager.playRoundComplete();
      return;
    }

    soundManager.playClick();
    setGameState(nextState);
  };

  const handleContinueAfterRound = () => {
    soundManager.playClick();
    setCompletedRound(null);
    setView('PLAYING');
  };

  const handleStartPracticeMistakes = () => {
    if (!latestOfficialResult || latestOfficialResult.mistakes.length === 0) {
      return;
    }
    const missedBaseQuestions = latestOfficialResult.mistakes
      .map((m) => QUESTIONS.find((q) => q.id === m.question.id))
      .filter((q): q is (typeof QUESTIONS)[number] => q !== undefined);

    soundManager.playClick();
    setPracticeState(createNewGameState(missedBaseQuestions, Math.random, raceConfig));
    setView('PRACTICE_MISTAKES');
  };

  const handleSelectPracticeOption = (optionId: OptionId) => {
    if (!practiceState) return;
    const currentQuestion = practiceState.sessionQuestions[practiceState.currentIndex];
    if (!currentQuestion || practiceState.answers[currentQuestion.id] !== undefined) {
      return;
    }

    const nextState = selectOptionForCurrentQuestion(practiceState, optionId);
    setPracticeState(nextState);

    if (optionId === currentQuestion.correctAnswer) {
      soundManager.playCorrect();
      if (nextState.currentCombo === 2) {
        soundManager.playBoost('speed_up');
      } else if (nextState.currentCombo >= 3) {
        soundManager.playBoost('turbo');
      }
    } else {
      soundManager.playWrong();
    }
  };

  const handleNextPracticeQuestion = () => {
    if (!practiceState) return;
    const currentQuestion = practiceState.sessionQuestions[practiceState.currentIndex];
    if (!currentQuestion || practiceState.answers[currentQuestion.id] === undefined) {
      return;
    }

    const { nextState, completed } = advanceGameQuestion(practiceState);
    if (completed) {
      soundManager.playRoundComplete();
      setView('PRACTICE_DONE');
      return;
    }

    soundManager.playClick();
    setPracticeState(nextState);
  };

  const handleToggleClassroomMode = () => {
    soundManager.playClick();
    setRaceConfig((prev) => ({ ...prev, classroomMode: !prev.classroomMode }));
  };

  return (
    <>
      <SoundControl isGameActive={isGameActive} />

      {view === 'HOME' && (
        <StartScreen
          raceConfig={raceConfig}
          onChangeRaceConfig={setRaceConfig}
          onStartGame={handleStartGame}
          onOpenKnowledge={() => navigateWithClick('KNOWLEDGE')}
          onOpenAchievements={() => navigateWithClick('ACHIEVEMENTS')}
          onOpenHowToPlay={() => {
            soundManager.playClick();
            setIsHowToPlayOpen(true);
          }}
          onOpenChallenge={() => navigateWithClick('CHALLENGE')}
          onOpenSummary={() => navigateWithClick('SUMMARY')}
        />
      )}

      <Suspense
        fallback={
          <div className="min-h-[calc(100vh-70px)] flex items-center justify-center p-6 text-lg font-display font-bold text-[#2196F3]">
            Loading...
          </div>
        }
      >
        {view === 'KNOWLEDGE' && (
          <KnowledgeCorner
            onBackHome={() => navigateWithClick('HOME')}
            onStartGame={handleStartGame}
            onOpenChallenge={() => navigateWithClick('CHALLENGE')}
            onOpenSummary={() => navigateWithClick('SUMMARY')}
          />
        )}

        {view === 'SUMMARY' && (
          <LessonSummary
            onBackHome={() => navigateWithClick('HOME')}
            onOpenKnowledge={() => navigateWithClick('KNOWLEDGE')}
            onQuizMe={handleStartGame}
          />
        )}

        {view === 'CHALLENGE' && (
          <RealLifeChallenge
            onBackHome={() => navigateWithClick('HOME')}
            onStartGame={handleStartGame}
          />
        )}

        {view === 'ACHIEVEMENTS' && (
          <AchievementsScreen
            latestResult={latestOfficialResult}
            onBackHome={() => navigateWithClick('HOME')}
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
              raceMode={gameState.raceMode}
              selectedCar={gameState.selectedCar}
              playerName={gameState.playerName}
              speedState={gameState.speedState}
              hasShield={gameState.hasShield}
              lastCollectedItem={gameState.lastCollectedItem}
              itemsCollected={gameState.itemsCollected}
              teams={gameState.teams}
              activeTeamIndex={gameState.activeTeamIndex}
              classroomMode={raceConfig.classroomMode}
              onToggleClassroomMode={handleToggleClassroomMode}
              onSelectOption={handleSelectOfficialOption}
              onNextQuestion={handleNextOfficialQuestion}
              onGoHome={() => navigateWithClick('HOME')}
            />
          );
        })()}

        {view === 'ROUND_COMPLETE' && completedRound && (() => {
          const stats = calculateGameStats(gameState.answers, gameState.sessionQuestions);
          return (
            <RoundCompleteCard
              completedRound={completedRound}
              score={stats.score}
              raceMode={gameState.raceMode}
              selectedCar={gameState.selectedCar}
              teams={gameState.teams}
              onContinue={handleContinueAfterRound}
              onGoHome={() => navigateWithClick('HOME')}
            />
          );
        })()}

        {view === 'RESULTS' && latestOfficialResult && (
          <ResultScreen
            result={latestOfficialResult}
            onPlayAgain={handleStartGame}
            onPractiseMistakes={handleStartPracticeMistakes}
            onOpenAchievements={() => navigateWithClick('ACHIEVEMENTS')}
            onBackHome={() => navigateWithClick('HOME')}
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
              raceMode="SOLO"
              selectedCar={practiceState.selectedCar}
              playerName={practiceState.playerName}
              speedState={practiceState.speedState}
              hasShield={practiceState.hasShield}
              lastCollectedItem={practiceState.lastCollectedItem}
              itemsCollected={practiceState.itemsCollected}
              teams={[]}
              activeTeamIndex={0}
              classroomMode={raceConfig.classroomMode}
              onToggleClassroomMode={handleToggleClassroomMode}
              onSelectOption={handleSelectPracticeOption}
              onNextQuestion={handleNextPracticeQuestion}
              onGoHome={() => navigateWithClick('HOME')}
              onBackToResults={() => navigateWithClick('RESULTS')}
            />
          );
        })()}

        {isHowToPlayOpen && (
          <HowToPlayModal
            isOpen={isHowToPlayOpen}
            onClose={() => {
              soundManager.playClick();
              setIsHowToPlayOpen(false);
            }}
          />
        )}
      </Suspense>

      {view === 'PRACTICE_DONE' && practiceState && (() => {
        const practiceStats = calculateGameStats(
          practiceState.answers,
          practiceState.sessionQuestions,
        );
        return (
          <main className="min-h-[calc(100vh-70px)] flex items-center justify-center px-4 py-8">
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
                  onClick={() => navigateWithClick('RESULTS')}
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
                  onClick={() => navigateWithClick('HOME')}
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
    </>
  );
}
