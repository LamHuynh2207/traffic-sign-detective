import React from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardList,
  Flag,
  Flame,
  Home,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { MAX_SCORE } from '../data/questions';
import {
  computeTeamStandings,
  getAchievementInfo,
  getCarOption,
  getResultFeedbackMessage,
  type OfficialResultSnapshot,
} from '../utils/gameLogic';
import { ConfettiBurst } from './ConfettiBurst';
import { RaceCarSvg } from './RaceTrackView';
import { AchievementBadge } from './TrafficIllustrations';

interface ResultScreenProps {
  result: OfficialResultSnapshot;
  onPlayAgain: () => void;
  onPractiseMistakes: () => void;
  onOpenAchievements: () => void;
  onBackHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onPlayAgain,
  onPractiseMistakes,
  onOpenAchievements,
  onBackHome,
}) => {
  const {
    totalQuestions,
    correctCount,
    wrongCount,
    score,
    maxCombo,
    mistakes,
    raceMode,
    playerName,
    selectedCar,
    itemsCollected,
    teams,
  } = result;

  const standings = raceMode === 'TEAM' ? computeTeamStandings(teams) : [];
  const winnerTeam = standings[0];
  const displayScore = raceMode === 'TEAM' && winnerTeam ? winnerTeam.score : score;
  const feedbackMessage = getResultFeedbackMessage(score);
  const achievement = getAchievementInfo(score);
  const carMeta = getCarOption(winnerTeam ? winnerTeam.carColor : selectedCar);

  const handleScrollToReview = () => {
    const el = document.getElementById('review-mistakes-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-[calc(100vh-70px)] px-4 py-4 sm:px-6 sm:py-8">
      <div className="w-full max-w-3xl mx-auto space-y-6">
        {/* Main Finish-Line Celebration Card */}
        <section className="relative overflow-hidden bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_10px_0_0_#D8E6F8] p-6 sm:p-10 text-center animate-question-enter">
          <ConfettiBurst />

          <p className="text-xs sm:text-sm font-extrabold tracking-wide text-[#37B76A] mb-3 inline-flex items-center gap-1.5">
            <Flag className="w-4 h-4" aria-hidden="true" />
            <span>FINISH LINE CROSSED · STAGE 3 COMPLETED!</span>
          </p>

          {/* Finish Line Visual with Car & Trophy Badge */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <div className="relative bg-[#334155] rounded-2xl px-6 py-3 border-2 border-[#1E293B] flex items-center gap-4">
              <RaceCarSvg
                carColor={winnerTeam ? winnerTeam.carColor : selectedCar}
                speedState="turbo"
                size="md"
              />
              <div
                className="w-4 h-16 rounded-xs shrink-0"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, #FFFFFF 0px, #FFFFFF 8px, #0F172A 8px, #0F172A 16px)',
                }}
                aria-hidden="true"
              />
            </div>

            {raceMode === 'SOLO' && <AchievementBadge tier={achievement.tier} size="sm" />}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#16243E] tracking-tight mb-1.5">
            {raceMode === 'TEAM' && winnerTeam
              ? `CHIẾN THẮNG: ${winnerTeam.name.toUpperCase()}!`
              : 'RACE COMPLETED!'}
          </h1>

          <p className="text-base sm:text-lg font-bold text-[#2196F3] mb-5">
            {raceMode === 'TEAM' && winnerTeam
              ? `Xe vô địch: ${carMeta.nameVi} · Tổng điểm cả lớp: ${score}/${MAX_SCORE}`
              : playerName
                ? `Chúc mừng tay đua ${playerName} (${carMeta.nameVi})!`
                : `Chúc mừng tay đua ${carMeta.nameVi}!`}
          </p>

          {/* TEAM RACE PODIUM */}
          {raceMode === 'TEAM' && standings.length > 0 ? (
            <div className="bg-[#FFFBEB] border-2 border-[#FFC928] rounded-3xl p-4 sm:p-6 mb-6 text-left">
              <div className="text-xs sm:text-sm font-extrabold text-[#92400E] tracking-wide mb-3 text-center">
                BẢNG XẾP HẠNG ĐỘI ĐUA
              </div>
              <div className="space-y-2.5">
                {standings.map((team, idx) => {
                  const tCar = getCarOption(team.carColor);
                  return (
                    <div
                      key={team.id}
                      className={`rounded-2xl px-4 py-3 border-2 flex flex-wrap items-center justify-between gap-2 tabular-nums ${
                        idx === 0
                          ? 'bg-white border-[#FFC928]'
                          : 'bg-white/75 border-[#FDE68A]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display text-lg font-extrabold text-[#D97706] w-7">
                          #{idx + 1}
                        </span>
                        <RaceCarSvg carColor={team.carColor} size="xs" />
                        <div>
                          <div className="font-display text-base sm:text-lg font-extrabold text-[#16243E]">
                            {team.name}
                          </div>
                          <div className="text-xs font-semibold text-[#64748B]">
                            {tCar.nameVi} · Đúng {team.correctCount} câu · Max Combo {team.maxCombo}
                          </div>
                        </div>
                      </div>
                      <div className="font-display text-2xl font-extrabold text-[#16243E]">
                        {team.score} pts
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* SOLO RANK BANNER */
            <div className="bg-[#FFFBEB] border-2 border-[#FFC928] rounded-3xl p-5 sm:p-6 mb-6">
              <div className="text-xs sm:text-sm font-extrabold text-[#92400E] tracking-wide mb-1">
                DANH HIỆU ĐẠT ĐƯỢC: {achievement.title}
              </div>
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#16243E] tabular-nums mb-2">
                {displayScore} / {MAX_SCORE}
              </div>
              <p className="font-display text-lg sm:text-xl font-extrabold text-[#D97706]">
                {feedbackMessage}
              </p>
            </div>
          )}

          {/* Progress bar */}
          <div className="mb-6 text-left">
            <div className="flex items-center justify-between text-sm font-bold text-[#475569] mb-2 tabular-nums">
              <span>Quãng đường hoàn thành</span>
              <span>
                {totalQuestions} / {totalQuestions} Chặng (100%)
              </span>
            </div>
            <div
              className="w-full h-4 bg-[#E6F0FA] rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={100}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Race 100% completed"
            >
              <div className="h-full bg-[#37B76A] rounded-full w-full" />
            </div>
          </div>

          {/* Stats Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5">
            <div className="bg-[#F2F8FF] border border-[#DCE8F8] rounded-2xl p-3.5 sm:p-4">
              <Award className="w-5 h-5 text-[#2196F3] mx-auto mb-1" aria-hidden="true" />
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E] tabular-nums">
                {score}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#64748B]">Tổng điểm</div>
            </div>

            <div className="bg-[#ECFDF3] border border-[#BBF7D0] rounded-2xl p-3.5 sm:p-4">
              <CheckCircle2 className="w-5 h-5 text-[#37B76A] mx-auto mb-1" aria-hidden="true" />
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D] tabular-nums">
                {correctCount}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#166534]">Câu đúng</div>
            </div>

            <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-3.5 sm:p-4">
              <XCircle className="w-5 h-5 text-[#F15B5B] mx-auto mb-1" aria-hidden="true" />
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#7F1D1D] tabular-nums">
                {wrongCount}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#991B1B]">Câu sai</div>
            </div>

            <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-3.5 sm:p-4">
              <Flame className="w-5 h-5 text-[#FF8A34] mx-auto mb-1" aria-hidden="true" />
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#9A3412] tabular-nums">
                {maxCombo}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#C2410C]">Combo cao nhất</div>
            </div>
          </div>

          {/* Track Collectibles Summary (unboxed zero-pill strip) */}
          <div className="mb-7 py-2.5 px-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl text-xs sm:text-sm font-bold text-[#475569] flex flex-wrap items-center justify-center gap-3 tabular-nums">
            <span className="text-[#16243E]">Vật phẩm thu thập:</span>
            <span>Ngôi sao: {itemsCollected.star}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>Turbo: {itemsCollected.turbo}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>Khiên: {itemsCollected.shield}</span>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <span>Cúp chặng: {itemsCollected.trophy}</span>
          </div>

          {/* Primary Result Actions */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onPlayAgain}
              className="w-full sm:w-auto min-h-[54px] px-7 py-3.5 bg-[#37B76A] hover:bg-[#2E9E5A] active:translate-y-0.5 text-white font-display text-lg font-extrabold rounded-2xl shadow-[0_5px_0_0_#1F7A43] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">PLAY AGAIN – ĐUA LẠI</span>
            </button>

            <button
              type="button"
              onClick={handleScrollToReview}
              className="w-full sm:w-auto min-h-[54px] px-6 py-3.5 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display text-base sm:text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#1565C0] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <ClipboardList className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">REVIEW MISTAKES</span>
            </button>

            <button
              type="button"
              onClick={onOpenAchievements}
              className="w-full sm:w-auto min-h-[54px] px-5 py-3.5 bg-[#FFC928] hover:bg-[#F5BC15] text-[#16243E] font-display text-base sm:text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#D97706] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Trophy className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">ACHIEVEMENTS</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="w-full sm:w-auto min-h-[54px] px-5 py-3.5 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display text-base sm:text-lg font-extrabold rounded-2xl border-2 border-[#DCE8F8] inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">BACK TO HOME</span>
            </button>
          </div>
        </section>

        {/* REVIEW MISTAKES – XEM LẠI CÂU SAI */}
        <section
          id="review-mistakes-section"
          className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-6 sm:p-8 animate-question-enter"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E]">
                REVIEW MISTAKES – XEM LẠI CÂU SAI
              </h2>
              {wrongCount > 0 && (
                <p className="text-sm sm:text-base font-bold text-[#F15B5B] mt-0.5 tabular-nums">
                  Có {wrongCount} câu trả lời chưa đúng cần ôn lại.
                </p>
              )}
            </div>

            {mistakes.length > 0 && (
              <button
                type="button"
                onClick={onPractiseMistakes}
                className="min-h-[50px] px-6 py-3 bg-[#FF8A34] hover:bg-[#EA7622] active:translate-y-0.5 text-white font-display text-base sm:text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#C2410C] inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">PRACTISE MISTAKES</span>
              </button>
            )}
          </div>

          {mistakes.length === 0 ? (
            <div className="bg-[#ECFDF3] border-2 border-[#37B76A] rounded-2xl p-6 text-center">
              <Sparkles className="w-8 h-8 text-[#37B76A] mx-auto mb-2" aria-hidden="true" />
              <p className="font-display text-xl sm:text-2xl font-extrabold text-[#14532D]">
                PERFECT! YOU GOT ALL QUESTIONS RIGHT!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {mistakes.map((item, idx) => (
                <article
                  key={item.question.id}
                  className="bg-[#F8FAFC] border-2 border-[#E2E8F0] rounded-2xl p-4 sm:p-5 space-y-2.5"
                >
                  <div className="text-xs font-extrabold text-[#2196F3] tabular-nums">
                    MISTAKE {idx + 1} · QUESTION {item.question.id}
                    {item.teamName ? ` · ${item.teamName}` : ''}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#16243E]">
                    {item.question.question}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base font-bold">
                    <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#7F1D1D] rounded-xl px-3.5 py-2.5">
                      Bạn chọn: {item.chosenOptionId}. {item.chosenText}
                    </div>
                    <div className="bg-[#ECFDF3] border border-[#BBF7D0] text-[#14532D] rounded-xl px-3.5 py-2.5">
                      Đáp án đúng: {item.correctOptionId}. {item.correctText}
                    </div>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-[#334155]">
                    Giải thích: {item.question.explanation}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
