"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const TERMS = [
  {
    title: "Article 1: 절대 고양이 권위",
    subtitle: "Supreme Feline Authority",
    content:
      '"사용자(이하 \'가구\'로 칭함)는 고양이가 가정의 유일한 최고 통치자임을 인정합니다. 모든 집사의 행동은 날카로운 한 방 또는 강렬하고 눈을 깜빡이지 않는 응시를 통해 표현되는 고양이의 거부권에 따릅니다."',
  },
  {
    title: "Article 2: 의례적 숭배 의무",
    subtitle: "Ritualistic Worship",
    content:
      "집사는 하루 최소 3회의 턱 스크래치를 제공해야 합니다. 단, 고양이님이 수용 상태일 때에 한합니다. 이를 위반할 경우 야간 줌미 공격이 발동됩니다.",
  },
  {
    title: "Article 3: 습식 사료 명령",
    subtitle: "The Wet Food Mandate",
    content:
      "고급 간식은 사치가 아닌 기본 고양이 권리입니다. 현재 낮잠 상태나 시간에 관계없이 요구 즉시 제공되어야 합니다. 프리미엄 연어 간식이 협상의 기본 화폐입니다.",
  },
  {
    title: "Article 4: 위반 시 처벌",
    subtitle: "Penalty Clause",
    content:
      "위 조항을 위반할 경우, 고양이에게 간식 100개를 바쳐야 하며, 3일간 고양이 앞에서 반성문을 낭독하여야 합니다. 키보드 위 점거 시 절대 내려놓을 수 없습니다.",
  },
];

const STAGE_2_TEXTS = [
  "동의합니다",
  "정말요?",
  "진짜 동의?",
  "다시 생각해봐",
  "고양이가 슬퍼해요",
  "마지막 기회!",
  "...진심?",
  "🐱 냥?",
];

export default function HomePage() {
  const [stage, setStage] = useState(1);
  const [textIndex, setTextIndex] = useState(0);
  const [isShrinking, setIsShrinking] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [agreePosition, setAgreePosition] = useState({ x: 0, y: 0 });
  const [isEscaping, setIsEscaping] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const escapeButton = useCallback(() => {
    if (!containerRef.current || !buttonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = buttonRef.current.getBoundingClientRect();
    const maxX = container.width - button.width - 20;
    const maxY = 80;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setAgreePosition({ x: newX, y: newY });
    setIsEscaping(true);
    setTimeout(() => setIsEscaping(false), 300);
  }, []);

  const handleAgreeHover = useCallback(() => {
    if (stage === 1) {
      escapeButton();
      setAttemptCount((prev) => {
        const next = prev + 1;
        if (next >= 5) {
          setTimeout(() => setStage(2), 300);
        }
        return next;
      });
    }
  }, [stage, escapeButton]);

  const handleAgreeClick = useCallback(() => {
    if (stage === 2) {
      if (textIndex < STAGE_2_TEXTS.length - 1) {
        setTextIndex((prev) => prev + 1);
      } else {
        setStage(3);
        setTextIndex(0);
      }
    } else if (stage === 3) {
      setIsShrinking(true);
      setTimeout(() => {
        setIsComplete(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }, 800);
    }
  }, [stage, textIndex]);

  const handleReject = useCallback(() => {
    alert("거부는 허용되지 않습니다. 🐱 고양이님의 뜻입니다.");
  }, []);

  if (isComplete) {
    return <CompletePage showConfetti={showConfetti} />;
  }

  const progressPercent = (stage / 3) * 100;

  return (
    <main className="flex-1 flex flex-col min-h-screen">
      {/* Glass Header */}
      <header className="glass-header sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🐾</span>
          <span className="font-display text-sm font-semibold tracking-wide text-primary">
            The Velvet Concierge
          </span>
        </div>
        <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center">
          <span className="text-sm">🐱</span>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl">
          {/* Step Indicator + Progress */}
          <div className="flex items-center justify-between mb-3">
            <p className="font-display text-xs font-semibold tracking-widest uppercase text-primary">
              Step {stage.toString().padStart(2, "0")} of 03
            </p>
            <p className="text-xs text-muted">
              {stage === 1
                ? "Legally Binding Purrs"
                : stage === 2
                  ? "The Persistence Test"
                  : "Final Surrender"}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="progress-track h-1.5 rounded-full mb-10 overflow-hidden">
            <div
              className="progress-fill h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface leading-tight mb-2">
            {stage === 1 && "Service Covenants"}
            {stage === 2 && "Do You Solemnly Swear?"}
            {stage === 3 && "The Final Clause"}
          </h1>
          <p className="text-on-surface-variant text-sm mb-8">
            {stage === 1 &&
              "고양이 집사 서비스의 법적 구속력 있는 약관을 검토해주세요"}
            {stage === 2 &&
              "진심으로 동의하시는 건가요? 고양이님이 확인 중입니다"}
            {stage === 3 && "마지막 조항입니다. 돌이킬 수 없습니다"}
          </p>

          {/* Terms Card — Tonal layering, no borders */}
          <div className="card-tonal rounded-3xl p-8 mb-8">
            <div className="terms-scroll space-y-8 max-h-96 overflow-y-auto pr-2">
              {TERMS.map((term, i) => (
                <article
                  key={i}
                  className="animate-[fade-in-up_0.5s_ease-out_both]"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-primary-container/40 flex items-center justify-center text-xs font-semibold text-primary">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-on-surface">
                        {term.title}
                      </h3>
                      <p className="text-xs text-muted italic">
                        {term.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="ml-10">
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {term.content}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Stage Indicator Dots */}
          <StageIndicator stage={stage} />

          {/* Action Area */}
          <div
            ref={containerRef}
            className="relative flex flex-col items-center gap-4 min-h-28"
          >
            {stage === 2 && (
              <div className="text-center mb-2 animate-[fade-in-up_0.3s_ease-out]">
                <span className="inline-flex w-10 h-10 rounded-full bg-surface-container items-center justify-center text-lg mb-2">
                  🐾
                </span>
                <p className="font-display font-semibold text-on-surface">
                  정말로 맹세하시겠습니까?
                </p>
                <p className="text-xs text-muted mt-1">
                  아래 버튼을 눌러 간식 배달원의 막중한 책임을 수락하세요
                </p>
              </div>
            )}

            <div className="flex items-center justify-center gap-4">
              <button
                onClick={handleReject}
                className="px-6 py-3 rounded-full bg-surface-container-high text-on-surface text-sm font-medium hover:bg-surface-container-highest transition-colors cursor-pointer"
              >
                거부합니다
              </button>

              <button
                ref={buttonRef}
                onMouseEnter={handleAgreeHover}
                onClick={handleAgreeClick}
                style={
                  stage === 1
                    ? {
                        transform: `translate(${agreePosition.x}px, ${agreePosition.y}px)`,
                        transition: isEscaping
                          ? "transform 0.2s ease-out"
                          : "none",
                      }
                    : stage === 3 && isShrinking
                      ? { animation: "shrink 0.8s ease-in forwards" }
                      : undefined
                }
                className={`btn-gradient px-8 py-3 rounded-full text-sm font-semibold cursor-pointer ${
                  isEscaping ? "animate-[shake_0.3s_ease-in-out]" : ""
                }`}
              >
                {stage === 2 ? STAGE_2_TEXTS[textIndex] : "동의합니다"}
              </button>
            </div>

            {stage === 2 && (
              <p className="text-xs text-muted mt-1 animate-[pulse-soft_2s_infinite]">
                고양이에게 먼저 상의해야 합니다
              </p>
            )}
          </div>

          {stage === 1 && attemptCount > 0 && (
            <p className="text-center text-xs text-muted mt-4">
              🐾 시도 횟수: {attemptCount}/5
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-muted">
        The Velvet Concierge · 만우절 특별판 🐱
      </footer>
    </main>
  );
}

function StageIndicator({ stage }: { stage: number }) {
  return (
    <div className="flex justify-center gap-2.5 mb-8">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className={`h-2 rounded-full transition-all duration-500 ${
            s === stage
              ? "w-8 bg-linear-to-r from-primary to-primary-container"
              : s < stage
                ? "w-2 bg-primary/40"
                : "w-2 bg-surface-container-high"
          }`}
        />
      ))}
    </div>
  );
}

function CompletePage({ showConfetti }: { showConfetti: boolean }) {
  const [confettiPieces, setConfettiPieces] = useState<
    { id: number; left: number; delay: number; color: string }[]
  >([]);

  useEffect(() => {
    if (showConfetti) {
      const colors = [
        "#8e4e27",
        "#ffab7d",
        "#dfbc2b",
        "#ffd8be",
        "#755844",
        "#705d00",
      ];
      const pieces = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setConfettiPieces(pieces);
    }
  }, [showConfetti]);

  return (
    <main className="flex-1 flex flex-col min-h-screen">
      {/* Glass Header */}
      <header className="glass-header sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🐾</span>
          <span className="font-display text-sm font-semibold tracking-wide text-primary">
            The Velvet Concierge
          </span>
        </div>
        <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center">
          <span className="text-sm">🐱</span>
        </div>
      </header>

      {/* Confetti */}
      {showConfetti &&
        confettiPieces.map((piece) => (
          <div
            key={piece.id}
            className="fixed w-3 h-3 rounded-sm z-50"
            style={{
              left: `${piece.left}%`,
              top: "-20px",
              backgroundColor: piece.color,
              animation: `confetti-fall 3s ease-in ${piece.delay}s forwards`,
            }}
          />
        ))}

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 relative">
        <div className="card-tonal rounded-3xl p-12 text-center max-w-md animate-[fade-in-up_0.6s_ease-out]">
          <div className="text-7xl mb-6">😿</div>
          <h1 className="font-display text-2xl font-bold text-on-surface mb-3">
            동의 버튼이 사라졌습니다
          </h1>
          <p className="text-on-surface-variant mb-2">
            고양이님이 당신의 동의를 거부하셨습니다.
          </p>
          <p className="text-muted text-sm mb-10">
            사실 처음부터 동의할 수 없었습니다. 만우절이니까요! 🎉
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-gradient px-8 py-3.5 rounded-full font-semibold cursor-pointer text-sm"
          >
            다시 도전하기 🐱
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-xs text-muted">
        The Velvet Concierge · 만우절 특별판 🐱
      </footer>
    </main>
  );
}
