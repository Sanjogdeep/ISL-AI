import { useState, useCallback } from "react";
import { WORDS, DOMAIN_COLORS, DOMAIN_BG } from "@/data/isl-data";

interface QuizState {
  correct: number;
  wrong: number;
  answered: string | null;
  currentWord: typeof WORDS[0];
  options: string[];
}

function newQuiz(): Omit<QuizState, "correct" | "wrong"> {
  const correct = WORDS[Math.floor(Math.random() * WORDS.length)];
  const others = WORDS.filter(w => w.w !== correct.w);
  const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [...shuffled.map(w => w.w), correct.w].sort(() => Math.random() - 0.5);
  return { currentWord: correct, options, answered: null };
}

export default function Quiz() {
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [quiz, setQuiz] = useState<Omit<QuizState, "correct" | "wrong">>(newQuiz);

  const accuracy = score.correct + score.wrong > 0
    ? Math.round((score.correct / (score.correct + score.wrong)) * 100)
    : null;

  const handleAnswer = useCallback((opt: string) => {
    if (quiz.answered) return;
    setQuiz(prev => ({ ...prev, answered: opt }));
    if (opt === quiz.currentWord.w) {
      setScore(prev => ({ ...prev, correct: prev.correct + 1 }));
    } else {
      setScore(prev => ({ ...prev, wrong: prev.wrong + 1 }));
    }
  }, [quiz]);

  const next = () => setQuiz(newQuiz());
  const reset = () => {
    setScore({ correct: 0, wrong: 0 });
    setQuiz(newQuiz());
  };

  const optionColors = ["#7C5CFC", "#22D3EE", "#34D399", "#F06292"];
  const col = DOMAIN_COLORS[quiz.currentWord.dom];

  return (
    <div className="flex flex-col gap-6 p-6 max-w-3xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Quiz Mode</h2>
        <p className="text-sm text-[#4A4870]">Identify ISL signs from symbols and hints — track your accuracy over time</p>
        <div className="h-px bg-[#2E3160] mt-4" />
      </div>

      
      <div className="isl-card rounded-xl overflow-hidden">
        <div className="h-1 bg-[#FBBF24]" />
        <div className="p-4 flex items-center gap-6 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: "#34D399" }}>✓ {score.correct}</span>
            <span className="text-[#4A4870] text-sm">correct</span>
          </div>
          <div className="w-px h-5 bg-[#2E3160]" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold" style={{ color: "#F06292" }}>✗ {score.wrong}</span>
            <span className="text-[#4A4870] text-sm">wrong</span>
          </div>
          <div className="w-px h-5 bg-[#2E3160]" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">{accuracy !== null ? `${accuracy}%` : "—"}</span>
            <span className="text-[#4A4870] text-sm">accuracy</span>
          </div>
          <button
            onClick={reset}
            className="ml-auto px-3 py-1 rounded text-xs text-[#9B98C0] transition-colors"
            style={{ background: "#22254A" }}
          >
            Reset
          </button>
        </div>
        
        {accuracy !== null && (
          <div className="h-2 bg-[#1A1C38]">
            <div
              className="h-full transition-all duration-500"
              style={{ width: `${accuracy}%`, background: accuracy >= 70 ? "#34D399" : accuracy >= 40 ? "#FBBF24" : "#F06292" }}
            />
          </div>
        )}
      </div>

      
      <div className="isl-card rounded-xl overflow-hidden animate-slide-up" key={quiz.currentWord.w}>
        <div className="h-1" style={{ background: col }} />
        <div className="p-8 flex flex-col items-center text-center gap-4">
          
          <div
            className="w-28 h-28 rounded-2xl flex items-center justify-center text-6xl"
            style={{ background: DOMAIN_BG[quiz.currentWord.dom] }}
          >
            {quiz.currentWord.sym}
          </div>
          <h3 className="text-xl font-bold text-white">What ISL sign is this?</h3>
          <p className="text-sm text-[#4A4870] font-mono max-w-xs">{quiz.currentWord.desc.slice(0, 80)}…</p>

          
          <div className="grid grid-cols-2 gap-3 w-full mt-2">
            {quiz.options.map((opt, i) => {
              const isCorrect = opt === quiz.currentWord.w;
              const isSelected = opt === quiz.answered;
              const showResult = quiz.answered !== null;

              let bg = "#22254A";
              let border = optionColors[i];
              let textColor = "#E8E6FF";

              if (showResult) {
                if (isCorrect) {
                  bg = "rgba(52,211,153,0.15)";
                  border = "#34D399";
                  textColor = "#34D399";
                } else if (isSelected) {
                  bg = "rgba(248,113,113,0.15)";
                  border = "#F87171";
                  textColor = "#F87171";
                } else {
                  bg = "#12142A";
                  border = "#2E3160";
                  textColor = "#4A4870";
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  disabled={!!quiz.answered}
                  className="py-4 px-6 rounded-xl font-bold text-base transition-all border-2"
                  style={{ background: bg, borderColor: border, color: textColor, cursor: quiz.answered ? "default" : "pointer" }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          
          {quiz.answered && (
            <div className="mt-2 text-lg font-semibold animate-slide-up"
              style={{ color: quiz.answered === quiz.currentWord.w ? "#34D399" : "#F87171" }}>
              {quiz.answered === quiz.currentWord.w
                ? `Correct! — ${quiz.currentWord.h}`
                : `Wrong — it was "${quiz.currentWord.w}" (${quiz.currentWord.h})`}
            </div>
          )}

          {quiz.answered && (
            <button
              onClick={next}
              className="mt-2 px-8 py-3 rounded-xl font-bold text-white transition-all hover:opacity-90 active:scale-95"
              style={{ background: "#7C5CFC" }}
            >
              Next Question →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
