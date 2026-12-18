import type { BadgeTierId } from '../data/knowledgeData';
import {
  MAX_SCORE,
  POINTS_PER_QUESTION,
  QUESTIONS,
  type OptionId,
  type QuizOption,
  type QuizQuestion,
} from '../data/questions';

export type AppView =
  | 'HOME'
  | 'PLAYING'
  | 'ROUND_COMPLETE'
  | 'RESULTS'
  | 'PRACTICE_MISTAKES'
  | 'PRACTICE_DONE'
  | 'KNOWLEDGE'
  | 'SUMMARY'
  | 'ACHIEVEMENTS'
  | 'CHALLENGE';

export type CarColorId = 'red' | 'blue' | 'yellow' | 'green';
export type RaceMode = 'SOLO' | 'TEAM';
export type ObstacleType = 'barrier' | 'pothole' | 'traffic-light' | 'puddle' | 'roadworks';
export type CollectibleType = 'star' | 'turbo' | 'shield' | 'trophy';
export type SpeedState =
  | 'idle'
  | 'cruising'
  | 'speed_up'
  | 'turbo'
  | 'slowed'
  | 'stopped'
  | 'shielded';

export interface RaceCarOption {
  id: CarColorId;
  nameEn: string;
  nameVi: string;
  bodyColor: string;
  roofColor: string;
  stripeColor: string;
  accentBg: string;
  borderColor: string;
}

export const CAR_OPTIONS: RaceCarOption[] = [
  {
    id: 'red',
    nameEn: 'Red Rocket',
    nameVi: 'Xe Đỏ Tia Chớp',
    bodyColor: '#F15B5B',
    roofColor: '#DC2626',
    stripeColor: '#FFC928',
    accentBg: '#FEF2F2',
    borderColor: '#F15B5B',
  },
  {
    id: 'blue',
    nameEn: 'Blue Cruiser',
    nameVi: 'Xe Xanh Siêu Tốc',
    bodyColor: '#2196F3',
    roofColor: '#1565C0',
    stripeColor: '#FFFFFF',
    accentBg: '#EFF6FF',
    borderColor: '#2196F3',
  },
  {
    id: 'yellow',
    nameEn: 'Sunny Racer',
    nameVi: 'Xe Vàng Năng Động',
    bodyColor: '#FFC928',
    roofColor: '#D97706',
    stripeColor: '#16243E',
    accentBg: '#FFFBEB',
    borderColor: '#EAB308',
  },
  {
    id: 'green',
    nameEn: 'Eco Sprinter',
    nameVi: 'Xe Xanh Lá An Toàn',
    bodyColor: '#37B76A',
    roofColor: '#1F7A43',
    stripeColor: '#FFC928',
    accentBg: '#ECFDF3',
    borderColor: '#37B76A',
  },
];

export interface TeamParticipant {
  id: number;
  name: string;
  carColor: CarColorId;
  score: number;
  correctCount: number;
  wrongCount: number;
  currentCombo: number;
  maxCombo: number;
  hasShield: boolean;
  itemsCollected: Record<CollectibleType, number>;
  progressSteps: number;
}

export interface RaceConfig {
  mode: RaceMode;
  playerName: string;
  selectedCar: CarColorId;
  teamCount: 2 | 3 | 4;
  teamNames: string[];
  teamCars: CarColorId[];
  classroomMode: boolean;
}

export const DEFAULT_RACE_CONFIG: RaceConfig = {
  mode: 'SOLO',
  playerName: '',
  selectedCar: 'red',
  teamCount: 2,
  teamNames: ['Team 1', 'Team 2', 'Team 3', 'Team 4'],
  teamCars: ['red', 'blue', 'yellow', 'green'],
  classroomMode: false,
};

export interface QuestionTrackFeature {
  obstacle: ObstacleType;
  obstacleLabelVi: string;
  collectible: CollectibleType;
  collectibleLabelVi: string;
}

export interface GameState {
  currentIndex: number;
  sessionQuestions: QuizQuestion[];
  answers: Record<number, OptionId>;
  currentCombo: number;
  maxCombo: number;
  raceMode: RaceMode;
  playerName: string;
  selectedCar: CarColorId;
  hasShield: boolean;
  speedState: SpeedState;
  lastCollectedItem: CollectibleType | null;
  itemsCollected: Record<CollectibleType, number>;
  teams: TeamParticipant[];
  activeTeamIndex: number;
  questionTeamMap: Record<number, number>;
}

export interface MistakeItem {
  question: QuizQuestion;
  chosenOptionId: OptionId;
  chosenText: string;
  correctOptionId: OptionId;
  correctText: string;
  teamName?: string;
}

export interface OfficialResultSnapshot {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  maxCombo: number;
  mistakes: MistakeItem[];
  raceMode: RaceMode;
  playerName: string;
  selectedCar: CarColorId;
  itemsCollected: Record<CollectibleType, number>;
  teams: TeamParticipant[];
}

export interface AchievementInfo {
  tier: BadgeTierId;
  title: string;
  message: string;
  rangeLabel: string;
}

const OPTION_LETTERS: OptionId[] = ['A', 'B', 'C', 'D', 'E', 'F'];

export function emptyCollectibles(): Record<CollectibleType, number> {
  return { star: 0, turbo: 0, shield: 0, trophy: 0 };
}

export function getCarOption(carId: CarColorId): RaceCarOption {
  return CAR_OPTIONS.find((c) => c.id === carId) ?? CAR_OPTIONS[0];
}

export function getStageTitleVi(round: 1 | 2 | 3): string {
  if (round === 1) return 'Chặng 1: Đường Biển Báo (Traffic Sign Road)';
  if (round === 2) return 'Chặng 2: Luật Giao Thông (Traffic Rules)';
  return 'Chặng 3: Lái Xe An Toàn (Safe Driving)';
}

export function getQuestionTrackFeature(
  questionIndex: number,
  round: 1 | 2 | 3,
): QuestionTrackFeature {
  const obstacles: Array<{ type: ObstacleType; label: string }> = [
    { type: 'barrier', label: 'Rào chắn giao thông' },
    { type: 'traffic-light', label: 'Đèn tín hiệu' },
    { type: 'pothole', label: 'Ổ gà trên đường' },
    { type: 'roadworks', label: 'Công trường phía trước' },
    { type: 'puddle', label: 'Vũng nước trơn trượt' },
    { type: 'barrier', label: 'Ngã tư phân làn' },
    { type: 'roadworks', label: 'Đoạn đường hẹp' },
    { type: 'traffic-light', label: 'Đèn đỏ ngã tư' },
    { type: 'puddle', label: 'Khu vực sang đường' },
    { type: 'barrier', label: 'Chặng cuối về đích' },
  ];

  const collectibles: Array<{ type: CollectibleType; label: string }> = [
    { type: 'star', label: 'Ngôi sao an toàn' },
    { type: 'shield', label: 'Khiên bảo vệ' },
    { type: 'turbo', label: 'Năng lượng Turbo' },
    { type: 'trophy', label: 'Cúp chặng 1' },
    { type: 'star', label: 'Ngôi sao an toàn' },
    { type: 'shield', label: 'Khiên bảo vệ' },
    { type: 'turbo', label: 'Cúp chặng 2' },
    { type: 'star', label: 'Ngôi sao an toàn' },
    { type: 'turbo', label: 'Tăng tốc nước rút' },
    { type: 'trophy', label: 'Cúp về đích' },
  ];

  const safeIdx = Math.max(0, Math.min(9, questionIndex));
  const ob = obstacles[safeIdx] ?? (round === 3 ? obstacles[7] : obstacles[0]);
  const col = collectibles[safeIdx] ?? collectibles[0];

  return {
    obstacle: ob.type,
    obstacleLabelVi: ob.label,
    collectible: col.type,
    collectibleLabelVi: col.label,
  };
}

export function shuffleOptionsForQuestion(
  question: QuizQuestion,
  rng: () => number = Math.random,
): QuizQuestion {
  const cloned = question.options.map((opt) => ({ ...opt }));
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = cloned[i];
    cloned[i] = cloned[j];
    cloned[j] = tmp;
  }

  let newCorrectId: OptionId = question.correctAnswer;
  const reletteredOptions: QuizOption[] = cloned.map((opt, idx) => {
    const letter = OPTION_LETTERS[idx];
    if (opt.id === question.correctAnswer) {
      newCorrectId = letter;
    }
    return {
      id: letter,
      text: opt.text,
    };
  });

  return {
    ...question,
    options: reletteredOptions,
    correctAnswer: newCorrectId,
  };
}

export function buildShuffledSessionQuestions(
  sourceQuestions: QuizQuestion[] = QUESTIONS,
  rng: () => number = Math.random,
): QuizQuestion[] {
  return sourceQuestions.map((q) => shuffleOptionsForQuestion(q, rng));
}

export function buildInitialTeams(config: RaceConfig): TeamParticipant[] {
  if (config.mode !== 'TEAM') return [];
  const count = config.teamCount;
  return Array.from({ length: count }, (_, idx) => {
    const fallbackName = `Team ${idx + 1}`;
    const rawName = (config.teamNames[idx] ?? '').trim();
    const carColor = config.teamCars[idx] ?? CAR_OPTIONS[idx % CAR_OPTIONS.length].id;
    return {
      id: idx + 1,
      name: rawName || fallbackName,
      carColor,
      score: 0,
      correctCount: 0,
      wrongCount: 0,
      currentCombo: 0,
      maxCombo: 0,
      hasShield: false,
      itemsCollected: emptyCollectibles(),
      progressSteps: 0,
    };
  });
}

export function createNewGameState(
  sourceQuestions: QuizQuestion[] = QUESTIONS,
  rng: () => number = Math.random,
  config: RaceConfig = DEFAULT_RACE_CONFIG,
): GameState {
  return {
    currentIndex: 0,
    sessionQuestions: buildShuffledSessionQuestions(sourceQuestions, rng),
    answers: {},
    currentCombo: 0,
    maxCombo: 0,
    raceMode: config.mode,
    playerName: config.playerName.trim(),
    selectedCar: config.selectedCar,
    hasShield: false,
    speedState: 'idle',
    lastCollectedItem: null,
    itemsCollected: emptyCollectibles(),
    teams: buildInitialTeams(config),
    activeTeamIndex: 0,
    questionTeamMap: {},
  };
}

export function selectOptionForCurrentQuestion(
  state: GameState,
  optionId: OptionId,
): GameState {
  const currentQuestion = state.sessionQuestions[state.currentIndex];
  if (!currentQuestion) {
    return state;
  }

  // Lock answer once selected: prevents double-click scoring or changing answers
  if (state.answers[currentQuestion.id] !== undefined) {
    return state;
  }

  const isCorrect = optionId === currentQuestion.correctAnswer;
  const feature = getQuestionTrackFeature(state.currentIndex, currentQuestion.round);

  if (state.raceMode === 'TEAM' && state.teams.length > 0) {
    const activeIdx = state.activeTeamIndex % state.teams.length;
    const activeTeam = state.teams[activeIdx];
    const nextTeamCombo = isCorrect ? activeTeam.currentCombo + 1 : 0;
    const nextTeamMaxCombo = Math.max(activeTeam.maxCombo, nextTeamCombo);

    let nextShield = activeTeam.hasShield;
    let nextSpeedState: SpeedState = 'cruising';
    let collectedNow: CollectibleType | null = null;
    const nextTeamItems = { ...activeTeam.itemsCollected };
    const nextTotalItems = { ...state.itemsCollected };

    if (isCorrect) {
      collectedNow = feature.collectible;
      nextTeamItems[collectedNow] += 1;
      nextTotalItems[collectedNow] += 1;
      if (collectedNow === 'shield') {
        nextShield = true;
      }
      if (nextTeamCombo >= 3) {
        nextSpeedState = 'turbo';
      } else if (nextTeamCombo === 2) {
        nextSpeedState = 'speed_up';
      } else {
        nextSpeedState = 'cruising';
      }
    } else if (activeTeam.hasShield) {
      nextShield = false;
      nextSpeedState = 'shielded';
    } else {
      nextSpeedState = currentQuestion.round === 3 ? 'stopped' : 'slowed';
    }

    const updatedTeams = state.teams.map((team, idx) => {
      if (idx !== activeIdx) return team;
      return {
        ...team,
        score: team.score + (isCorrect ? POINTS_PER_QUESTION : 0),
        correctCount: team.correctCount + (isCorrect ? 1 : 0),
        wrongCount: team.wrongCount + (isCorrect ? 0 : 1),
        currentCombo: nextTeamCombo,
        maxCombo: nextTeamMaxCombo,
        hasShield: nextShield,
        itemsCollected: nextTeamItems,
        progressSteps: team.progressSteps + (isCorrect ? 1.25 : 0.45),
      };
    });

    const nextGlobalCombo = isCorrect ? state.currentCombo + 1 : 0;
    const nextGlobalMaxCombo = Math.max(state.maxCombo, nextGlobalCombo);

    return {
      ...state,
      answers: {
        ...state.answers,
        [currentQuestion.id]: optionId,
      },
      currentCombo: nextTeamCombo,
      maxCombo: Math.max(state.maxCombo, nextGlobalMaxCombo, nextTeamMaxCombo),
      hasShield: nextShield,
      speedState: nextSpeedState,
      lastCollectedItem: collectedNow,
      itemsCollected: nextTotalItems,
      teams: updatedTeams,
      questionTeamMap: {
        ...state.questionTeamMap,
        [currentQuestion.id]: activeTeam.id,
      },
    };
  }

  // SOLO MODE
  const nextCombo = isCorrect ? state.currentCombo + 1 : 0;
  const nextMaxCombo = Math.max(state.maxCombo, nextCombo);
  let nextShield = state.hasShield;
  let nextSpeedState: SpeedState = 'cruising';
  let collectedNow: CollectibleType | null = null;
  const nextItems = { ...state.itemsCollected };

  if (isCorrect) {
    collectedNow = feature.collectible;
    nextItems[collectedNow] += 1;
    if (collectedNow === 'shield') {
      nextShield = true;
    }
    if (nextCombo >= 3) {
      nextSpeedState = 'turbo';
    } else if (nextCombo === 2) {
      nextSpeedState = 'speed_up';
    } else {
      nextSpeedState = 'cruising';
    }
  } else if (state.hasShield) {
    nextShield = false;
    nextSpeedState = 'shielded';
  } else {
    nextSpeedState = currentQuestion.round === 3 ? 'stopped' : 'slowed';
  }

  return {
    ...state,
    answers: {
      ...state.answers,
      [currentQuestion.id]: optionId,
    },
    currentCombo: nextCombo,
    maxCombo: nextMaxCombo,
    hasShield: nextShield,
    speedState: nextSpeedState,
    lastCollectedItem: collectedNow,
    itemsCollected: nextItems,
  };
}

export function advanceGameQuestion(state: GameState): {
  nextState: GameState;
  completed: boolean;
} {
  const currentQuestion = state.sessionQuestions[state.currentIndex];
  if (!currentQuestion || state.answers[currentQuestion.id] === undefined) {
    return { nextState: state, completed: false };
  }

  if (state.currentIndex >= state.sessionQuestions.length - 1) {
    return { nextState: state, completed: true };
  }

  const nextTeamIndex =
    state.raceMode === 'TEAM' && state.teams.length > 0
      ? (state.activeTeamIndex + 1) % state.teams.length
      : state.activeTeamIndex;

  return {
    nextState: {
      ...state,
      currentIndex: state.currentIndex + 1,
      speedState: 'idle',
      lastCollectedItem: null,
      activeTeamIndex: nextTeamIndex,
    },
    completed: false,
  };
}

export function calculateGameStats(
  answers: Record<number, OptionId>,
  sessionQuestions: QuizQuestion[] = QUESTIONS,
) {
  let correctCount = 0;
  let wrongCount = 0;

  for (const q of sessionQuestions) {
    const chosen = answers[q.id];
    if (chosen === undefined) continue;
    if (chosen === q.correctAnswer) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const maxPossible = sessionQuestions.length * POINTS_PER_QUESTION;
  const score = Math.min(maxPossible, Math.min(MAX_SCORE, correctCount * POINTS_PER_QUESTION));

  return {
    totalQuestions: sessionQuestions.length,
    correctCount,
    wrongCount,
    score,
  };
}

export function extractMistakes(
  answers: Record<number, OptionId>,
  sessionQuestions: QuizQuestion[],
  teams: TeamParticipant[] = [],
  questionTeamMap: Record<number, number> = {},
): MistakeItem[] {
  const mistakes: MistakeItem[] = [];

  for (const q of sessionQuestions) {
    const chosenId = answers[q.id];
    if (chosenId !== undefined && chosenId !== q.correctAnswer) {
      const chosenOption = q.options.find((o) => o.id === chosenId);
      const correctOption = q.options.find((o) => o.id === q.correctAnswer);
      const teamId = questionTeamMap[q.id];
      const teamName = teamId ? teams.find((t) => t.id === teamId)?.name : undefined;
      mistakes.push({
        question: q,
        chosenOptionId: chosenId,
        chosenText: chosenOption?.text ?? '',
        correctOptionId: q.correctAnswer,
        correctText: correctOption?.text ?? '',
        teamName,
      });
    }
  }

  return mistakes;
}

export function buildOfficialResultSnapshot(state: GameState): OfficialResultSnapshot {
  const stats = calculateGameStats(state.answers, state.sessionQuestions);
  const mistakes = extractMistakes(
    state.answers,
    state.sessionQuestions,
    state.teams,
    state.questionTeamMap,
  );

  return {
    totalQuestions: stats.totalQuestions,
    correctCount: stats.correctCount,
    wrongCount: stats.wrongCount,
    score: stats.score,
    maxCombo: state.maxCombo,
    mistakes,
    raceMode: state.raceMode,
    playerName: state.playerName,
    selectedCar: state.selectedCar,
    itemsCollected: state.itemsCollected,
    teams: state.teams,
  };
}

export function computeTeamStandings(teams: TeamParticipant[]): TeamParticipant[] {
  return [...teams].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (b.maxCombo !== a.maxCombo) return b.maxCombo - a.maxCombo;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return a.id - b.id;
  });
}

export function getComboLabel(combo: number): string | null {
  if (combo >= 5) return 'SUPER TURBO BOOST!';
  if (combo >= 3) return 'TURBO BOOST!';
  if (combo === 2) return 'SPEED UP!';
  return null;
}

export function getAchievementInfo(score: number): AchievementInfo {
  if (score >= 90) {
    return {
      tier: 'gold',
      title: 'GOLD TRAFFIC CHAMPION',
      message: 'Xuất sắc! Bạn là nhà vô địch đường đua an toàn!',
      rangeLabel: '90–100 points',
    };
  }
  if (score >= 70) {
    return {
      tier: 'silver',
      title: 'SILVER RACER',
      message: 'Tuyệt vời! Tay đua rất am hiểu luật giao thông!',
      rangeLabel: '70–80 points',
    };
  }
  if (score >= 50) {
    return {
      tier: 'bronze',
      title: 'BRONZE RACER',
      message: 'Cố gắng tốt! Tiếp tục luyện tập để bứt tốc nhé!',
      rangeLabel: '50–60 points',
    };
  }
  return {
    tier: 'junior',
    title: 'JUNIOR RACER',
    message: 'Đừng bỏ cuộc! Ôn thêm từ vựng và thử lại nào!',
    rangeLabel: '0–40 points',
  };
}

export const ALL_ACHIEVEMENT_TIERS: AchievementInfo[] = [
  getAchievementInfo(100),
  getAchievementInfo(80),
  getAchievementInfo(60),
  getAchievementInfo(40),
];

export function getResultFeedbackMessage(score: number): string {
  if (score >= 90) {
    return 'EXCELLENT! YOU ARE THE TRAFFIC CHAMPION!';
  }
  if (score >= 70) {
    return 'GREAT RACE! YOU KNOW MANY TRAFFIC RULES!';
  }
  if (score >= 50) {
    return 'GOOD RACE! KEEP LEARNING AND PRACTISING!';
  }
  return 'KEEP PRACTISING! YOU CAN RACE FASTER NEXT TIME!';
}
