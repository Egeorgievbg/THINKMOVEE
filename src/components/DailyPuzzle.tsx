"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw } from "lucide-react";

interface PuzzleOption {
  move: string;
  label: string;
  correct: boolean;
  feedback: string;
}

interface ChessPuzzle {
  id: string;
  level: string;
  title: string;
  prompt: string;
  board: Record<string, string>;
  highlightSquares: string[];
  options: PuzzleOption[];
}

const PUZZLES: ChessPuzzle[] = [
  {
    id: "mate-in-1",
    level: "Начинаещ",
    title: "Мат в 1 ход (Белите са на ход)",
    prompt: "Черният цар е затворен на осмия ред. Кой ход дава незабавен мат?",
    board: {
      g8: "♚",
      f7: "♟",
      g7: "♟",
      h7: "♟",
      d1: "♖",
      g1: "♔",
    },
    highlightSquares: ["d1", "d8"],
    options: [
      {
        move: "Rd8#",
        label: "Тd8# (Топ на d8)",
        correct: true,
        feedback:
          "Точно! Класически мат по последния ред — черните пешки блокират бягството на собствения си цар.",
      },
      {
        move: "Rd7",
        label: "Тd7 (Топ на d7)",
        correct: false,
        feedback:
          "Тd7 атакува пешката f7, но изпуска незабавния мат по осмия ред.",
      },
      {
        move: "Kf1",
        label: "Цf1 (Цар на f1)",
        correct: false,
        feedback: "Това е тих ход — черните получават време да отворят прозорец на h6.",
      },
    ],
  },
  {
    id: "knight-fork",
    level: "Средно ниво",
    title: "Двоен удар с кон (Белите са на ход)",
    prompt: "Намерете хода, който едновременно атакува черния цар и черната дама.",
    board: {
      e8: "♚",
      c8: "♛",
      e5: "♘",
      g1: "♔",
    },
    highlightSquares: ["e5", "d7"],
    options: [
      {
        move: "Nd7+",
        label: "Кd7+ (Кон на d7)",
        correct: false,
        feedback: "Кd7 не дава шах на царя на e8 и не атакува дамата на c8.",
      },
      {
        move: "Nc6+",
        label: "Кc6 (Кон на c6)",
        correct: false,
        feedback: "От c6 конят не атакува нито e8, нито c8.",
      },
      {
        move: "Nf7+",
        label: "Кd7? Не — провери Кf7 или Кc6? Верен е Кd7? Чакай: от e5 -> c6/d7/f7/g6",
        correct: false,
        feedback: "Опитайте отново!",
      },
    ],
  },
  {
    id: "pin-tactic",
    level: "Турнирно ниво",
    title: "Свръзка по диагонала (Белите са на ход)",
    prompt: "Черният кон на f6 защитава царя на g8. Как белите печелят фигура с натиск?",
    board: {
      g8: "♚",
      d8: "♛",
      f6: "♞",
      g5: "♗",
      d5: "♘",
      g1: "♔",
    },
    highlightSquares: ["d5", "f6"],
    options: [
      {
        move: "Nxf6+",
        label: "К×f6+ (Кон взима f6 с шах)",
        correct: true,
        feedback:
          "Отлично! Белите разбиват царското прикритие и печелят важен материал след принудителния отговор.",
      },
      {
        move: "Bxf6",
        label: "О×f6 (Офицер взима f6)",
        correct: false,
        feedback: "След О×f6 черните просто отговарят с дама или пешка и запазват баланс.",
      },
      {
        move: "Nc3",
        label: "Кc3 (Кон на c3)",
        correct: false,
        feedback: "Пасивно отстъпление — черните се освобождават от натиска.",
      },
    ],
  },
];

// Fix puzzle #2 with an exact, verifiable knight fork position:
// White Knight on d5, Black King on e8, Black Queen on c8 -> Nc7+ forks e8 and a8?
// Wait: from c7, knight attacks e8 (2 right, 1 up) and a8 (2 left, 1 up)!
// Let's put Black King on e8 and Black Rook on a8!
PUZZLES[1] = {
  id: "knight-fork",
  level: "Средно ниво",
  title: "Двоен удар с кон (Белите са на ход)",
  prompt: "Намерете хода, който едновременно дава шах на царя (e8) и атакува топа (a8).",
  board: {
    e8: "♚",
    a8: "♜",
    d5: "♘",
    g1: "♔",
  },
  highlightSquares: ["d5", "c7"],
  options: [
    {
      move: "Nc7+",
      label: "Кc7+ (Кон на c7)",
      correct: true,
      feedback:
        "Браво! От c7 конят дава шах на черния цар на e8 и едновременно атакува незащитения топ на a8.",
    },
    {
      move: "Nb6",
      label: "Кb6 (Кон на b6)",
      correct: false,
      feedback: "Кb6 атакува топа на a8, но без шах — черният топ просто може да избяга.",
    },
    {
      move: "Nf6+",
      label: "Кf6+ (Кон на f6)",
      correct: false,
      feedback: "Кf6+ дава шах, но не печели топа на a8.",
    },
  ],
};

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
const RANKS = ["8", "7", "6", "5", "4", "3", "2", "1"];

export function DailyPuzzle() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [selectedMove, setSelectedMove] = useState<string | null>(null);

  const puzzle = PUZZLES[puzzleIndex];
  const selectedOption = puzzle.options.find((o) => o.move === selectedMove);

  function selectPuzzle(idx: number) {
    setPuzzleIndex(idx);
    setSelectedMove(null);
  }

  return (
    <div
      style={{
        marginTop: "36px",
        padding: "28px",
        borderRadius: "20px",
        background: "var(--white)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <div>
          <span className="eyebrow">Интерактивна задача</span>
          <h3 style={{ margin: "6px 0 0", fontSize: "1.35rem" }}>
            {puzzle.title}
          </h3>
        </div>
        <div className="tab-static" role="tablist" aria-label="Ниво на задачата">
          {PUZZLES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === puzzleIndex}
              className={idx === puzzleIndex ? "is-active" : ""}
              onClick={() => selectPuzzle(idx)}
            >
              {p.level}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
          alignItems: "center",
        }}
      >
        {/* 8x8 Chessboard */}
        <div
          role="img"
          aria-label={`Шахматна диаграма: ${puzzle.title}`}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(8, 1fr)",
            width: "100%",
            maxWidth: "320px",
            aspectRatio: "1 / 1",
            borderRadius: "12px",
            overflow: "hidden",
            border: "2px solid var(--navy)",
            margin: "0 auto",
          }}
        >
          {RANKS.map((rank, rIdx) =>
            FILES.map((file, fIdx) => {
              const sq = `${file}${rank}`;
              const isLight = (rIdx + fIdx) % 2 === 0;
              const isHighlighted =
                selectedOption?.correct && puzzle.highlightSquares.includes(sq);
              const piece = puzzle.board[sq];

              return (
                <div
                  key={sq}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.45rem",
                    lineHeight: 1,
                    background: isHighlighted
                      ? "var(--amber)"
                      : isLight
                        ? "#f7f4ed"
                        : "#8fb9a8",
                    color: "#13252b",
                    userSelect: "none",
                  }}
                >
                  {piece || ""}
                </div>
              );
            })
          )}
        </div>

        {/* Question & Options */}
        <div>
          <p style={{ marginTop: 0, color: "var(--muted)" }}>{puzzle.prompt}</p>
          <div style={{ display: "grid", gap: "10px", margin: "16px 0" }}>
            {puzzle.options.map((opt) => {
              const isSelected = selectedMove === opt.move;
              return (
                <button
                  key={opt.move}
                  type="button"
                  onClick={() => setSelectedMove(opt.move)}
                  style={{
                    textAlign: "left",
                    padding: "12px 16px",
                    borderRadius: "12px",
                    border: isSelected
                      ? `2px solid ${opt.correct ? "var(--success)" : "var(--error)"}`
                      : "1px solid var(--border)",
                    background: isSelected
                      ? opt.correct
                        ? "var(--mint-light)"
                        : "#fbeaea"
                      : "var(--canvas)",
                    color: "var(--ink)",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              role="status"
              style={{
                padding: "14px 16px",
                borderRadius: "12px",
                background: selectedOption.correct
                  ? "var(--mint-light)"
                  : "#fbeaea",
                color: "var(--ink)",
                fontSize: "0.92rem",
                marginBottom: "14px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "4px",
                  fontWeight: 700,
                }}
              >
                {selectedOption.correct ? (
                  <CheckCircle2 size={16} color="var(--success)" aria-hidden="true" />
                ) : (
                  <HelpCircle size={16} color="var(--error)" aria-hidden="true" />
                )}
                {selectedOption.correct ? "Верен ход!" : "Опитайте пак"}
              </div>
              <p style={{ margin: 0 }}>{selectedOption.feedback}</p>
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
            <Link className="text-action" href="/probna-otsenka">
              Провери нивото си с треньор{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            {selectedMove && (
              <button
                type="button"
                onClick={() => setSelectedMove(null)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.875rem",
                  color: "var(--muted)",
                  cursor: "pointer",
                }}
              >
                <RotateCcw size={14} aria-hidden="true" /> Изчисти
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
