"use client";

import { useState, useRef, useCallback, useEffect } from "react";

const TERMS = [
  {
    title: "제1조 (목적)",
    content:
      "본 약관은 사용자가 고양이님을 진심으로 숭배하고 모시는 것을 목적으로 합니다.",
  },
  {
    title: "제2조 (의무사항)",
    content: `사용자는 다음 사항을 반드시 이행하여야 합니다.
1. 하루 3회 이상 "고양이 만세"를 외칠 것
2. 고양이 사진을 볼 때마다 "귀여워"를 발성할 것
3. 매일 아침 상상 속 고양이에게 인사할 것`,
  },
  {
    title: "제3조 (금지사항)",
    content: `다음 행위는 엄격히 금지됩니다.
1. 고양이를 '냥냥이'라 부르지 않는 행위
2. 하루 10분 이상 고양이 영상을 시청하지 않는 행위
3. 고양이가 키보드 위에 올라왔을 때 내려놓는 행위`,
  },
  {
    title: "제4조 (위반 시 처벌)",
    content:
      "위 조항을 위반할 경우, 고양이에게 간식 100개를 바쳐야 하며, 3일간 고양이 앞에서 반성문을 낭독하여야 합니다.",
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

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <header className="text-center mb-8">
          <div className="text-6xl mb-4 animate-[float_3s_ease-in-out_infinite]">
            🐱
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            냥냥 서비스 약관동의
          </h1>
          <p className="text-muted text-sm mt-2">
            고양이 숭배 약관 · 단계 {stage}/3
          </p>
        </header>

        <div className="bg-card rounded-2xl border border-border shadow-sm p-6 mb-6">
          <div className="space-y-6 max-h-80 overflow-y-auto pr-2">
            {TERMS.map((term, i) => (
              <div key={i}>
                <h3 className="font-semibold text-foreground mb-1">
                  {term.title}
                </h3>
                <p className="text-sm text-muted whitespace-pre-line leading-relaxed">
                  {term.content}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-muted mb-4">
          👇 약관을 끝까지 읽어주세요 👇
        </p>

        <StageIndicator stage={stage} />

        <div
          ref={containerRef}
          className="relative flex justify-center gap-4 min-h-24 items-center"
        >
          <button
            onClick={handleReject}
            className="px-6 py-3 rounded-xl border border-border text-muted hover:bg-accent transition-colors cursor-pointer"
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
            className={`px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover transition-colors cursor-pointer ${
              isEscaping ? "animate-[shake_0.3s_ease-in-out]" : ""
            }`}
          >
            {stage === 2 ? STAGE_2_TEXTS[textIndex] : "동의합니다"}
          </button>
        </div>

        {stage === 1 && attemptCount > 0 && (
          <p className="text-center text-xs text-muted mt-3">
            시도 횟수: {attemptCount}/5 🐾
          </p>
        )}

        <footer className="text-center mt-8 text-xs text-muted">
          © 2025 냥냥 서비스 · 만우절 특별판 🐱
        </footer>
      </div>
    </main>
  );
}

function StageIndicator({ stage }: { stage: number }) {
  return (
    <div className="flex justify-center gap-2 mb-6">
      {[1, 2, 3].map((s) => (
        <div
          key={s}
          className={`w-2.5 h-2.5 rounded-full transition-colors ${
            s === stage
              ? "bg-primary"
              : s < stage
                ? "bg-primary/40"
                : "bg-border"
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
        "#ff6b35",
        "#ffd700",
        "#ff69b4",
        "#00bcd4",
        "#8bc34a",
        "#e91e63",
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
    <main className="flex-1 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {showConfetti &&
        confettiPieces.map((piece) => (
          <div
            key={piece.id}
            className="fixed w-3 h-3 rounded-sm"
            style={{
              left: `${piece.left}%`,
              top: "-20px",
              backgroundColor: piece.color,
              animation: `confetti-fall 3s ease-in ${piece.delay}s forwards`,
            }}
          />
        ))}

      <div className="text-center">
        <div className="text-8xl mb-6">😿</div>
        <h1 className="text-2xl font-bold text-foreground mb-3">
          동의 버튼이 사라졌습니다
        </h1>
        <p className="text-muted mb-2">
          고양이님이 당신의 동의를 거부하셨습니다.
        </p>
        <p className="text-muted text-sm mb-8">
          사실 처음부터 동의할 수 없었습니다. 만우절이니까요! 🎉
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover transition-colors cursor-pointer"
        >
          다시 도전하기 🐱
        </button>
      </div>

      <footer className="absolute bottom-4 text-xs text-muted">
        © 2025 냥냥 서비스 · 만우절 특별판 🐱
      </footer>
    </main>
  );
}
