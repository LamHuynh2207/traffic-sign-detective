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
  | 'RESULTS'
  | 'PRACTICE_MISTAKES'
  | 'PRACTICE_DONE'
  | 'KNOWLEDGE'
  | 'SUMMARY'
  | 'ACHIEVEMENTS'
  | 'CHALLENGE';

export interface GameState {
  currentIndex: number;
  sessionQuestions: QuizQuestion[];
  answers: Record<number, OptionId>;
  currentCombo: number;
  maxCombo: number;
}

export interface MistakeItem {
  question: QuizQuestion;
  chosenOptionId: OptionId;
  chosenText: string;
  correctOptionId: OptionId;
  correctText: string;
}

export interface OfficialResultSnapshot {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  maxCombo: number;
  mistakes: MistakeItem[];
}

export interface AchievementInfo {
  tier: BadgeTierId;
  title: string;
  message: string;
  rangeLabel: string;
}

const OPTION_LETTERS: OptionId[] = ['A', 'B', 'C', 'D', 'E', 'F'];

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

export function createNewGameState(
  sourceQuestions: QuizQuestion[] = QUESTIONS,
  rng: () => number = Math.random,
): GameState {
  return {
    currentIndex: 0,
    sessionQuestions: buildShuffledSessionQuestions(sourceQuestions, rng),
    answers: {},
    currentCombo: 0,
    maxCombo: 0,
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
  const nextCombo = isCorrect ? state.currentCombo + 1 : 0;
  const nextMaxCombo = Math.max(state.maxCombo, nextCombo);

  return {
    ...state,
    answers: {
      ...state.answers,
      [currentQuestion.id]: optionId,
    },
    currentCombo: nextCombo,
    maxCombo: nextMaxCombo,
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

  return {
    nextState: {
      ...state,
      currentIndex: state.currentIndex + 1,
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
): MistakeItem[] {
  const mistakes: MistakeItem[] = [];

  for (const q of sessionQuestions) {
    const chosenId = answers[q.id];
    if (chosenId !== undefined && chosenId !== q.correctAnswer) {
      const chosenOption = q.options.find((o) => o.id === chosenId);
      const correctOption = q.options.find((o) => o.id === q.correctAnswer);
      mistakes.push({
        question: q,
        chosenOptionId: chosenId,
        chosenText: chosenOption?.text ?? '',
        correctOptionId: q.correctAnswer,
        correctText: correctOption?.text ?? '',
      });
    }
  }

  return mistakes;
}

export function buildOfficialResultSnapshot(state: GameState): OfficialResultSnapshot {
  const stats = calculateGameStats(state.answers, state.sessionQuestions);
  const mistakes = extractMistakes(state.answers, state.sessionQuestions);

  return {
    totalQuestions: stats.totalQuestions,
    correctCount: stats.correctCount,
    wrongCount: stats.wrongCount,
    score: stats.score,
    maxCombo: state.maxCombo,
    mistakes,
  };
}

export function getComboLabel(combo: number): string | null {
  if (combo >= 5) return 'TRAFFIC MASTER!';
  if (combo >= 3) return 'SUPER DETECTIVE!';
  if (combo === 2) return 'NICE JOB!';
  return null;
}

export function getAchievementInfo(score: number): AchievementInfo {
  if (score >= 90) {
    return {
      tier: 'gold',
      title: 'GOLD TRAFFIC DETECTIVE',
      message: 'Excellent! You are a traffic expert!',
      rangeLabel: '90–100 points',
    };
  }
  if (score >= 70) {
    return {
      tier: 'silver',
      title: 'SILVER TRAFFIC DETECTIVE',
      message: 'Great job! Keep following traffic rules!',
      rangeLabel: '70–80 points',
    };
  }
  if (score >= 50) {
    return {
      tier: 'bronze',
      title: 'BRONZE TRAFFIC DETECTIVE',
      message: 'Good try! Keep practising!',
      rangeLabel: '50–60 points',
    };
  }
  return {
    tier: 'junior',
    title: 'JUNIOR DETECTIVE',
    message: "Don't give up! Keep learning!",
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
    return 'EXCELLENT! You are a traffic expert!';
  }
  if (score >= 70) {
    return 'GREAT JOB! You know many traffic rules!';
  }
  if (score >= 50) {
    return 'GOOD TRY! Keep learning and practising!';
  }
  return 'KEEP PRACTISING! You can do better next time!';
}
