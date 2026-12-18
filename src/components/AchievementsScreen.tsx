import React from 'react';
import { Award, CheckCircle2, Flame, Home, Play, Trophy, XCircle } from 'lucide-react';
import { MAX_SCORE } from '../data/questions';
import {
  ALL_ACHIEVEMENT_TIERS,
  getAchievementInfo,
  type OfficialResultSnapshot,
} from '../utils/gameLogic';
import { AchievementBadge } from './TrafficIllustrations';

interface AchievementsScreenProps {
  latestResult: OfficialResultSnapshot | null;
  onBackHome: () => void;
  onStartGame: () => void;
}

export const AchievementsScreen: React.FC<AchievementsScreenProps> = ({
  latestResult,
  onBackHome,
  onStartGame,
}) => {
  const earned = latestResult ? getAchievementInfo(latestResult.score) : null;

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 sm:py-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_6px_0_0_#D8E6F8] p-4 sm:p-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-center justify-center text-[#D97706] shrink-0">
              <Trophy className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E]">
                MY ACHIEVEMENTS
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#475569]">
                Thành tích &amp; Huy hiệu thám tử giao thông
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
              className="min-h-[44px] px-5 py-2.5 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display font-extrabold text-sm sm:text-base rounded-xl shadow-[0_3px_0_0_#1565C0] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>START GAME</span>
            </button>
          </div>
        </header>

        {/* Latest Completed Game Achievement */}
        {latestResult && earned ? (
          <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-6 sm:p-8 mb-6 text-center animate-question-enter">
            <div className="flex justify-center mb-3">
              <AchievementBadge tier={earned.tier} size="lg" />
            </div>
            <p className="text-xs font-extrabold tracking-wider text-[#2196F3] mb-1">
              CURRENT BADGE EARNED
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E] mb-2">
              {earned.title}
            </h2>
            <p className="text-base sm:text-lg font-bold text-[#D97706] mb-6">
              {earned.message}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-4">
                <Award className="w-5 h-5 text-[#D97706] mx-auto mb-1" aria-hidden="true" />
                <div className="font-display text-2xl font-extrabold text-[#16243E] tabular-nums">
                  {latestResult.score}/{MAX_SCORE}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#92400E]">Tổng điểm</div>
              </div>

              <div className="bg-[#ECFDF3] border border-[#BBF7D0] rounded-2xl p-4">
                <CheckCircle2 className="w-5 h-5 text-[#37B76A] mx-auto mb-1" aria-hidden="true" />
                <div className="font-display text-2xl font-extrabold text-[#14532D] tabular-nums">
                  {latestResult.correctCount}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#166534]">Số câu đúng</div>
              </div>

              <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-4">
                <XCircle className="w-5 h-5 text-[#F15B5B] mx-auto mb-1" aria-hidden="true" />
                <div className="font-display text-2xl font-extrabold text-[#7F1D1D] tabular-nums">
                  {latestResult.wrongCount}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#991B1B]">Số câu sai</div>
              </div>

              <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-4">
                <Flame className="w-5 h-5 text-[#FF8A34] mx-auto mb-1" aria-hidden="true" />
                <div className="font-display text-2xl font-extrabold text-[#9A3412] tabular-nums">
                  {latestResult.maxCombo}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#C2410C]">Combo cao nhất</div>
              </div>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-6 sm:p-8 mb-6 text-center">
            <h2 className="font-display text-2xl font-extrabold text-[#16243E] mb-2">
              Chưa có huy hiệu trong lượt này!
            </h2>
            <p className="text-base text-[#475569] mb-5">
              Hãy hoàn thành 10 câu hỏi trong trò chơi để mở khóa huy hiệu Traffic Detective của riêng bạn.
            </p>
            <button
              type="button"
              onClick={onStartGame}
              className="min-h-[52px] px-8 py-3.5 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#1565C0] inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              <span>START GAME NOW</span>
            </button>
          </section>
        )}

        {/* All 4 Detective Badge Tiers */}
        <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7">
          <h3 className="font-display text-xl font-extrabold text-[#16243E] mb-4">
            DETECTIVE BADGE LEVELS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ALL_ACHIEVEMENT_TIERS.map((badge) => {
              const isUnlocked = earned?.tier === badge.tier;
              return (
                <div
                  key={badge.tier}
                  className={`rounded-2xl p-4 border-2 flex items-center gap-4 ${
                    isUnlocked
                      ? 'bg-[#FFFBEB] border-[#FFC928]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0]'
                  }`}
                >
                  <AchievementBadge tier={badge.tier} size="sm" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#64748B] tabular-nums">
                      {badge.rangeLabel}
                      {isUnlocked ? ' · ĐÃ ĐẠT ĐƯỢC' : ''}
                    </div>
                    <div className="font-display text-base sm:text-lg font-extrabold text-[#16243E]">
                      {badge.title}
                    </div>
                    <div className="text-sm text-[#475569]">{badge.message}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
