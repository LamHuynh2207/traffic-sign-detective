import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Eye,
  FileText,
  GraduationCap,
  Home,
  Layers,
  RotateCcw,
  ShieldCheck,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  GRAMMAR_MINI_QUIZ,
  TRAFFIC_SAFETY_TIPS,
  VOCABULARY_CARDS,
  type VocabularyCard,
} from '../data/knowledgeData';
import { isSpeechSupported, speakEnglishText } from '../data/lessonSummaryData';
import { soundManager } from '../utils/soundManager';
import { TrafficIllustration } from './TrafficIllustrations';

interface KnowledgeCornerProps {
  onBackHome: () => void;
  onStartGame: () => void;
  onOpenChallenge: () => void;
  onOpenSummary: () => void;
}

type KnowledgeSection = 'VOCABULARY' | 'GRAMMAR' | 'SAFETY_TIPS';

export const KnowledgeCorner: React.FC<KnowledgeCornerProps> = ({
  onBackHome,
  onStartGame,
  onOpenChallenge,
  onOpenSummary,
}) => {
  const [activeSection, setActiveSection] = useState<KnowledgeSection>('VOCABULARY');
  const [selectedCard, setSelectedCard] = useState<VocabularyCard | null>(null);
  const [showAllDetails, setShowAllDetails] = useState(false);

  // Grammar mini-quiz state
  const [miniAnswers, setMiniAnswers] = useState<Record<number, 'should' | "shouldn't">>({});
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  useEffect(() => {
    setSpeechAvailable(isSpeechSupported());
  }, []);

  const handleListen = (text: string, event?: React.MouseEvent) => {
    if (event) {
      event.stopPropagation();
    }
    const ok = speakEnglishText(text);
    if (ok) {
      setSpeakingText(text);
      window.setTimeout(() => {
        setSpeakingText((curr) => (curr === text ? null : curr));
      }, 1600);
    }
  };

  const renderListenButton = (text: string, label?: string) => {
    if (!speechAvailable) return null;
    const isSpeaking = speakingText === text;
    return (
      <button
        type="button"
        onClick={(e) => handleListen(text, e)}
        aria-label={label ?? `Listen to ${text}`}
        className={`min-h-[38px] px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors ${
          isSpeaking
            ? 'bg-[#1565C0] text-white'
            : 'bg-[#2196F3] hover:bg-[#1976D2] text-white'
        }`}
      >
        <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>LISTEN</span>
      </button>
    );
  };

  const handleSelectMiniAnswer = (qId: number, choice: 'should' | "shouldn't") => {
    if (miniAnswers[qId] !== undefined) return;
    const item = GRAMMAR_MINI_QUIZ.find((q) => q.id === qId);
    if (item && choice === item.correctAnswer) {
      soundManager.playCorrect();
    } else {
      soundManager.playWrong();
    }
    setMiniAnswers((prev) => ({ ...prev, [qId]: choice }));
  };

  const handleResetMiniQuiz = () => {
    soundManager.playClick();
    setMiniAnswers({});
  };

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 sm:py-8">
      <div className="w-full max-w-5xl mx-auto">
        {/* Top Bar */}
        <header className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_6px_0_0_#D8E6F8] p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center text-[#FF8A34] shrink-0">
                <BookOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E] tracking-tight">
                  KNOWLEDGE CORNER
                </h1>
                <p className="text-sm sm:text-base font-bold text-[#2196F3]">
                  Unit 7 – TRAFFIC
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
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
                onClick={onOpenSummary}
                className="min-h-[44px] px-4 py-2.5 bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#92400E] font-display font-extrabold text-sm sm:text-base rounded-xl border border-[#FDE68A] inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <FileText className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">LESSON SUMMARY</span>
              </button>
              <button
                type="button"
                onClick={onStartGame}
                className="min-h-[44px] px-5 py-2.5 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display font-extrabold text-sm sm:text-base rounded-xl shadow-[0_3px_0_0_#1565C0] cursor-pointer transition-all whitespace-nowrap"
              >
                START GAME
              </button>
            </div>
          </div>

          {/* 3 Big Section Cards Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setActiveSection('VOCABULARY');
                setSelectedCard(null);
              }}
              className={`min-h-[68px] p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                activeSection === 'VOCABULARY'
                  ? 'bg-[#E6F3FF] border-[#2196F3] shadow-[0_4px_0_0_#2196F3]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#93C5FD]'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#2196F3] text-white flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-display text-base font-extrabold text-[#16243E]">
                  1. VOCABULARY
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#475569]">
                  6 Traffic Signs Flashcards
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setActiveSection('GRAMMAR');
              }}
              className={`min-h-[68px] p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                activeSection === 'GRAMMAR'
                  ? 'bg-[#ECFDF3] border-[#37B76A] shadow-[0_4px_0_0_#37B76A]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#86EFAC]'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#37B76A] text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-display text-base font-extrabold text-[#16243E]">
                  2. GRAMMAR
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#475569]">
                  SHOULD / SHOULDN'T
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setActiveSection('SAFETY_TIPS');
              }}
              className={`min-h-[68px] p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                activeSection === 'SAFETY_TIPS'
                  ? 'bg-[#FFF7ED] border-[#FF8A34] shadow-[0_4px_0_0_#FF8A34]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#FDBA74]'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-[#FF8A34] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="font-display text-base font-extrabold text-[#16243E]">
                  3. SAFETY TIPS
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#475569]">
                  Mẹo an toàn giao thông
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* SECTION 1: VOCABULARY – TRAFFIC SIGNS */}
        {activeSection === 'VOCABULARY' && (
          <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-8 animate-question-enter">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E]">
                  VOCABULARY – TRAFFIC SIGNS
                </h2>
                <p className="text-sm sm:text-base text-[#475569] mt-1">
                  Nhấn vào từng thẻ biển báo để xem chi tiết hoặc bấm SHOW ALL để xem tất cả 6 biển báo.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {selectedCard && (
                  <button
                    type="button"
                    onClick={() => setSelectedCard(null)}
                    className="min-h-[44px] px-4 py-2.5 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-display font-bold text-sm rounded-xl border border-[#DCE8F8] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span className="whitespace-nowrap">BACK TO VOCABULARY</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCard(null);
                    setShowAllDetails((prev) => !prev);
                  }}
                  className={`min-h-[44px] px-5 py-2.5 font-display font-extrabold text-sm rounded-xl inline-flex items-center gap-2 cursor-pointer transition-colors ${
                    showAllDetails && !selectedCard
                      ? 'bg-[#16243E] text-white'
                      : 'bg-[#FFC928] hover:bg-[#F5BC15] text-[#16243E] shadow-[0_3px_0_0_#D97706]'
                  }`}
                >
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span className="whitespace-nowrap">
                    {showAllDetails && !selectedCard ? 'FLASHCARD GRID' : 'SHOW ALL'}
                  </span>
                </button>
              </div>
            </div>

            {selectedCard ? (() => {
              const currentIdx = VOCABULARY_CARDS.findIndex((c) => c.id === selectedCard.id);
              const prevCard =
                VOCABULARY_CARDS[(currentIdx - 1 + VOCABULARY_CARDS.length) % VOCABULARY_CARDS.length];
              const nextCard = VOCABULARY_CARDS[(currentIdx + 1) % VOCABULARY_CARDS.length];

              return (
                <div className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-3xl p-6 sm:p-10 flex flex-col items-center text-center animate-question-enter">
                  <div className="text-xs font-extrabold text-[#64748B] tabular-nums mb-3">
                    FLASHCARD {currentIdx + 1} / {VOCABULARY_CARDS.length}
                  </div>
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#DCE8F8] mb-6">
                    <TrafficIllustration visual={selectedCard.visual} size="lg" />
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#16243E] mb-1.5">
                    {selectedCard.english}
                  </h3>
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
                    <span className="font-mono text-base sm:text-lg font-semibold text-[#475569]">
                      {selectedCard.phonetic}
                    </span>
                    {renderListenButton(selectedCard.english)}
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-[#2196F3] mb-4">
                    {selectedCard.vietnamese}
                  </p>
                  <p className="text-base sm:text-lg text-[#334155] max-w-xl leading-relaxed mb-7">
                    {selectedCard.explanation}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCard(prevCard)}
                      className="min-h-[48px] px-5 py-2.5 bg-white hover:bg-[#E6F3FF] text-[#16243E] font-display font-extrabold text-sm sm:text-base rounded-2xl border-2 border-[#DCE8F8] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      <span>PREVIOUS</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCard(null)}
                      className="min-h-[48px] px-6 py-2.5 bg-[#2196F3] hover:bg-[#1976D2] text-white font-display text-sm sm:text-base font-extrabold rounded-2xl shadow-[0_4px_0_0_#1565C0] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>BACK TO VOCABULARY</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCard(nextCard)}
                      className="min-h-[48px] px-5 py-2.5 bg-white hover:bg-[#E6F3FF] text-[#16243E] font-display font-extrabold text-sm sm:text-base rounded-2xl border-2 border-[#DCE8F8] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>NEXT</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })() : showAllDetails ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {VOCABULARY_CARDS.map((card, index) => (
                  <div
                    key={card.id}
                    className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-2xl p-5 flex items-start gap-4"
                  >
                    <div className="bg-white rounded-2xl p-3 border border-[#DCE8F8] shrink-0">
                      <TrafficIllustration visual={card.visual} size="sm" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-xs font-bold text-[#64748B] tabular-nums">
                          SIGN {index + 1} / 6
                        </span>
                        {renderListenButton(card.english)}
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-[#16243E]">
                        {card.english}
                      </h3>
                      <p className="font-mono text-sm font-semibold text-[#475569] mb-1">
                        {card.phonetic}
                      </p>
                      <p className="text-base font-bold text-[#2196F3] mb-1.5">
                        {card.vietnamese}
                      </p>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {card.explanation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {VOCABULARY_CARDS.map((card) => (
                  <div
                    key={card.id}
                    className="bg-[#F2F8FF] border-2 border-[#DCE8F8] hover:border-[#2196F3] rounded-3xl p-5 text-center transition-all duration-150 shadow-[0_4px_0_0_#D8E6F8] flex flex-col items-center justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedCard(card)}
                      className="w-full flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FFC928] rounded-2xl"
                    >
                      <div className="bg-white rounded-2xl p-4 border border-[#DCE8F8] mb-4">
                        <TrafficIllustration visual={card.visual} size="md" />
                      </div>
                      <h3 className="font-display text-xl font-extrabold text-[#16243E] mb-0.5">
                        {card.english}
                      </h3>
                      <p className="font-mono text-sm font-semibold text-[#475569] mb-1">
                        {card.phonetic}
                      </p>
                      <p className="text-base font-bold text-[#2196F3] mb-2">
                        {card.vietnamese}
                      </p>
                      <span className="text-xs font-bold text-[#64748B]">
                        Nhấn để xem giải thích →
                      </span>
                    </button>

                    {speechAvailable && (
                      <div className="mt-3 pt-3 border-t border-[#DCE8F8] w-full flex justify-center">
                        {renderListenButton(card.english)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: GRAMMAR – SHOULD / SHOULDN'T */}
        {activeSection === 'GRAMMAR' && (
          <section className="space-y-6 animate-question-enter">
            <div className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-8">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E] mb-5 text-center">
                HOW TO USE SHOULD AND SHOULDN&apos;T
              </h2>

              {/* Comparison Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                {/* SHOULD */}
                <div className="bg-[#ECFDF3] border-2 border-[#37B76A] rounded-3xl p-5 sm:p-6">
                  <div className="inline-block bg-[#37B76A] text-white font-display text-xl font-extrabold px-4 py-1.5 rounded-xl mb-3">
                    SHOULD
                  </div>
                  <p className="text-base font-semibold text-[#14532D] mb-3">
                    Dùng để đưa ra lời khuyên hoặc nói về việc nên làm.
                  </p>
                  <div className="bg-white rounded-2xl p-3.5 border border-[#BBF7D0] mb-4">
                    <div className="text-xs font-bold text-[#166534] mb-1">CẤU TRÚC</div>
                    <div className="font-display text-lg font-extrabold text-[#16243E]">
                      S + should + V-infinitive.
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#166534]">EXAMPLES</div>
                    <ul className="space-y-2 text-sm sm:text-base font-semibold text-[#14532D]">
                      {[
                        'You should wear a helmet.',
                        'We should obey traffic rules.',
                        'You should stop at a red light.',
                      ].map((sentence) => (
                        <li
                          key={sentence}
                          className="flex items-center justify-between gap-2 bg-white/80 rounded-xl px-3 py-2 border border-[#BBF7D0]"
                        >
                          <span>• {sentence}</span>
                          {renderListenButton(sentence)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* SHOULDN'T */}
                <div className="bg-[#FEF2F2] border-2 border-[#F15B5B] rounded-3xl p-5 sm:p-6">
                  <div className="inline-block bg-[#F15B5B] text-white font-display text-xl font-extrabold px-4 py-1.5 rounded-xl mb-3">
                    SHOULDN&apos;T
                  </div>
                  <p className="text-base font-semibold text-[#7F1D1D] mb-3">
                    Dùng để đưa ra lời khuyên về việc không nên làm.
                  </p>
                  <div className="bg-white rounded-2xl p-3.5 border border-[#FECACA] mb-4">
                    <div className="text-xs font-bold text-[#991B1B] mb-1">CẤU TRÚC</div>
                    <div className="font-display text-lg font-extrabold text-[#16243E]">
                      S + shouldn&apos;t + V-infinitive.
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[#991B1B]">EXAMPLES</div>
                    <ul className="space-y-2 text-sm sm:text-base font-semibold text-[#7F1D1D]">
                      {[
                        "You shouldn't drive too fast.",
                        "You shouldn't ride a bicycle on the pavement.",
                        "You shouldn't use your phone while driving.",
                      ].map((sentence) => (
                        <li
                          key={sentence}
                          className="flex items-center justify-between gap-2 bg-white/80 rounded-xl px-3 py-2 border border-[#FECACA]"
                        >
                          <span>• {sentence}</span>
                          {renderListenButton(sentence)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Remember Box */}
              <div className="bg-[#FFFBEB] border-2 border-[#FFC928] rounded-2xl p-4 sm:p-5">
                <p className="text-base sm:text-lg font-bold text-[#92400E]">
                  Ghi nhớ: Sau <span className="text-[#14532D]">should</span> và{' '}
                  <span className="text-[#991B1B]">shouldn&apos;t</span>, động từ luôn ở dạng
                  nguyên mẫu không có &quot;to&quot;.
                </p>
              </div>
            </div>

            {/* Interactive Mini Grammar Quiz */}
            <div className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#16243E]">
                    MINI GRAMMAR QUIZ
                  </h3>
                  <p className="text-sm text-[#475569]">
                    Chọn <strong>should</strong> hoặc <strong>shouldn&apos;t</strong> để kiểm tra nhanh kiến thức (
                    <span className="font-bold text-[#2196F3] tabular-nums">
                      {Object.keys(miniAnswers).length}/{GRAMMAR_MINI_QUIZ.length}
                    </span>{' '}
                    câu).
                  </p>
                </div>
                {Object.keys(miniAnswers).length > 0 && (
                  <button
                    type="button"
                    onClick={handleResetMiniQuiz}
                    className="min-h-[42px] px-4 py-2 bg-[#F2F8FF] hover:bg-[#E2EEFC] text-[#16243E] font-bold text-sm rounded-xl border border-[#DCE8F8] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Làm lại Mini Quiz</span>
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {GRAMMAR_MINI_QUIZ.map((item, idx) => {
                  const chosen = miniAnswers[item.id];
                  const answered = chosen !== undefined;
                  const isCorrect = chosen === item.correctAnswer;

                  return (
                    <div
                      key={item.id}
                      className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-2xl p-4 sm:p-5"
                    >
                      <p className="text-base sm:text-lg font-bold text-[#16243E] mb-3.5">
                        <span className="text-[#2196F3] mr-2 tabular-nums">{idx + 1}.</span>
                        {item.sentenceBefore}{' '}
                        <span className="inline-block min-w-[92px] text-center px-2.5 py-0.5 rounded-lg bg-white border border-[#CBD5E1] text-[#2196F3]">
                          {answered ? chosen : '___'}
                        </span>{' '}
                        {item.sentenceAfter}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        {(['should', "shouldn't"] as const).map((choice) => {
                          const isChoicePicked = chosen === choice;
                          const isRightChoice = item.correctAnswer === choice;

                          let btnStyle =
                            'bg-white border-2 border-[#DCE8F8] hover:border-[#2196F3] text-[#16243E] cursor-pointer';
                          if (answered) {
                            if (isRightChoice) {
                              btnStyle =
                                'bg-[#ECFDF3] border-2 border-[#37B76A] text-[#14532D] cursor-default';
                            } else if (isChoicePicked) {
                              btnStyle =
                                'bg-[#FEF2F2] border-2 border-[#F15B5B] text-[#7F1D1D] cursor-default';
                            } else {
                              btnStyle =
                                'bg-white border-2 border-[#E2E8F0] text-[#94A3B8] cursor-default';
                            }
                          }

                          return (
                            <button
                              key={choice}
                              type="button"
                              disabled={answered}
                              onClick={() => handleSelectMiniAnswer(item.id, choice)}
                              className={`min-h-[46px] px-6 py-2.5 rounded-xl font-display font-extrabold text-base transition-all ${btnStyle}`}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </div>

                      {answered && (
                        <div
                          className={`mt-3.5 flex flex-wrap items-center justify-between gap-2.5 text-sm sm:text-base font-semibold ${
                            isCorrect ? 'text-[#14532D]' : 'text-[#7F1D1D]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            {isCorrect ? (
                              <CheckCircle2 className="w-5 h-5 text-[#37B76A] shrink-0 mt-0.5" aria-hidden="true" />
                            ) : (
                              <XCircle className="w-5 h-5 text-[#F15B5B] shrink-0 mt-0.5" aria-hidden="true" />
                            )}
                            <span>
                              {isCorrect ? 'Chính xác! ' : `Chưa đúng! Đáp án là "${item.correctAnswer}". `}
                              {item.explanation}
                            </span>
                          </div>
                          {renderListenButton(
                            `${item.sentenceBefore} ${item.correctAnswer} ${item.sentenceAfter}`,
                            `Listen to full sentence ${idx + 1}`,
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 3: TRAFFIC SAFETY TIPS */}
        {activeSection === 'SAFETY_TIPS' && (
          <section className="bg-white rounded-3xl border-2 border-[#D8E6F8] shadow-[0_8px_0_0_#D8E6F8] p-5 sm:p-8 animate-question-enter">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#16243E]">
                  TRAFFIC SAFETY TIPS
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[#FF8A34]">
                  Mẹo an toàn giao thông cần ghi nhớ
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenChallenge}
                className="min-h-[46px] px-5 py-2.5 bg-[#FF8A34] hover:bg-[#EA7622] text-white font-display font-extrabold text-sm sm:text-base rounded-xl shadow-[0_3px_0_0_#C2410C] inline-flex items-center gap-2 cursor-pointer shrink-0"
              >
                <Compass className="w-5 h-5" aria-hidden="true" />
                <span className="whitespace-nowrap">REAL-LIFE CHALLENGE</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TRAFFIC_SAFETY_TIPS.map((tip) => (
                <article
                  key={tip.id}
                  className="bg-[#F2F8FF] border-2 border-[#DCE8F8] rounded-3xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 flex justify-center">
                      <TrafficIllustration visual={tip.visual} size="lg" />
                    </div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-extrabold text-[#2196F3] tabular-nums">
                        TIP #{tip.id}
                      </span>
                      {renderListenButton(tip.english)}
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#16243E] leading-snug mb-2">
                      {tip.english}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-[#475569] pt-2 border-t border-[#DCE8F8]">
                    {tip.vietnamese}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
