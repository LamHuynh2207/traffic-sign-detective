export interface SummaryVocabItem {
  id: string;
  word: string;
  vietnamese: string;
}

export const SUMMARY_MINDMAP_BRANCHES = [
  'Road signs',
  'Traffic rules',
  'Should / Shouldn’t',
  'Distance',
] as const;

export const SUMMARY_VOCAB_ITEMS: SummaryVocabItem[] = [
  { id: 'road-sign', word: 'road sign', vietnamese: 'biển báo giao thông' },
  { id: 'traffic-light', word: 'traffic light', vietnamese: 'đèn giao thông' },
  { id: 'cycle-lane', word: 'cycle lane', vietnamese: 'làn đường dành cho xe đạp' },
  { id: 'pavement', word: 'pavement', vietnamese: 'vỉa hè' },
  { id: 'zebra-crossing', word: 'zebra crossing', vietnamese: 'vạch kẻ sang đường cho người đi bộ' },
  { id: 'traffic-jam', word: 'traffic jam', vietnamese: 'tắc đường / kẹt xe' },
  { id: 'vehicle', word: 'vehicle', vietnamese: 'phương tiện giao thông' },
  { id: 'traffic-rule', word: 'traffic rule', vietnamese: 'luật giao thông' },
  { id: 'cycle', word: 'cycle', vietnamese: 'đạp xe' },
  { id: 'park', word: 'park', vietnamese: 'đỗ xe' },
];

export const SUMMARY_KEY_SENTENCES: string[] = [
  'A ‘no cycling’ sign means we are not allowed to cycle.',
  'It’s about 2 km from my house to school.',
];

export const SUMMARY_GRAMMAR_RULE = 'S + should / shouldn’t + V (nguyên mẫu).';

export const SUMMARY_GRAMMAR_EXAMPLES: string[] = [
  'You should wear a helmet.',
  'You shouldn’t use your phone while crossing the road.',
];

export const SUMMARY_KEY_TAKEAWAYS: string[] = [
  'Biển báo “no cycling” nghĩa là không được phép đi xe đạp.',
  'Sau should / shouldn’t luôn dùng động từ (V) ở dạng nguyên mẫu.',
  'Dùng “It’s about 2 km from my house to school.” để nói về khoảng cách.',
];

export const KNOWN_VOCAB_STORAGE_KEY = 'tsd_unit7_known_vocab_v1';

export function loadKnownVocabIds(storage?: Pick<Storage, 'getItem'>): string[] {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return [];
    const raw = target.getItem(KNOWN_VOCAB_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(SUMMARY_VOCAB_ITEMS.map((item) => item.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function saveKnownVocabIds(
  ids: string[],
  storage?: Pick<Storage, 'setItem'>,
): void {
  try {
    const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!target) return;
    target.setItem(KNOWN_VOCAB_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function toggleKnownVocabId(currentIds: string[], id: string): string[] {
  if (currentIds.includes(id)) {
    return currentIds.filter((item) => item !== id);
  }
  return [...currentIds, id];
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function speakEnglishText(text: string): boolean {
  if (!isSpeechSupported()) return false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
