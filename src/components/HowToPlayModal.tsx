import React, { useEffect } from 'react';
import { HelpCircle, X } from 'lucide-react';

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STEPS = [
  {
    num: 1,
    en: 'Choose your race car and mode (Solo or Team Race).',
    vi: 'Chọn xe đua và chế độ Đua cá nhân hoặc Đua theo đội (2–4 đội).',
  },
  {
    num: 2,
    en: 'Observe the traffic sign or driving situation ahead.',
    vi: 'Quan sát biển báo hoặc tình huống giao thông trước mặt.',
  },
  {
    num: 3,
    en: 'Pick the right English answer (+10 pts) to pass obstacles.',
    vi: 'Chọn đáp án đúng (+10 điểm) để xe vượt chướng ngại vật và nhận vật phẩm.',
  },
  {
    num: 4,
    en: 'Answer 2–3 in a row for SPEED UP & TURBO BOOST!',
    vi: 'Đúng 2 câu liên tiếp để Tăng tốc (SPEED UP), 3 câu để TURBO BOOST!',
  },
  {
    num: 5,
    en: 'Finish all 3 stages (10 questions) to win your trophy.',
    vi: 'Hoàn thành cả 3 chặng (10 câu) để về đích và nhận danh hiệu tay đua.',
  },
];

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_12px_0_0_#D8E6F8] p-6 sm:p-8 animate-question-enter max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E6F3FF] flex items-center justify-center text-[#2196F3] shrink-0">
              <HelpCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="how-to-play-title"
                className="font-display text-2xl font-extrabold text-[#16243E]"
              >
                HOW TO PLAY
              </h2>
              <p className="text-sm font-semibold text-[#64748B]">Hướng dẫn chơi nhanh</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close instructions"
            className="w-11 h-11 rounded-xl bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#475569] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <ol className="space-y-3 mb-7">
          {STEPS.map((step) => (
            <li
              key={step.num}
              className="flex items-start gap-3.5 bg-[#F2F8FF] border border-[#DCE8F8] rounded-2xl p-3.5 sm:p-4"
            >
              <span className="w-8 h-8 rounded-xl bg-[#2196F3] text-white font-display font-extrabold text-base flex items-center justify-center shrink-0 tabular-nums">
                {step.num}
              </span>
              <div>
                <p className="text-base font-bold text-[#16243E] leading-snug">{step.en}</p>
                <p className="text-sm font-medium text-[#475569] mt-0.5">{step.vi}</p>
              </div>
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[52px] px-8 py-3.5 bg-[#37B76A] hover:bg-[#2E9E5A] active:translate-y-0.5 text-white font-display text-xl font-extrabold rounded-2xl shadow-[0_4px_0_0_#1F7A43] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928]"
        >
          GOT IT
        </button>
      </div>
    </div>
  );
};
