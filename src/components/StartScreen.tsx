import React from 'react';
import {
  BookOpen,
  Compass,
  FileText,
  Flag,
  HelpCircle,
  Monitor,
  Play,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import {
  CAR_OPTIONS,
  type CarColorId,
  type RaceConfig,
  type RaceMode,
} from '../utils/gameLogic';
import { soundManager } from '../utils/soundManager';
import { RaceCarSvg } from './RaceTrackView';

interface StartScreenProps {
  raceConfig: RaceConfig;
  onChangeRaceConfig: (updater: (prev: RaceConfig) => RaceConfig) => void;
  onStartGame: () => void;
  onOpenKnowledge: () => void;
  onOpenAchievements: () => void;
  onOpenHowToPlay: () => void;
  onOpenChallenge: () => void;
  onOpenSummary: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  raceConfig,
  onChangeRaceConfig,
  onStartGame,
  onOpenKnowledge,
  onOpenAchievements,
  onOpenHowToPlay,
  onOpenChallenge,
  onOpenSummary,
}) => {
  const handleSelectMode = (mode: RaceMode) => {
    soundManager.playClick();
    onChangeRaceConfig((prev) => ({ ...prev, mode }));
  };

  const handleSelectSoloCar = (carId: CarColorId) => {
    soundManager.playClick();
    onChangeRaceConfig((prev) => ({ ...prev, selectedCar: carId }));
  };

  const handleSelectTeamCount = (teamCount: 2 | 3 | 4) => {
    soundManager.playClick();
    onChangeRaceConfig((prev) => ({ ...prev, teamCount }));
  };

  const handleTeamNameChange = (index: number, value: string) => {
    onChangeRaceConfig((prev) => {
      const nextNames = [...prev.teamNames];
      nextNames[index] = value;
      return { ...prev, teamNames: nextNames };
    });
  };

  const handleTeamCarChange = (index: number, carId: CarColorId) => {
    soundManager.playClick();
    onChangeRaceConfig((prev) => {
      const nextCars = [...prev.teamCars];
      nextCars[index] = carId;
      return { ...prev, teamCars: nextCars };
    });
  };

  const handleToggleClassroomMode = () => {
    soundManager.playClick();
    onChangeRaceConfig((prev) => ({ ...prev, classroomMode: !prev.classroomMode }));
  };

  return (
    <main className="min-h-[calc(100vh-70px)] flex items-center justify-center px-3 py-4 sm:px-6 sm:py-8">
      <div className="w-full max-w-4xl bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_10px_0_0_#D8E6F8] p-5 sm:p-8 lg:p-10 animate-question-enter">
        {/* Cartoon City Race Banner */}
        <div className="relative rounded-2xl overflow-hidden border-2 border-[#DCE8F8] bg-[#E0F2FE] mb-6">
          <svg
            viewBox="0 0 880 175"
            className="w-full h-36 sm:h-44 object-cover"
            role="img"
            aria-label="Minh họa đường đua thành phố an toàn với xe đua hoạt hình, cây xanh và đèn giao thông"
          >
            <rect width="880" height="175" fill="#BAE6FD" />
            <ellipse cx="130" cy="36" rx="40" ry="13" fill="#FFFFFF" opacity="0.9" />
            <ellipse cx="430" cy="28" rx="44" ry="13" fill="#FFFFFF" opacity="0.88" />
            <ellipse cx="745" cy="38" rx="36" ry="12" fill="#FFFFFF" opacity="0.9" />

            {/* Cartoon city buildings */}
            <rect x="40" y="54" width="66" height="54" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
            <polygon points="34,54 73,26 112,54" fill="#FF8A34" />
            <rect x="190" y="42" width="76" height="66" rx="4" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2.5" />
            <rect x="206" y="56" width="16" height="16" rx="2" fill="#FFFFFF" />
            <rect x="234" y="56" width="16" height="16" rx="2" fill="#FFFFFF" />
            <rect x="520" y="46" width="84" height="62" rx="4" fill="#DCFCE7" stroke="#22C55E" strokeWidth="2.5" />
            <rect x="538" y="60" width="18" height="18" rx="2" fill="#FFFFFF" />
            <rect x="568" y="60" width="18" height="18" rx="2" fill="#FFFFFF" />

            {/* Green trees */}
            <rect x="142" y="76" width="10" height="32" fill="#92400E" />
            <circle cx="147" cy="64" r="22" fill="#37B76A" />
            <rect x="330" y="78" width="10" height="30" fill="#92400E" />
            <circle cx="335" cy="66" r="20" fill="#22C55E" />
            <rect x="655" y="76" width="10" height="32" fill="#92400E" />
            <circle cx="660" cy="62" r="22" fill="#37B76A" />

            {/* Traffic light & school sign */}
            <rect x="752" y="58" width="6" height="50" fill="#334155" />
            <rect x="741" y="24" width="28" height="44" rx="6" fill="#1E293B" />
            <circle cx="755" cy="35" r="5" fill="#F15B5B" />
            <circle cx="755" cy="46" r="5" fill="#FFC928" />
            <circle cx="755" cy="57" r="5" fill="#37B76A" />

            {/* Grass curb & Asphalt Road */}
            <rect x="0" y="106" width="880" height="12" fill="#37B76A" />
            <rect x="0" y="118" width="880" height="57" fill="#334155" />
            <line
              x1="20"
              y1="146"
              x2="840"
              y2="146"
              stroke="#FFFFFF"
              strokeWidth="4.5"
              strokeDasharray="24 18"
              strokeLinecap="round"
            />
            {/* Checkered finish */}
            <rect x="822" y="118" width="14" height="57" fill="#FFFFFF" />
            <rect x="822" y="118" width="7" height="14" fill="#0F172A" />
            <rect x="829" y="132" width="7" height="14" fill="#0F172A" />
            <rect x="822" y="146" width="7" height="14" fill="#0F172A" />
            <rect x="829" y="160" width="7" height="15" fill="#0F172A" />
          </svg>

          {/* Animated preview cars on hero road */}
          <div className="pointer-events-none absolute bottom-1.5 left-6 sm:left-12">
            <RaceCarSvg carColor={raceConfig.selectedCar} speedState="speed_up" size="sm" />
          </div>
          <div className="pointer-events-none absolute bottom-2 left-36 sm:left-56 hidden sm:block opacity-90">
            <RaceCarSvg
              carColor={raceConfig.selectedCar === 'blue' ? 'yellow' : 'blue'}
              speedState="cruising"
              size="xs"
            />
          </div>
        </div>

        {/* Title & Intro */}
        <div className="text-center mb-6">
          <p className="text-xs sm:text-sm font-bold tracking-wide text-[#2196F3] mb-1.5">
            English 7 · Unit 7: Traffic · Global Success
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#16243E] tracking-tight mb-2 text-balance">
            TRAFFIC RACE CHALLENGE
          </h1>
          <p className="text-lg sm:text-xl font-bold text-[#FF8A34] mb-1.5">
            Đường Đua An Toàn
          </p>
          <p className="text-sm sm:text-base text-[#475569] max-w-2xl mx-auto">
            Trả lời đúng các câu hỏi biển báo và luật giao thông tiếng Anh để lái xe vượt chướng ngại vật, nhận Turbo và về đích!
          </p>
        </div>

        {/* Race Configuration Card (Solo vs Team, Car Picker, Classroom Mode) */}
        <section
          aria-label="Thiết lập cuộc đua"
          className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-3xl p-4 sm:p-6 mb-6 space-y-5"
        >
          {/* Mode Switcher + Classroom Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Chọn chế độ đua"
              className="inline-flex p-1 bg-white border border-[#DCE8F8] rounded-2xl gap-1 w-full md:w-auto"
            >
              <button
                type="button"
                onClick={() => handleSelectMode('SOLO')}
                aria-pressed={raceConfig.mode === 'SOLO'}
                className={`flex-1 md:flex-initial min-h-[44px] px-4 py-2 rounded-xl font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
                  raceConfig.mode === 'SOLO'
                    ? 'bg-[#2196F3] text-white'
                    : 'text-[#475569] hover:text-[#16243E] hover:bg-[#F2F8FF]'
                }`}
              >
                <User className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Đua cá nhân (Solo)</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectMode('TEAM')}
                aria-pressed={raceConfig.mode === 'TEAM'}
                className={`flex-1 md:flex-initial min-h-[44px] px-4 py-2 rounded-xl font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
                  raceConfig.mode === 'TEAM'
                    ? 'bg-[#FF8A34] text-white'
                    : 'text-[#475569] hover:text-[#16243E] hover:bg-[#F2F8FF]'
                }`}
              >
                <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Đua theo đội (Team Race)</span>
              </button>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={raceConfig.classroomMode}
              onClick={handleToggleClassroomMode}
              className={`min-h-[44px] px-4 py-2 rounded-2xl border-2 font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap ${
                raceConfig.classroomMode
                  ? 'bg-[#ECFDF3] border-[#37B76A] text-[#14532D]'
                  : 'bg-white border-[#DCE8F8] text-[#334155] hover:border-[#2196F3]'
              }`}
            >
              <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Chế độ lớp học: {raceConfig.classroomMode ? 'BẬT' : 'TẮT'}
              </span>
            </button>
          </div>

          {/* SOLO SETUP */}
          {raceConfig.mode === 'SOLO' && (
            <div className="space-y-4">
              <div>
                <p className="font-display text-sm sm:text-base font-extrabold text-[#16243E] mb-2.5">
                  1. Chọn xe đua của bạn
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CAR_OPTIONS.map((car) => {
                    const isSelected = raceConfig.selectedCar === car.id;
                    return (
                      <button
                        key={car.id}
                        type="button"
                        onClick={() => handleSelectSoloCar(car.id)}
                        aria-pressed={isSelected}
                        className={`rounded-2xl p-3 border-2 flex flex-col items-center text-center cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928] ${
                          isSelected
                            ? 'bg-white border-[#2196F3] shadow-[0_4px_0_0_#2196F3] -translate-y-0.5'
                            : 'bg-white/80 border-[#DCE8F8] hover:border-[#93C5FD]'
                        }`}
                      >
                        <RaceCarSvg
                          carColor={car.id}
                          speedState={isSelected ? 'cruising' : 'idle'}
                          size="sm"
                        />
                        <span className="font-display text-sm font-extrabold text-[#16243E] mt-1">
                          {car.nameEn}
                        </span>
                        <span className="text-xs font-semibold text-[#64748B]">
                          {car.nameVi}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="solo-player-name"
                  className="block font-display text-sm font-extrabold text-[#16243E] mb-1.5"
                >
                  2. Tên tay đua hoặc tên xe (không bắt buộc)
                </label>
                <input
                  id="solo-player-name"
                  type="text"
                  maxLength={24}
                  value={raceConfig.playerName}
                  onChange={(e) =>
                    onChangeRaceConfig((prev) => ({ ...prev, playerName: e.target.value }))
                  }
                  placeholder="Ví dụ: Minh Anh 7A / Speed Kid..."
                  className="w-full min-h-[46px] px-4 py-2.5 bg-white border-2 border-[#DCE8F8] focus:border-[#2196F3] rounded-xl text-base font-semibold text-[#16243E] placeholder:text-[#94A3B8] focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TEAM RACE SETUP */}
          {raceConfig.mode === 'TEAM' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-display text-sm sm:text-base font-extrabold text-[#16243E]">
                  Chọn số đội thi đấu (luân phiên trả lời từng câu)
                </p>
                <div className="inline-flex bg-white border border-[#DCE8F8] rounded-xl p-1 gap-1">
                  {([2, 3, 4] as const).map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => handleSelectTeamCount(count)}
                      aria-pressed={raceConfig.teamCount === count}
                      className={`min-h-[38px] px-3.5 py-1 rounded-lg font-display font-extrabold text-sm cursor-pointer transition-colors ${
                        raceConfig.teamCount === count
                          ? 'bg-[#FF8A34] text-white'
                          : 'text-[#475569] hover:bg-[#F2F8FF]'
                      }`}
                    >
                      {count} Đội
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Array.from({ length: raceConfig.teamCount }, (_, idx) => {
                  const selectedTeamCar = raceConfig.teamCars[idx] ?? CAR_OPTIONS[idx].id;
                  return (
                    <div
                      key={idx}
                      className="bg-white border-2 border-[#DCE8F8] rounded-2xl p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`team-name-${idx}`}
                          className="font-display text-sm font-extrabold text-[#16243E]"
                        >
                          Đội {idx + 1}
                        </label>
                        <RaceCarSvg carColor={selectedTeamCar} size="xs" />
                      </div>
                      <input
                        id={`team-name-${idx}`}
                        type="text"
                        maxLength={20}
                        value={raceConfig.teamNames[idx] ?? ''}
                        onChange={(e) => handleTeamNameChange(idx, e.target.value)}
                        placeholder={`Team ${idx + 1}`}
                        className="w-full min-h-[40px] px-3 py-1.5 bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#2196F3] rounded-xl text-sm font-bold text-[#16243E] focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#64748B]">Xe:</span>
                        <div className="flex items-center gap-1.5">
                          {CAR_OPTIONS.map((car) => {
                            const active = selectedTeamCar === car.id;
                            return (
                              <button
                                key={car.id}
                                type="button"
                                onClick={() => handleTeamCarChange(idx, car.id)}
                                aria-label={`Chọn ${car.nameVi} cho Đội ${idx + 1}`}
                                aria-pressed={active}
                                className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                                  active
                                    ? 'border-[#16243E] scale-110 ring-2 ring-[#FFC928]'
                                    : 'border-white opacity-75 hover:opacity-100'
                                }`}
                                style={{ backgroundColor: car.bodyColor }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* Primary Focal CTA: START RACE */}
        <div className="mb-5">
          <button
            type="button"
            onClick={onStartGame}
            className="w-full min-h-[74px] px-6 py-4 bg-[#2196F3] hover:bg-[#1976D2] active:translate-y-0.5 text-white rounded-2xl shadow-[0_6px_0_0_#1565C0] hover:shadow-[0_4px_0_0_#1565C0] transition-all duration-150 flex items-center justify-center gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Play className="w-6 h-6 fill-white" aria-hidden="true" />
            </div>
            <div className="text-left">
              <div className="font-display text-xl sm:text-2xl font-extrabold leading-tight flex items-center gap-2">
                <span>START RACE</span>
                <Flag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white/95">
                Bắt đầu cuộc đua · {raceConfig.mode === 'TEAM' ? `${raceConfig.teamCount} đội tranh tài` : '10 chặng về đích'}
              </div>
            </div>
          </button>
        </div>

        {/* Supporting Study & Guide Buttons (All existing features preserved) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
          <button
            type="button"
            onClick={onOpenKnowledge}
            className="min-h-[62px] p-3.5 bg-[#FFF7ED] hover:bg-[#FFEDD5] border-2 border-[#FED7AA] hover:border-[#FF8A34] rounded-2xl flex items-center gap-3 text-left text-[#16243E] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FF8A34] text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-base font-extrabold leading-tight">
                KNOWLEDGE CORNER
              </div>
              <div className="text-xs font-semibold text-[#9A3412]">Góc kiến thức</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenHowToPlay}
            className="min-h-[62px] p-3.5 bg-[#ECFDF3] hover:bg-[#DCFCE7] border-2 border-[#BBF7D0] hover:border-[#37B76A] rounded-2xl flex items-center gap-3 text-left text-[#16243E] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#37B76A] text-white flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-base font-extrabold leading-tight">
                HOW TO PLAY
              </div>
              <div className="text-xs font-semibold text-[#166534]">Hướng dẫn chơi</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenAchievements}
            className="min-h-[62px] p-3.5 bg-[#FFFBEB] hover:bg-[#FEF3C7] border-2 border-[#FDE68A] hover:border-[#F59E0B] rounded-2xl flex items-center gap-3 text-left text-[#16243E] transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFC928] text-[#16243E] flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-display text-base font-extrabold leading-tight">
                MY ACHIEVEMENTS
              </div>
              <div className="text-xs font-semibold text-[#92400E]">Huy hiệu tay đua</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenSummary}
            className="min-h-[56px] p-3.5 bg-[#F2F8FF] hover:bg-[#E6F3FF] border-2 border-[#DCE8F8] hover:border-[#2196F3] rounded-2xl flex items-center gap-3 text-left text-[#16243E] transition-colors cursor-pointer sm:col-span-1 lg:col-span-1"
          >
            <FileText className="w-5 h-5 text-[#2196F3] shrink-0" aria-hidden="true" />
            <div>
              <div className="font-display text-base font-extrabold leading-tight">
                LESSON SUMMARY
              </div>
              <div className="text-xs font-semibold text-[#64748B]">Tóm tắt Unit 7</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenChallenge}
            className="min-h-[56px] p-3.5 bg-[#F2F8FF] hover:bg-[#E6F3FF] border-2 border-[#DCE8F8] hover:border-[#2196F3] rounded-2xl flex items-center gap-3 text-left text-[#16243E] transition-colors cursor-pointer sm:col-span-1 lg:col-span-2"
          >
            <Compass className="w-5 h-5 text-[#FF8A34] shrink-0" aria-hidden="true" />
            <div>
              <div className="font-display text-base font-extrabold leading-tight">
                REAL-LIFE CHALLENGE
              </div>
              <div className="text-xs font-semibold text-[#64748B]">
                Tình huống giao thông thực tế
              </div>
            </div>
          </button>
        </div>

        <p className="text-center text-xs sm:text-sm font-bold tracking-wide text-[#64748B]">
          LEARN – RACE – FOLLOW TRAFFIC RULES – BECOME A TRAFFIC CHAMPION!
        </p>
      </div>
    </main>
  );
};
