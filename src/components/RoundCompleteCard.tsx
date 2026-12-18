import React from 'react';
import { ArrowRight, Flag, Home, Star } from 'lucide-react';
import {
  computeTeamStandings,
  getStageTitleVi,
  type CarColorId,
  type RaceMode,
  type TeamParticipant,
} from '../utils/gameLogic';
import { ConfettiBurst } from './ConfettiBurst';
import { RaceCarSvg } from './RaceTrackView';

interface RoundCompleteCardProps {
  completedRound: 1 | 2;
  score: number;
  raceMode: RaceMode;
  selectedCar: CarColorId;
  teams: TeamParticipant[];
  onContinue: () => void;
  onGoHome: () => void;
}

export const RoundCompleteCard: React.FC<RoundCompleteCardProps> = ({
  completedRound,
  score,
  raceMode,
  selectedCar,
  teams,
  onContinue,
  onGoHome,
}) => {
  const nextRound = (completedRound + 1) as 2 | 3;
  const nextStageTitle = getStageTitleVi(nextRound);
  const standings = raceMode === 'TEAM' ? computeTeamStandings(teams) : [];
  const leadTeam = standings[0];

  return (
    <main className="min-h-[calc(100vh-70px)] flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
      <div className="relative overflow-hidden w-full max-w-xl bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_10px_0_0_#D8E6F8] p-6 sm:p-10 text-center animate-question-enter">
        <ConfettiBurst />

        <div className="flex justify-center mb-3">
          <RaceCarSvg
            carColor={leadTeam ? leadTeam.carColor : selectedCar}
            speedState="speed_up"
            size="lg"
          />
        </div>

        <div className="flex justify-center gap-2 mb-3">
          <Star className="w-8 h-8 text-[#FFC928] fill-[#FFC928]" aria-hidden="true" />
          <Flag className="w-9 h-9 text-[#37B76A]" aria-hidden="true" />
          <Star className="w-8 h-8 text-[#FFC928] fill-[#FFC928]" aria-hidden="true" />
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#16243E] mb-2">
          STAGE {completedRound} COMPLETED!
        </h1>

        <p className="text-base sm:text-lg font-bold text-[#37B76A] mb-5 tabular-nums">
          {raceMode === 'TEAM' && leadTeam
            ? `Dẫn đầu tạm thời: ${leadTeam.name} (${leadTeam.score} điểm)`
            : `ĐIỂM HIỆN TẠI: ${score} ĐIỂM`}
        </p>

        {raceMode === 'TEAM' && standings.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 mb-5 text-left">
            {standings.map((team, idx) => (
              <div
                key={team.id}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-3.5 py-2 flex items-center justify-between text-sm font-bold text-[#16243E] tabular-nums"
              >
                <span className="truncate">
                  #{idx + 1} {team.name}
                </span>
                <span className="text-[#2196F3] font-extrabold">{team.score} pts</span>
              </div>
            ))}
          </div>
        )}

        <div className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-2xl p-4 sm:p-5 mb-7">
          <div className="text-xs font-extrabold text-[#2196F3] mb-1">CHẶNG TIẾP THEO</div>
          <div className="font-display text-lg sm:text-xl font-extrabold text-[#16243E]">
            {nextStageTitle}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onContinue}
            className="w-full sm:w-auto min-h-[54px] px-8 py-3.5 bg-[#2196F3] hover:bg-[#1976D2] active:translate-y-0.5 text-white font-display text-lg font-extrabold rounded-2xl shadow-[0_5px_0_0_#1565C0] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>TIẾP TỤC CHẶNG {nextRound}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto min-h-[54px] px-5 py-3.5 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display text-base font-extrabold rounded-2xl border-2 border-[#DCE8F8] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#2196F3]" aria-hidden="true" />
            <span>HOME</span>
          </button>
        </div>
      </div>
    </main>
  );
};
