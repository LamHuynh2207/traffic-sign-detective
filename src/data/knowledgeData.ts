export type VisualId =
  | 'no-right-turn'
  | 'traffic-lights'
  | 'cycle-lane'
  | 'school-ahead'
  | 'no-cycling'
  | 'hospital-ahead'
  | 'scene-red-light'
  | 'scene-cross-road'
  | 'scene-helmet'
  | 'tip-pavement'
  | 'tip-obey-signs'
  | 'tip-no-phone'
  | 'challenge-school';

export type BadgeTierId = 'gold' | 'silver' | 'bronze' | 'junior';

export interface VocabularyCard {
  id: string;
  english: string;
  phonetic: string;
  vietnamese: string;
  explanation: string;
  visual: VisualId;
}

export interface GrammarMiniQuestion {
  id: number;
  sentenceBefore: string;
  sentenceAfter: string;
  correctAnswer: 'should' | "shouldn't";
  explanation: string;
}

export interface SafetyTipItem {
  id: number;
  english: string;
  vietnamese: string;
  visual: VisualId;
}

export interface RealLifeSituation {
  id: number;
  title: string;
  question: string;
  options: { id: 'A' | 'B' | 'C'; text: string }[];
  correctAnswer: 'A' | 'B' | 'C';
  visual: VisualId;
  explanation: string;
  safetyAdvice: string;
}

export const VOCABULARY_CARDS: VocabularyCard[] = [
  {
    id: 'no-right-turn',
    english: 'No right turn',
    phonetic: '/nəʊ raɪt tɜːn/',
    vietnamese: 'Cấm rẽ phải.',
    explanation: 'Báo hiệu người tham gia giao thông không được phép rẽ sang phải tại giao lộ hoặc đoạn đường phía trước.',
    visual: 'no-right-turn',
  },
  {
    id: 'traffic-lights',
    english: 'Traffic lights',
    phonetic: '/ˈtræfɪk laɪts/',
    vietnamese: 'Đèn giao thông.',
    explanation: 'Báo hiệu phía trước có hệ thống đèn tín hiệu đỏ, vàng, xanh để điều khiển luồng phương tiện và người đi bộ.',
    visual: 'traffic-lights',
  },
  {
    id: 'cycle-lane',
    english: 'Cycle lane',
    phonetic: '/ˈsaɪkl leɪn/',
    vietnamese: 'Làn đường dành cho xe đạp.',
    explanation: 'Chỉ dẫn phần đường dành riêng cho người đi xe đạp di chuyển an toàn, tách biệt với xe cơ giới.',
    visual: 'cycle-lane',
  },
  {
    id: 'no-cycling',
    english: 'No cycling',
    phonetic: '/nəʊ ˈsaɪklɪŋ/',
    vietnamese: 'Cấm đi xe đạp.',
    explanation: 'Cấm người đi xe đạp đi vào đoạn đường hoặc khu vực có đặt biển báo này.',
    visual: 'no-cycling',
  },
  {
    id: 'school-ahead',
    english: 'School ahead',
    phonetic: '/skuːl əˈhed/',
    vietnamese: 'Phía trước có trường học.',
    explanation: 'Cảnh báo người lái xe giảm tốc độ và chú ý quan sát vì phía trước thường có nhiều học sinh qua đường.',
    visual: 'school-ahead',
  },
  {
    id: 'hospital-ahead',
    english: 'Hospital ahead',
    phonetic: '/ˈhɒspɪtl əˈhed/',
    vietnamese: 'Phía trước có bệnh viện.',
    explanation: 'Chỉ dẫn gần khu vực bệnh viện; người tham gia giao thông cần đi chậm, giữ trật tự và không bấm còi to.',
    visual: 'hospital-ahead',
  },
];

export const GRAMMAR_MINI_QUIZ: GrammarMiniQuestion[] = [
  {
    id: 1,
    sentenceBefore: 'You',
    sentenceAfter: 'wear a helmet when riding a bicycle.',
    correctAnswer: 'should',
    explanation: 'Đội mũ bảo hiểm là việc nên làm để bảo vệ an toàn nên dùng "should".',
  },
  {
    id: 2,
    sentenceBefore: 'We',
    sentenceAfter: 'go when the traffic light is red.',
    correctAnswer: "shouldn't",
    explanation: 'Khi đèn đỏ chúng ta không được đi tiếp, nên dùng "shouldn\'t".',
  },
  {
    id: 3,
    sentenceBefore: 'You',
    sentenceAfter: 'look at your phone while crossing the road.',
    correctAnswer: "shouldn't",
    explanation: 'Nhìn điện thoại khi sang đường rất nguy hiểm, không nên làm nên dùng "shouldn\'t".',
  },
];

export const TRAFFIC_SAFETY_TIPS: SafetyTipItem[] = [
  {
    id: 1,
    english: 'Always wear a helmet when riding a bicycle.',
    vietnamese: 'Luôn đội mũ bảo hiểm khi đi xe đạp.',
    visual: 'scene-helmet',
  },
  {
    id: 2,
    english: 'Stop when the traffic light is red.',
    vietnamese: 'Dừng lại khi đèn giao thông màu đỏ.',
    visual: 'scene-red-light',
  },
  {
    id: 3,
    english: 'Look both ways before crossing the road.',
    vietnamese: 'Quan sát cả hai bên trước khi sang đường.',
    visual: 'scene-cross-road',
  },
  {
    id: 4,
    english: 'Walk on the pavement.',
    vietnamese: 'Đi bộ trên vỉa hè.',
    visual: 'tip-pavement',
  },
  {
    id: 5,
    english: 'Obey traffic signs.',
    vietnamese: 'Tuân thủ các biển báo giao thông.',
    visual: 'tip-obey-signs',
  },
  {
    id: 6,
    english: "Don't use your phone while crossing the road.",
    vietnamese: 'Không sử dụng điện thoại khi sang đường.',
    visual: 'tip-no-phone',
  },
];

export const REAL_LIFE_SITUATIONS: RealLifeSituation[] = [
  {
    id: 1,
    title: 'SITUATION 1',
    question: 'You are riding your bicycle and see a red traffic light. What should you do?',
    options: [
      { id: 'A', text: 'Stop.' },
      { id: 'B', text: 'Go faster.' },
      { id: 'C', text: 'Turn right.' },
    ],
    correctAnswer: 'A',
    visual: 'scene-red-light',
    explanation: 'Khi thấy đèn giao thông màu đỏ, người đi xe đạp bắt buộc phải dừng lại trước vạch dừng.',
    safetyAdvice: 'Luôn dừng hẳn xe khi đèn đỏ và chỉ đi tiếp khi đèn chuyển sang màu xanh.',
  },
  {
    id: 2,
    title: 'SITUATION 2',
    question: 'You see a school ahead sign. What should drivers do?',
    options: [
      { id: 'A', text: 'Drive faster.' },
      { id: 'B', text: 'Slow down and be careful.' },
      { id: 'C', text: 'Ignore the sign.' },
    ],
    correctAnswer: 'B',
    visual: 'challenge-school',
    explanation: 'Biển báo trường học phía trước nhắc người lái xe phải giảm tốc độ và chú ý học sinh.',
    safetyAdvice: 'Khi qua khu vực cổng trường, hãy giảm tốc độ và sẵn sàng nhường đường cho người đi bộ.',
  },
  {
    id: 3,
    title: 'SITUATION 3',
    question: 'You want to cross the road. What should you do first?',
    options: [
      { id: 'A', text: 'Run across the road.' },
      { id: 'B', text: 'Look both ways and find a safe crossing.' },
      { id: 'C', text: 'Look at your phone.' },
    ],
    correctAnswer: 'B',
    visual: 'scene-cross-road',
    explanation: 'Trước khi sang đường, bạn cần tìm nơi an toàn (như vạch kẻ cho người đi bộ) và quan sát hai bên.',
    safetyAdvice: 'Tuyệt đối không chạy băng qua đường hay vừa đi vừa nhìn điện thoại.',
  },
];
