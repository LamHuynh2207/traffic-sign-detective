import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  FileText,
  Home,
  Play,
  Printer,
  Volume2,
} from 'lucide-react';
import {
  SUMMARY_GRAMMAR_EXAMPLES,
  SUMMARY_GRAMMAR_RULE,
  SUMMARY_KEY_SENTENCES,
  SUMMARY_KEY_TAKEAWAYS,
  SUMMARY_MINDMAP_BRANCHES,
  SUMMARY_VOCAB_ITEMS,
  isSpeechSupported,
  loadKnownVocabIds,
  saveKnownVocabIds,
  speakEnglishText,
  toggleKnownVocabId,
} from '../data/lessonSummaryData';

interface LessonSummaryProps {
  onBackHome: () => void;
  onOpenKnowledge: () => void;
  onQuizMe: () => void;
}

const MindMapSvg: React.FC = () => (
  <svg
    viewBox="0 0 680 280"
    className="w-full max-w-2xl mx-auto h-auto print-mindmap-svg"
    role="img"
    aria-label="Sơ đồ tư duy Unit 7 Traffic với trung tâm TRAFFIC và 4 nhánh: Road signs, Traffic rules, Should / Shouldn’t, Distance"
  >
    {/* Connector Curves */}
    <path
      d="M340 140 C260 140, 235 66, 155 66"
      fill="none"
      stroke="#FF8A34"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M340 140 C420 140, 445 66, 525 66"
      fill="none"
      stroke="#37B76A"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M340 140 C260 140, 235 214, 155 214"
      fill="none"
      stroke="#6366F1"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M340 140 C420 140, 445 214, 525 214"
      fill="none"
      stroke="#EAB308"
      strokeWidth="6"
      strokeLinecap="round"
    />

    {/* Branch 1: Road signs */}
    <rect x="28" y="34" width="212" height="64" rx="18" fill="#FFF7ED" stroke="#FF8A34" strokeWidth="4" />
    <text
      x="134"
      y="73"
      textAnchor="middle"
      fill="#9A3412"
      fontSize="21"
      fontWeight="800"
      fontFamily="Outfit, sans-serif"
    >
      {SUMMARY_MINDMAP_BRANCHES[0]}
    </text>

    {/* Branch 2: Traffic rules */}
    <rect x="440" y="34" width="212" height="64" rx="18" fill="#ECFDF3" stroke="#37B76A" strokeWidth="4" />
    <text
      x="546"
      y="73"
      textAnchor="middle"
      fill="#14532D"
      fontSize="21"
      fontWeight="800"
      fontFamily="Outfit, sans-serif"
    >
      {SUMMARY_MINDMAP_BRANCHES[1]}
    </text>

    {/* Branch 3: Should / Shouldn’t */}
    <rect x="20" y="182" width="228" height="64" rx="18" fill="#EEF2FF" stroke="#6366F1" strokeWidth="4" />
    <text
      x="134"
      y="221"
      textAnchor="middle"
      fill="#312E81"
      fontSize="20"
      fontWeight="800"
      fontFamily="Outfit, sans-serif"
    >
      {SUMMARY_MINDMAP_BRANCHES[2]}
    </text>

    {/* Branch 4: Distance */}
    <rect x="440" y="182" width="212" height="64" rx="18" fill="#FFFBEB" stroke="#FFC928" strokeWidth="4" />
    <text
      x="546"
      y="221"
      textAnchor="middle"
      fill="#92400E"
      fontSize="21"
      fontWeight="800"
      fontFamily="Outfit, sans-serif"
    >
      {SUMMARY_MINDMAP_BRANCHES[3]}
    </text>

    {/* Center Node: TRAFFIC */}
    <rect x="252" y="102" width="176" height="76" rx="24" fill="#2196F3" stroke="#1565C0" strokeWidth="5" />
    <text
      x="340"
      y="149"
      textAnchor="middle"
      fill="#FFFFFF"
      fontSize="28"
      fontWeight="800"
      fontFamily="Outfit, sans-serif"
    >
      TRAFFIC
    </text>
  </svg>
);

export const LessonSummary: React.FC<LessonSummaryProps> = ({
  onBackHome,
  onOpenKnowledge,
  onQuizMe,
}) => {
  const [knownIds, setKnownIds] = useState<string[]>(() => loadKnownVocabIds());
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  useEffect(() => {
    setSpeechAvailable(isSpeechSupported());
  }, []);

  const handleToggleKnown = (id: string) => {
    setKnownIds((prev) => {
      const updated = toggleKnownVocabId(prev, id);
      saveKnownVocabIds(updated);
      return updated;
    });
  };

  const handleListen = (text: string) => {
    const ok = speakEnglishText(text);
    if (ok) {
      setSpeakingText(text);
      window.setTimeout(() => {
        setSpeakingText((curr) => (curr === text ? null : curr));
      }, 1600);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const knownCount = knownIds.length;
  const totalVocab = SUMMARY_VOCAB_ITEMS.length;
  const knownPercent = (knownCount / totalVocab) * 100;

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 sm:py-8 print-summary-root">
      <div className="w-full max-w-5xl mx-auto space-y-6 print-summary-page">
        {/* Header Bar */}
        <header className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_6px_0_0_#D8E6F8] p-4 sm:p-6 print-header">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F3FF] border border-[#BFDBFE] flex items-center justify-center text-[#2196F3] shrink-0 no-print">
                <FileText className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E] tracking-tight">
                  LESSON SUMMARY
                </h1>
                <p className="text-sm sm:text-base font-bold text-[#2196F3]">
                  Tóm tắt Unit 7: Traffic
                </p>
              </div>
            </div>

            {/* Action Buttons (Hidden in Print) */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 no-print">
              <button
                type="button"
                onClick={onBackHome}
                className="min-h-[44px] px-4 py-2.5 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display font-extrabold text-sm sm:text-base rounded-xl border border-[#DCE8F8] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Home className="w-4 h-4 text-[#2196F3] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">HOME</span>
              </button>

              <button
                type="button"
                onClick={onOpenKnowledge}
                className="min-h-[44px] px-4 py-2.5 bg-[#FFF7ED] hover:bg-[#FFEDD5] text-[#9A3412] font-display font-extrabold text-sm sm:text-base rounded-xl border border-[#FED7AA] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#FF8A34] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">KNOWLEDGE CORNER</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="min-h-[44px] px-4 py-2.5 bg-[#FFC928] hover:bg-[#F5BC15] text-[#16243E] font-display font-extrabold text-sm sm:text-base rounded-xl shadow-[0_3px_0_0_#D97706] inline-flex items-center gap-2 cursor-pointer transition-all"
              >
                <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">PRINT SUMMARY</span>
              </button>

              <button
                type="button"
                onClick={onQuizMe}
                className="min-h-[44px] px-5 py-2.5 bg-[#37B76A] hover:bg-[#2E9E5A] text-white font-display font-extrabold text-sm sm:text-base rounded-xl shadow-[0_3px_0_0_#1F7A43] inline-flex items-center gap-2 cursor-pointer transition-all"
              >
                <Play className="w-4 h-4 fill-white shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">QUIZ ME</span>
              </button>
            </div>
          </div>
        </header>

        {/* 1. SƠ ĐỒ TƯ DUY SVG */}
        <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7 print-section">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E] mb-4">
            1. Sơ đồ tư duy Unit 7: TRAFFIC
          </h2>
          <div className="bg-[#F2F8FF] border border-[#DCE8F8] rounded-2xl p-3 sm:p-5">
            <MindMapSvg />
          </div>
        </section>

        {/* 2. TỪ VỰNG + LISTEN + I KNOW THIS */}
        <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7 print-section">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E]">
              2. Từ vựng trọng tâm
            </h2>

            {/* Progress bar: Đã thuộc X/10 từ */}
            <div className="w-full sm:w-72 no-print">
              <div className="flex items-center justify-between text-sm font-extrabold text-[#16243E] mb-1.5 tabular-nums">
                <span>Tiến độ ghi nhớ</span>
                <span className="text-[#37B76A]">
                  Đã thuộc {knownCount}/{totalVocab} từ
                </span>
              </div>
              <div
                className="w-full h-3 bg-[#E6F0FA] rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={knownCount}
                aria-valuemin={0}
                aria-valuemax={totalVocab}
                aria-label={`Đã thuộc ${knownCount}/${totalVocab} từ`}
              >
                <div
                  className="h-full bg-[#37B76A] rounded-full transition-all duration-200"
                  style={{ width: `${knownPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 print-vocab-grid">
            {SUMMARY_VOCAB_ITEMS.map((item, idx) => {
              const isKnown = knownIds.includes(item.id);
              const isSpeaking = speakingText === item.word;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border-2 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors print-vocab-card ${
                    isKnown
                      ? 'bg-[#ECFDF3] border-[#37B76A]'
                      : 'bg-[#F8FAFC] border-[#DCE8F8]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-display text-lg sm:text-xl font-extrabold text-[#16243E]">
                      <span className="text-[#2196F3] mr-2 tabular-nums">{idx + 1}.</span>
                      {item.word}
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-[#475569]">
                      {item.vietnamese}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 no-print">
                    {speechAvailable && (
                      <button
                        type="button"
                        onClick={() => handleListen(item.word)}
                        aria-label={`Listen to ${item.word}`}
                        className={`min-h-[40px] px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isSpeaking
                            ? 'bg-[#1565C0] text-white'
                            : 'bg-[#2196F3] hover:bg-[#1976D2] text-white'
                        }`}
                      >
                        <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>LISTEN</span>
                      </button>
                    )}

                    <label className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border-2 border-[#CBD5E1] hover:border-[#37B76A] inline-flex items-center gap-2 cursor-pointer select-none text-xs sm:text-sm font-bold text-[#16243E]">
                      <input
                        type="checkbox"
                        checked={isKnown}
                        onChange={() => handleToggleKnown(item.id)}
                        className="w-4 h-4 accent-[#37B76A] cursor-pointer"
                      />
                      <span className="whitespace-nowrap">I know this</span>
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. MẪU CÂU CẦN NHỚ & 4. NGỮ PHÁP */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 print-two-col">
          {/* 3. Mẫu câu cần nhớ */}
          <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7 print-section">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E] mb-4">
              3. Mẫu câu cần nhớ
            </h2>
            <div className="space-y-3">
              {SUMMARY_KEY_SENTENCES.map((sentence, idx) => (
                <div
                  key={idx}
                  className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <p className="text-base sm:text-lg font-bold text-[#16243E] leading-snug">
                    {sentence}
                  </p>
                  {speechAvailable && (
                    <button
                      type="button"
                      onClick={() => handleListen(sentence)}
                      aria-label={`Listen to sentence ${idx + 1}`}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 cursor-pointer no-print ${
                        speakingText === sentence
                          ? 'bg-[#1565C0] text-white'
                          : 'bg-[#2196F3] hover:bg-[#1976D2] text-white'
                      }`}
                    >
                      <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>LISTEN</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Ngữ pháp */}
          <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7 print-section">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E] mb-4">
              4. Ngữ pháp: Should / Shouldn&apos;t
            </h2>

            <div className="bg-[#ECFDF3] border-2 border-[#37B76A] rounded-2xl p-4 mb-3.5">
              <div className="font-display text-lg sm:text-xl font-extrabold text-[#14532D]">
                {SUMMARY_GRAMMAR_RULE}
              </div>
            </div>

            <div className="space-y-2.5">
              {SUMMARY_GRAMMAR_EXAMPLES.map((example, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] border-2 border-[#DCE8F8] rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3"
                >
                  <p className="text-base sm:text-lg font-bold text-[#16243E] leading-snug">
                    • {example}
                  </p>
                  {speechAvailable && (
                    <button
                      type="button"
                      onClick={() => handleListen(example)}
                      aria-label={`Listen to example ${idx + 1}`}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 cursor-pointer no-print ${
                        speakingText === example
                          ? 'bg-[#1565C0] text-white'
                          : 'bg-[#2196F3] hover:bg-[#1976D2] text-white'
                      }`}
                    >
                      <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>LISTEN</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 5. 3 ĐIỀU CẦN NHỚ */}
        <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-7 print-section">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E] mb-4">
            5. 3 điều cần nhớ
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {SUMMARY_KEY_TAKEAWAYS.map((tip, idx) => (
              <li
                key={idx}
                className="bg-[#FFFBEB] border-2 border-[#FFC928] rounded-2xl p-4 flex items-start gap-3"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FFC928] text-[#16243E] font-display font-extrabold text-base flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base font-bold text-[#16243E] leading-snug">
                  {tip}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Bottom CTA Bar (Hidden in Print) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1 pb-4 no-print">
          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[52px] px-7 py-3 bg-[#FFC928] hover:bg-[#F5BC15] text-[#16243E] font-display text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#D97706] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <Printer className="w-5 h-5" aria-hidden="true" />
            <span>PRINT SUMMARY</span>
          </button>

          <button
            type="button"
            onClick={onQuizMe}
            className="min-h-[52px] px-8 py-3 bg-[#37B76A] hover:bg-[#2E9E5A] text-white font-display text-lg font-extrabold rounded-2xl shadow-[0_4px_0_0_#1F7A43] inline-flex items-center gap-2.5 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white" aria-hidden="true" />
            <span>QUIZ ME</span>
          </button>
        </div>
      </div>
    </div>
  );
};
