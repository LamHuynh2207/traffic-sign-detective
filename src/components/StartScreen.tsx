import React from 'react';
import { BookOpen, Compass, FileText, HelpCircle, Play, Trophy } from 'lucide-react';
import { DetectiveMascot } from './TrafficIllustrations';

interface StartScreenProps {
  onStartGame: () => void;
  onOpenKnowledge: () => void;
  onOpenAchievements: () => void;
  onOpenHowToPlay: () => void;
  onOpenChallenge: () => void;
  onOpenSummary: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  onStartGame,
  onOpenKnowledge,
  onOpenAchievements,
  onOpenHowToPlay,
  onOpenChallenge,
  onOpenSummary,
}) => {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
      <div className="w-full max-w-3xl bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_10px_0_0_#D8E6F8] p-6 sm:p-10 text-center animate-question-enter">
        <div className="flex justify-center mb-4">
          <DetectiveMascot size="lg" />
        </div>

        <p className="text-sm sm:text-base font-bold tracking-wide text-[#2196F3] mb-1.5">
          English 7 · Unit 7: Traffic · Version 2.0
        </p>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#16243E] tracking-tight mb-2.5 text-balance">
          TRAFFIC SIGN DETECTIVE
        </h1>

        <p className="text-lg sm:text-xl font-bold text-[#FF8A34] mb-2">
          Welcome, Traffic Detectives!
        </p>

        <p className="text-base sm:text-lg text-[#475569] max-w-xl mx-auto mb-7 leading-relaxed">
          Learn traffic signs, practise English and become a safe road user!
        </p>

        {/* 4 Main Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-5">
          <button
            type="button"
            onClick={onStartGame}
            className="min-h-[76px] p-4 sm:p-5 bg-[#2196F3] hover:bg-[#1976D2] active:translate-y-0.5 text-white rounded-2xl shadow-[0_5px_0_0_#1565C0] hover:shadow-[0_3px_0_0_#1565C0] transition-all duration-150 flex items-center gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Play className="w-6 h-6 fill-white" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-xl font-extrabold leading-tight">
                START GAME
              </div>
              <div className="text-sm font-semibold text-white/90">Bắt đầu trò chơi</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenKnowledge}
            className="min-h-[76px] p-4 sm:p-5 bg-[#FF8A34] hover:bg-[#EA7622] active:translate-y-0.5 text-white rounded-2xl shadow-[0_5px_0_0_#C2410C] hover:shadow-[0_3px_0_0_#C2410C] transition-all duration-150 flex items-center gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-xl font-extrabold leading-tight">
                KNOWLEDGE CORNER
              </div>
              <div className="text-sm font-semibold text-white/90">Ôn tập kiến thức</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenAchievements}
            className="min-h-[76px] p-4 sm:p-5 bg-[#FFC928] hover:bg-[#F5BC15] active:translate-y-0.5 text-[#16243E] rounded-2xl shadow-[0_5px_0_0_#D97706] hover:shadow-[0_3px_0_0_#D97706] transition-all duration-150 flex items-center gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2196F3]"
          >
            <div className="w-12 h-12 rounded-xl bg-[#16243E]/10 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-[#16243E]" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-xl font-extrabold leading-tight">
                MY ACHIEVEMENTS
              </div>
              <div className="text-sm font-bold text-[#16243E]/80">Thành tích</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenHowToPlay}
            className="min-h-[76px] p-4 sm:p-5 bg-[#37B76A] hover:bg-[#2E9E5A] active:translate-y-0.5 text-white rounded-2xl shadow-[0_5px_0_0_#1F7A43] hover:shadow-[0_3px_0_0_#1F7A43] transition-all duration-150 flex items-center gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-xl font-extrabold leading-tight">
                HOW TO PLAY
              </div>
              <div className="text-sm font-semibold text-white/90">Hướng dẫn chơi</div>
            </div>
          </button>
        </div>

        {/* Lesson Summary & Real-Life Challenge entries */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={onOpenSummary}
            className="w-full min-h-[54px] px-4 py-3.5 bg-[#F2F8FF] hover:bg-[#E6F3FF] border-2 border-[#DCE8F8] hover:border-[#2196F3] rounded-2xl flex items-center justify-center gap-2.5 text-[#16243E] transition-colors cursor-pointer"
          >
            <FileText className="w-5 h-5 text-[#2196F3] shrink-0" aria-hidden="true" />
            <div className="text-left">
              <div className="font-display text-base font-extrabold leading-tight">
                LESSON SUMMARY
              </div>
              <div className="text-xs font-semibold text-[#64748B]">
                Tóm tắt Unit 7: Traffic
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenChallenge}
            className="w-full min-h-[54px] px-4 py-3.5 bg-[#F2F8FF] hover:bg-[#E6F3FF] border-2 border-[#DCE8F8] hover:border-[#2196F3] rounded-2xl flex items-center justify-center gap-2.5 text-[#16243E] transition-colors cursor-pointer"
          >
            <Compass className="w-5 h-5 text-[#FF8A34] shrink-0" aria-hidden="true" />
            <div className="text-left">
              <div className="font-display text-base font-extrabold leading-tight">
                REAL-LIFE CHALLENGE
              </div>
              <div className="text-xs font-semibold text-[#64748B]">
                Tình huống giao thông thực tế
              </div>
            </div>
          </button>
        </div>

        <p className="text-xs sm:text-sm font-bold tracking-wide text-[#64748B]">
          LEARN – PLAY – REVIEW – BECOME A SAFE ROAD USER!
        </p>
      </div>
    </main>
  );
};
