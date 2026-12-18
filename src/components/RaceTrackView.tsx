import React from 'react';
import {
  getCarOption,
  getQuestionTrackFeature,
  getStageTitleVi,
  type CarColorId,
  type CollectibleType,
  type ObstacleType,
  type RaceMode,
  type SpeedState,
  type TeamParticipant,
} from '../utils/gameLogic';

interface RaceCarSvgProps {
  carColor: CarColorId;
  speedState?: SpeedState;
  hasShield?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const RaceCarSvg: React.FC<RaceCarSvgProps> = ({
  carColor,
  speedState = 'idle',
  hasShield = false,
  size = 'md',
  className = '',
}) => {
  const car = getCarOption(carColor);
  const isBoosting = speedState === 'speed_up' || speedState === 'turbo';
  const isTurbo = speedState === 'turbo';
  const isBumping = speedState === 'slowed' || speedState === 'stopped';
  const isDriving = speedState !== 'stopped' && speedState !== 'slowed';

  const sizeClasses =
    size === 'xs'
      ? 'w-14 h-9'
      : size === 'sm'
        ? 'w-20 h-12'
        : size === 'lg'
          ? 'w-32 h-20 sm:w-36 sm:h-22'
          : 'w-24 h-15 sm:w-28 sm:h-17';

  return (
    <svg
      viewBox="0 0 160 96"
      className={`${sizeClasses} ${isBumping ? 'animate-car-bump' : isDriving ? 'animate-car-bob' : ''} ${className}`}
      role="img"
      aria-label={`${car.nameEn} cartoon race car`}
    >
      {/* Shield protective aura */}
      {hasShield && (
        <ellipse
          cx="84"
          cy="52"
          rx="66"
          ry="38"
          fill="#38BDF8"
          fillOpacity="0.18"
          stroke="#0EA5E9"
          strokeWidth="3.5"
          strokeDasharray="8 5"
        />
      )}

      {/* Speed / Turbo exhaust flames */}
      {isBoosting && (
        <g className="animate-turbo-flame">
          <path
            d={isTurbo ? 'M26 56 L-4 46 L8 58 L-8 66 L26 68 Z' : 'M26 58 L6 52 L14 61 L4 66 L26 67 Z'}
            fill="#FF8A34"
          />
          <path
            d={isTurbo ? 'M26 59 L6 54 L14 61 L5 65 L26 65 Z' : 'M26 60 L14 57 L18 62 L13 64 L26 65 Z'}
            fill="#FFC928"
          />
        </g>
      )}

      {/* Ground shadow */}
      <ellipse cx="82" cy="82" rx="52" ry="7" fill="#0F172A" fillOpacity="0.22" />

      {/* Rear spoiler */}
      <path d="M24 44 L16 31 H34 L38 44 Z" fill={car.roofColor} stroke="#16243E" strokeWidth="3" strokeLinejoin="round" />

      {/* Car cabin / roof */}
      <path
        d="M46 44 L60 22 C63 18 68 17 75 17 H100 C107 17 112 20 116 26 L128 44 Z"
        fill={car.roofColor}
        stroke="#16243E"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Windshield & side window */}
      <path
        d="M54 42 L64 24 H84 V42 Z"
        fill="#E0F2FE"
        stroke="#16243E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M90 24 H103 C106 24 109 26 111 29 L119 42 H90 Z"
        fill="#BAE6FD"
        stroke="#16243E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Main car body */}
      <path
        d="M24 54 C24 45 31 41 42 41 H126 C140 41 148 48 148 58 V66 C148 72 143 75 136 75 H32 C26 75 24 70 24 64 Z"
        fill={car.bodyColor}
        stroke="#16243E"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Racing stripe */}
      <rect x="30" y="54" width="112" height="8" rx="3" fill={car.stripeColor} opacity="0.95" />

      {/* Headlight */}
      <ellipse cx="143" cy="54" rx="4.5" ry="6" fill="#FEF08A" stroke="#16243E" strokeWidth="2" />

      {/* Cute friendly driver helmet inside window */}
      <circle cx="99" cy="34" r="6.5" fill="#FFFFFF" stroke="#16243E" strokeWidth="2" />
      <path d="M97 32 H105" stroke="#2196F3" strokeWidth="3" strokeLinecap="round" />

      {/* Wheels */}
      <g>
        <circle cx="52" cy="74" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <circle cx="52" cy="74" r="6.5" fill="#E2E8F0" />
        <circle cx="52" cy="74" r="2.5" fill="#475569" />

        <circle cx="118" cy="74" r="14" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <circle cx="118" cy="74" r="6.5" fill="#E2E8F0" />
        <circle cx="118" cy="74" r="2.5" fill="#475569" />
      </g>
    </svg>
  );
};

export const ObstacleSvg: React.FC<{ type: ObstacleType; cleared?: boolean }> = ({
  type,
  cleared = false,
}) => {
  const opacityClass = cleared ? 'opacity-35 scale-90 transition-all duration-300' : 'transition-all duration-300';

  if (type === 'pothole') {
    return (
      <svg viewBox="0 0 64 44" className={`w-11 h-8 ${opacityClass}`} aria-hidden="true">
        <ellipse cx="32" cy="28" rx="24" ry="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
        <ellipse cx="32" cy="27" rx="16" ry="6" fill="#0F172A" />
      </svg>
    );
  }

  if (type === 'puddle') {
    return (
      <svg viewBox="0 0 64 44" className={`w-11 h-8 ${opacityClass}`} aria-hidden="true">
        <path
          d="M10 28 C8 20 22 16 34 19 C46 15 56 22 54 29 C52 36 14 37 10 28 Z"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="2.5"
        />
        <ellipse cx="26" cy="25" rx="6" ry="2.5" fill="#E0F2FE" opacity="0.8" />
      </svg>
    );
  }

  if (type === 'traffic-light') {
    return (
      <svg viewBox="0 0 48 64" className={`w-9 h-12 ${opacityClass}`} aria-hidden="true">
        <rect x="21" y="38" width="6" height="24" fill="#334155" />
        <rect x="11" y="4" width="26" height="40" rx="6" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="24" cy="14" r="5" fill={cleared ? '#475569' : '#F15B5B'} />
        <circle cx="24" cy="25" r="5" fill="#475569" />
        <circle cx="24" cy="36" r="5" fill={cleared ? '#37B76A' : '#475569'} />
      </svg>
    );
  }

  if (type === 'roadworks') {
    return (
      <svg viewBox="0 0 56 56" className={`w-10 h-10 ${opacityClass}`} aria-hidden="true">
        <rect x="8" y="44" width="40" height="7" rx="3" fill="#334155" />
        <polygon points="28,8 44,44 12,44" fill="#FF8A34" stroke="#16243E" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="23,22 33,22 36,30 20,30" fill="#FFFFFF" />
      </svg>
    );
  }

  // barrier
  return (
    <svg viewBox="0 0 64 52" className={`w-11 h-9 ${opacityClass}`} aria-hidden="true">
      <rect x="12" y="24" width="6" height="24" fill="#334155" />
      <rect x="46" y="24" width="6" height="24" fill="#334155" />
      <rect x="6" y="10" width="52" height="18" rx="4" fill="#F15B5B" stroke="#16243E" strokeWidth="2.5" />
      <polygon points="16,10 26,10 18,28 8,28" fill="#FFFFFF" />
      <polygon points="36,10 46,10 38,28 28,28" fill="#FFFFFF" />
    </svg>
  );
};

export const CollectibleSvg: React.FC<{ type: CollectibleType; collected?: boolean }> = ({
  type,
  collected = false,
}) => {
  const cls = collected
    ? 'w-7 h-7 opacity-25 scale-75 transition-all duration-300'
    : 'w-8 h-8 transition-all duration-300';

  if (type === 'turbo') {
    return (
      <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#FFF7ED" stroke="#FF8A34" strokeWidth="2.5" />
        <polygon points="22,7 11,22 19,22 17,33 29,17 21,17" fill="#FF8A34" stroke="#C2410C" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === 'shield') {
    return (
      <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#EFF6FF" stroke="#2196F3" strokeWidth="2.5" />
        <path
          d="M20 8 L30 12 V20 C30 26.5 25.5 31 20 33 C14.5 31 10 26.5 10 20 V12 Z"
          fill="#38BDF8"
          stroke="#1565C0"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === 'trophy') {
    return (
      <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
        <circle cx="20" cy="20" r="18" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.5" />
        <path d="M13 11 H27 V18 C27 22 24 25 20 25 C16 25 13 22 13 18 Z" fill="#FFC928" stroke="#92400E" strokeWidth="2" />
        <path d="M13 13 H9 C9 18 11 20 13 20 M27 13 H31 C31 18 29 20 27 20" fill="none" stroke="#92400E" strokeWidth="2" />
        <rect x="18" y="25" width="4" height="5" fill="#92400E" />
        <rect x="14" y="29" width="12" height="3" rx="1" fill="#92400E" />
      </svg>
    );
  }

  // star
  return (
    <svg viewBox="0 0 40 40" className={cls} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="#FFFBEB" stroke="#FFC928" strokeWidth="2.5" />
      <polygon
        points="20,8 23.5,15.5 31.5,16.5 25.5,22 27,30 20,26 13,30 14.5,22 8.5,16.5 16.5,15.5"
        fill="#FFC928"
        stroke="#D97706"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface RaceTrackViewProps {
  questionIndex: number;
  totalQuestions: number;
  round: 1 | 2 | 3;
  isAnswered: boolean;
  isCorrect: boolean;
  raceMode: RaceMode;
  selectedCar: CarColorId;
  playerName: string;
  speedState: SpeedState;
  hasShield: boolean;
  lastCollectedItem: CollectibleType | null;
  itemsCollected: Record<CollectibleType, number>;
  teams: TeamParticipant[];
  activeTeamIndex: number;
  compact?: boolean;
}

export const RaceTrackView: React.FC<RaceTrackViewProps> = ({
  questionIndex,
  totalQuestions,
  round,
  isAnswered,
  isCorrect,
  raceMode,
  selectedCar,
  playerName,
  speedState,
  hasShield,
  lastCollectedItem,
  itemsCollected,
  teams,
  activeTeamIndex,
  compact = false,
}) => {
  const feature = getQuestionTrackFeature(questionIndex, round);
  const stageTitle = getStageTitleVi(round);
  const safeTotal = Math.max(1, totalQuestions);
  const completedSteps = isAnswered && isCorrect ? questionIndex + 1 : questionIndex + (isAnswered ? 0.35 : 0);
  const soloCarPercent = Math.min(82, Math.max(4, (completedSteps / safeTotal) * 78 + 4));
  const obstaclePercent = Math.min(89, soloCarPercent + (isAnswered && isCorrect ? -11 : 12));

  const isFastRoad = speedState === 'speed_up' || speedState === 'turbo';
  const isRoadPaused = isAnswered && !isCorrect && speedState !== 'shielded';

  const activeTeam =
    raceMode === 'TEAM' && teams.length > 0
      ? teams[activeTeamIndex % teams.length]
      : undefined;

  const statusHeadline = (() => {
    if (!isAnswered) {
      return `Chướng ngại phía trước: ${feature.obstacleLabelVi}`;
    }
    if (isCorrect) {
      if (speedState === 'turbo') return 'TURBO BOOST! Xe bứt tốc vượt chướng ngại vật!';
      if (speedState === 'speed_up') return 'SPEED UP! Xe tăng tốc mượt mà!';
      return 'Vượt chướng ngại vật thành công! +10 điểm';
    }
    if (speedState === 'shielded') {
      return 'Khiên bảo vệ đã đỡ va chạm giúp xe giữ thăng bằng!';
    }
    return round === 3
      ? 'Xe dừng lại an toàn để xem hướng dẫn luật giao thông!'
      : 'Xe đi chậm lại! Hãy xem giải thích để đi đúng nhé!';
  })();

  return (
    <section
      aria-label="Đường đua giao thông"
      className="w-full max-w-4xl mx-auto mb-4 sm:mb-5 bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_6px_0_0_#D8E6F8] overflow-hidden"
    >
      {/* Top Track Info Strip (zero-pill inline text) */}
      <div className="px-4 py-2.5 sm:px-6 bg-[#F2F8FF] border-b border-[#DCE8F8] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#16243E]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#2196F3] font-display font-extrabold">{stageTitle}</span>
          {raceMode === 'SOLO' && playerName && (
            <>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#334155]">Tay đua: {playerName}</span>
            </>
          )}
          {activeTeam && (
            <>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#EA580C] font-extrabold">
                Lượt đua: {activeTeam.name} ({getCarOption(activeTeam.carColor).nameVi})
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs font-extrabold text-[#475569] tabular-nums">
          {(raceMode === 'TEAM' ? activeTeam?.hasShield : hasShield) && (
            <span className="text-[#0284C7]">Khiên: Sẵn sàng</span>
          )}
          <span>Sao: {itemsCollected.star}</span>
          <span>Turbo: {itemsCollected.turbo}</span>
          <span>Khiên: {itemsCollected.shield}</span>
          <span>Cúp: {itemsCollected.trophy}</span>
        </div>
      </div>

      {/* Cartoon City & Race Road */}
      <div className={`relative w-full overflow-hidden ${compact ? 'h-32 sm:h-36' : 'h-40 sm:h-48'}`}>
        {/* Sky & Cartoon City Scenery */}
        <svg
          viewBox="0 0 900 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 w-full h-[46%]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="raceSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="900" height="120" fill="url(#raceSkyGrad)" />
          {/* Clouds */}
          <ellipse cx="120" cy="30" rx="34" ry="12" fill="#FFFFFF" opacity="0.9" />
          <ellipse cx="145" cy="25" rx="22" ry="10" fill="#FFFFFF" opacity="0.9" />
          <ellipse cx="470" cy="24" rx="38" ry="11" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="740" cy="34" rx="30" ry="10" fill="#FFFFFF" opacity="0.88" />

          {/* City Houses & School */}
          <rect x="40" y="48" width="64" height="72" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <polygon points="34,48 72,22 110,48" fill="#FF8A34" />
          <rect x="58" y="70" width="16" height="18" rx="2" fill="#38BDF8" />

          <rect x="195" y="40" width="76" height="80" rx="4" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="2" />
          <rect x="210" y="56" width="14" height="16" rx="2" fill="#FFFFFF" />
          <rect x="240" y="56" width="14" height="16" rx="2" fill="#FFFFFF" />
          <rect x="210" y="82" width="14" height="16" rx="2" fill="#FFFFFF" />

          <rect x="390" y="52" width="68" height="68" rx="4" fill="#FCE7F3" stroke="#F472B6" strokeWidth="2" />
          <polygon points="384,52 424,26 464,52" fill="#F15B5B" />

          <rect x="570" y="38" width="84" height="82" rx="4" fill="#DCFCE7" stroke="#4ADE80" strokeWidth="2" />
          <rect x="588" y="54" width="18" height="18" rx="2" fill="#FFFFFF" />
          <rect x="618" y="54" width="18" height="18" rx="2" fill="#FFFFFF" />

          {/* Trees */}
          <rect x="148" y="84" width="9" height="36" fill="#92400E" />
          <circle cx="152" cy="70" r="22" fill="#37B76A" />
          <rect x="322" y="84" width="9" height="36" fill="#92400E" />
          <circle cx="326" cy="72" r="20" fill="#22C55E" />
          <rect x="515" y="82" width="9" height="38" fill="#92400E" />
          <circle cx="519" cy="68" r="22" fill="#37B76A" />
          <rect x="705" y="84" width="9" height="36" fill="#92400E" />
          <circle cx="709" cy="70" r="21" fill="#22C55E" />

          {/* Roadside Traffic Light & Signpost */}
          <rect x="782" y="64" width="5" height="56" fill="#334155" />
          <rect x="774" y="34" width="21" height="34" rx="5" fill="#1E293B" />
          <circle cx="784.5" cy="43" r="3.5" fill={isRoadPaused ? '#F15B5B' : '#475569'} />
          <circle cx="784.5" cy="51" r="3.5" fill="#FFC928" />
          <circle cx="784.5" cy="59" r="3.5" fill={isRoadPaused ? '#475569' : '#37B76A'} />

          {/* Stage 2 Forking Lanes Signpost */}
          {round === 2 && (
            <g transform="translate(465, 62)">
              <rect x="16" y="18" width="4" height="40" fill="#334155" />
              <rect x="0" y="0" width="36" height="22" rx="4" fill="#2196F3" stroke="#FFFFFF" strokeWidth="2" />
              <path d="M18 18 V10 L10 5 M18 10 L26 5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}
        </svg>

        {/* Green Grass Curb */}
        <div className="absolute inset-x-0 top-[44%] h-[8%] bg-[#37B76A] border-t-2 border-b-2 border-[#1F7A43]" />

        {/* Asphalt Road Surface */}
        <div className="absolute inset-x-0 top-[52%] bottom-0 bg-[#334155]">
          {/* Zebra Crossing on road */}
          <div
            className="absolute right-[10%] inset-y-1 w-6 flex flex-col justify-between opacity-75"
            aria-hidden="true"
          >
            <div className="h-1.5 bg-white rounded-xs" />
            <div className="h-1.5 bg-white rounded-xs" />
            <div className="h-1.5 bg-white rounded-xs" />
            <div className="h-1.5 bg-white rounded-xs" />
          </div>

          {/* Checkered Finish Banner Line */}
          <div
            className="absolute right-3 inset-y-0 w-3.5 opacity-95"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, #FFFFFF 0px, #FFFFFF 7px, #0F172A 7px, #0F172A 14px)',
            }}
            aria-hidden="true"
          />

          {/* Scrolling Dashed Lane Lines (Solo or Multi-Lane) */}
          <div
            className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 flex gap-10 ${
              isRoadPaused
                ? ''
                : isFastRoad
                  ? 'animate-road-scroll-fast'
                  : 'animate-road-scroll'
            }`}
            aria-hidden="true"
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="w-8 h-1.5 bg-[#F8FAFC]/75 rounded-full shrink-0" />
            ))}
          </div>

          {/* SOLO TRACK LAYER */}
          {raceMode === 'SOLO' && (
            <div className="relative w-full h-full">
              {/* Collectible Item ahead */}
              <div
                className="absolute top-1 -translate-y-1 transition-all duration-500 z-10"
                style={{ left: `${Math.min(86, soloCarPercent + 16)}%` }}
              >
                <CollectibleSvg
                  type={feature.collectible}
                  collected={isAnswered && isCorrect}
                />
              </div>

              {/* Obstacle */}
              <div
                className="absolute bottom-2 transition-all duration-500 z-10"
                style={{ left: `${obstaclePercent}%` }}
              >
                <ObstacleSvg
                  type={feature.obstacle}
                  cleared={isAnswered && isCorrect}
                />
              </div>

              {/* Player Race Car */}
              <div
                className="absolute bottom-1.5 transition-all duration-500 ease-out z-20"
                style={{ left: `${soloCarPercent}%` }}
              >
                <RaceCarSvg
                  carColor={selectedCar}
                  speedState={speedState}
                  hasShield={hasShield}
                  size={compact ? 'sm' : 'md'}
                />
              </div>
            </div>
          )}

          {/* TEAM RACE TRACK LANES */}
          {raceMode === 'TEAM' && teams.length > 0 && (
            <div className="relative w-full h-full flex flex-col justify-evenly py-1 px-2">
              {teams.map((team, idx) => {
                const isTurn = idx === activeTeamIndex % teams.length;
                const maxSteps = Math.max(3, Math.ceil((totalQuestions / teams.length) * 1.25));
                const laneLeft = Math.min(82, Math.max(3, (team.progressSteps / maxSteps) * 76 + 3));
                const laneSpeed: SpeedState = isTurn ? speedState : 'idle';

                return (
                  <div key={team.id} className="relative h-7 sm:h-8 flex items-center">
                    <span
                      className={`text-[10px] sm:text-xs font-extrabold px-1.5 py-0.5 rounded bg-[#0F172A]/75 z-30 shrink-0 ${
                        isTurn ? 'text-[#FFC928]' : 'text-[#E2E8F0]'
                      }`}
                    >
                      {team.name}: {team.score}
                    </span>

                    {isTurn && (
                      <div
                        className="absolute top-1/2 -translate-y-1/2 z-10"
                        style={{ left: `${Math.min(88, laneLeft + 14)}%` }}
                      >
                        <ObstacleSvg
                          type={feature.obstacle}
                          cleared={isAnswered && isCorrect}
                        />
                      </div>
                    )}

                    <div
                      className="absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-out z-20"
                      style={{ left: `${laneLeft}%` }}
                    >
                      <RaceCarSvg
                        carColor={team.carColor}
                        speedState={laneSpeed}
                        hasShield={team.hasShield}
                        size="xs"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Live Track Event Callout */}
      <div
        className={`px-4 py-2 sm:px-6 text-xs sm:text-sm font-bold flex flex-wrap items-center justify-between gap-2 border-t ${
          !isAnswered
            ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#334155]'
            : isCorrect
              ? 'bg-[#ECFDF3] border-[#BBF7D0] text-[#14532D]'
              : speedState === 'shielded'
                ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E40AF]'
                : 'bg-[#FEF2F2] border-[#FECACA] text-[#7F1D1D]'
        }`}
      >
        <span>{statusHeadline}</span>
        {isAnswered && isCorrect && lastCollectedItem && (
          <span className="font-extrabold text-[#D97706]">
            Nhận vật phẩm: {feature.collectibleLabelVi}
          </span>
        )}
      </div>
    </section>
  );
};
