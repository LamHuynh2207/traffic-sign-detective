import type { VisualId } from './knowledgeData';

export type OptionId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export type { VisualId };

export interface QuizOption {
  id: OptionId;
  text: string;
}

export interface QuizQuestion {
  id: number;
  round: 1 | 2 | 3;
  roundTitle: string;
  question: string;
  visual: VisualId;
  visualMode: 'large-sign' | 'small-sign' | 'scene';
  options: QuizOption[];
  correctAnswer: OptionId;
  explanation: string;
}

export const POINTS_PER_QUESTION = 10;
export const TOTAL_QUESTIONS = 10;
export const MAX_SCORE = 100;

export const QUESTIONS: QuizQuestion[] = [
  // ROUND 1: IDENTIFY THE TRAFFIC SIGNS (4 QUESTIONS)
  {
    id: 1,
    round: 1,
    roundTitle: 'IDENTIFY THE TRAFFIC SIGNS',
    question: 'What does this traffic sign mean?',
    visual: 'no-right-turn',
    visualMode: 'large-sign',
    options: [
      { id: 'A', text: 'No right turn' },
      { id: 'B', text: 'Traffic lights' },
      { id: 'C', text: 'Cycle lane' },
      { id: 'D', text: 'No cycling' },
      { id: 'E', text: 'School ahead' },
      { id: 'F', text: 'Hospital ahead' },
    ],
    correctAnswer: 'A',
    explanation: 'Đây là biển cấm rẽ phải. Người tham gia giao thông không được rẽ phải.',
  },
  {
    id: 2,
    round: 1,
    roundTitle: 'IDENTIFY THE TRAFFIC SIGNS',
    question: 'What does this traffic sign mean?',
    visual: 'traffic-lights',
    visualMode: 'large-sign',
    options: [
      { id: 'A', text: 'No cycling' },
      { id: 'B', text: 'School ahead' },
      { id: 'C', text: 'Traffic lights' },
      { id: 'D', text: 'Hospital ahead' },
      { id: 'E', text: 'Cycle lane' },
      { id: 'F', text: 'No right turn' },
    ],
    correctAnswer: 'C',
    explanation: 'Đây là biển báo đèn giao thông. Người tham gia giao thông cần chú ý tín hiệu đèn.',
  },
  {
    id: 3,
    round: 1,
    roundTitle: 'IDENTIFY THE TRAFFIC SIGNS',
    question: 'What does this traffic sign mean?',
    visual: 'cycle-lane',
    visualMode: 'large-sign',
    options: [
      { id: 'A', text: 'Hospital ahead' },
      { id: 'B', text: 'Cycle lane' },
      { id: 'C', text: 'No right turn' },
      { id: 'D', text: 'School ahead' },
      { id: 'E', text: 'Traffic lights' },
      { id: 'F', text: 'No cycling' },
    ],
    correctAnswer: 'B',
    explanation: 'Đây là biển báo làn đường dành cho xe đạp.',
  },
  {
    id: 4,
    round: 1,
    roundTitle: 'IDENTIFY THE TRAFFIC SIGNS',
    question: 'What does this traffic sign mean?',
    visual: 'school-ahead',
    visualMode: 'large-sign',
    options: [
      { id: 'A', text: 'No cycling' },
      { id: 'B', text: 'Traffic lights' },
      { id: 'C', text: 'Hospital ahead' },
      { id: 'D', text: 'School ahead' },
      { id: 'E', text: 'No right turn' },
      { id: 'F', text: 'Cycle lane' },
    ],
    correctAnswer: 'D',
    explanation: 'Đây là biển cảnh báo phía trước có trường học. Người lái xe cần chú ý và giảm tốc độ.',
  },

  // ROUND 2: WHAT DOES THE SIGN MEAN? (3 QUESTIONS)
  {
    id: 5,
    round: 2,
    roundTitle: 'WHAT DOES THE SIGN MEAN?',
    question: 'A "no cycling" sign means:',
    visual: 'no-cycling',
    visualMode: 'small-sign',
    options: [
      { id: 'A', text: 'We are allowed to ride bicycles here.' },
      { id: 'B', text: 'We are not allowed to cycle here.' },
      { id: 'C', text: 'We must ride bicycles here.' },
    ],
    correctAnswer: 'B',
    explanation: 'Biển cấm xe đạp. Chúng ta không được đi xe đạp vào khu vực này.',
  },
  {
    id: 6,
    round: 2,
    roundTitle: 'WHAT DOES THE SIGN MEAN?',
    question: 'A "no right turn" sign means:',
    visual: 'no-right-turn',
    visualMode: 'small-sign',
    options: [
      { id: 'A', text: 'We must turn right.' },
      { id: 'B', text: 'We can turn right.' },
      { id: 'C', text: 'We must not turn right.' },
    ],
    correctAnswer: 'C',
    explanation: 'Biển cấm rẽ phải. Chúng ta không được rẽ phải.',
  },
  {
    id: 7,
    round: 2,
    roundTitle: 'WHAT DOES THE SIGN MEAN?',
    question: 'A "cycle lane" sign means:',
    visual: 'cycle-lane',
    visualMode: 'small-sign',
    options: [
      { id: 'A', text: 'This lane is for bicycles.' },
      { id: 'B', text: 'This lane is for cars only.' },
      { id: 'C', text: 'We must not ride bicycles here.' },
    ],
    correctAnswer: 'A',
    explanation: 'Đây là làn đường dành cho xe đạp.',
  },

  // ROUND 3: BE A SAFE ROAD USER! (3 QUESTIONS)
  {
    id: 8,
    round: 3,
    roundTitle: 'BE A SAFE ROAD USER!',
    question: 'You are riding a bicycle. The traffic light is red. What should you do?',
    visual: 'scene-red-light',
    visualMode: 'scene',
    options: [
      { id: 'A', text: 'You should go.' },
      { id: 'B', text: "You shouldn't stop." },
      { id: 'C', text: 'You should stop.' },
    ],
    correctAnswer: 'C',
    explanation: 'Khi đèn đỏ, chúng ta nên dừng lại.',
  },
  {
    id: 9,
    round: 3,
    roundTitle: 'BE A SAFE ROAD USER!',
    question: 'You are walking across the road. There is no pedestrian crossing nearby. What should you do?',
    visual: 'scene-cross-road',
    visualMode: 'scene',
    options: [
      { id: 'A', text: 'You should run across the road.' },
      { id: 'B', text: 'You should find a safe place to cross.' },
      { id: 'C', text: "You shouldn't look at the traffic." },
    ],
    correctAnswer: 'B',
    explanation: 'Chúng ta nên tìm nơi an toàn để sang đường và quan sát các phương tiện.',
  },
  {
    id: 10,
    round: 3,
    roundTitle: 'BE A SAFE ROAD USER!',
    question: 'Your friend is riding a bicycle without a helmet. What should you say?',
    visual: 'scene-helmet',
    visualMode: 'scene',
    options: [
      { id: 'A', text: 'You should wear a helmet.' },
      { id: 'B', text: "You shouldn't wear a helmet." },
      { id: 'C', text: 'You should ride faster.' },
    ],
    correctAnswer: 'A',
    explanation: 'Khi đi xe đạp, chúng ta nên đội mũ bảo hiểm để bảo vệ bản thân.',
  },
];
