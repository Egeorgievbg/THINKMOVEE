"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";

const AUDIENCE_VISUALS: Record<
  string,
  { image: string; alt: string; hint: string }
> = {
  Дете: {
    image: "/images/sections/finder-child.webp",
    alt: "Дете, което учи шах",
    hint: "6–12 г.",
  },
  Тийнейджър: {
    image: "/images/sections/finder-teen.webp",
    alt: "Тийнейджър на шахматна дъска",
    hint: "13–17 г.",
  },
  Възрастен: {
    image: "/images/sections/finder-adult.webp",
    alt: "Възрастен играч на шах",
    hint: "18+ г.",
  },
};

interface Answers {
  audience?: string;
  level?: string;
  goal?: string;
  format?: string;
}

const QUESTIONS = [
  {
    key: "audience" as const,
    question: "За кого търсите обучение?",
    options: ["Дете", "Тийнейджър", "Възрастен"],
  },
  {
    key: "level" as const,
    question: "Какво е текущото ниво?",
    options: [
      "Абсолютен начинаещ",
      "Знае правилата",
      "Играе редовно",
      "Турнирно ниво",
    ],
  },
  {
    key: "goal" as const,
    question: "Каква е основната цел?",
    options: [
      "Спокойно начало и интерес",
      "По-системно мислене и тактика",
      "Подготовка за турнири",
    ],
  },
  {
    key: "format" as const,
    question: "Кой формат е най-удобен?",
    options: ["Присъствено в Плевен", "Онлайн", "Нямам предпочитание"],
  },
];

function getRecommendation(answers: Answers) {
  if (answers.audience === "Възрастен") {
    return {
      code: "ADULT",
      title: "Шах за възрастни",
      description:
        "Системно обучение онлайн (групово или 1:1), съобразено с вашия график и текущо ниво.",
      href: "/programi/shah-za-vazrastni",
    };
  }
  if (
    answers.level === "Турнирно ниво" ||
    answers.goal === "Подготовка за турнири"
  ) {
    return {
      code: "COMPETE",
      title: "Състезателна подготовка",
      description:
        "Анализ на реални партии, дебютен репертоар, управление на времето и индивидуален план.",
      href: "/programi/turnirna-podgotovka",
    };
  }
  if (
    answers.level === "Абсолютен начинаещ" ||
    answers.goal === "Спокойно начало и интерес"
  ) {
    return {
      code: "START",
      title: "Шах за начинаещи деца (Първи ходове)",
      description:
        "Спокойно въведение от правилата до първата уверена партия в малка група.",
      href: "/programi/shah-za-deca/nachinaeshti",
    };
  }
  if (answers.format === "Онлайн") {
    return {
      code: "ONLINE",
      title: "Онлайн уроци по шах",
      description:
        "Живи занятия с интерактивна дъска, задачи между уроците и редовна обратна връзка.",
      href: "/online",
    };
  }
  return {
    code: "BUILD",
    title: "Програма „Развитие“ (Средно ниво)",
    description:
      "Тактика, стратегия, анализ на партии и структуриран план 2× седмично.",
    href: "/programi/razvitie",
  };
}

export function ProgramFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const isDone = step >= QUESTIONS.length;
  const current = QUESTIONS[step];
  const progress = isDone
    ? 100
    : Math.round(((step + 1) / QUESTIONS.length) * 100);
  const recommendation = isDone ? getRecommendation(answers) : null;

  function handleSelect(option: string) {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.key]: option }));
    setStep((prev) => prev + 1);
  }

  function handleReset() {
    setAnswers({});
    setStep(0);
  }

  return (
    <div className="finder-card">
      <div className="finder-top">
        <div className="finder-step">
          {isDone
            ? "Препоръчана програма"
            : `Въпрос ${step + 1} от ${QUESTIONS.length}`}
        </div>
        <div className="finder-progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      {!isDone && current ? (
        <div className="finder-question">
          <h3>{current.question}</h3>
          <div
            className={
              current.key === "audience"
                ? "finder-options finder-options--visual"
                : "finder-options"
            }
          >
            {current.options.map((opt) => {
              const visual =
                current.key === "audience" ? AUDIENCE_VISUALS[opt] : undefined;
              return (
                <button
                  key={opt}
                  type="button"
                  className={visual ? "finder-option-card" : undefined}
                  onClick={() => handleSelect(opt)}
                >
                  {visual && (
                    <span className="finder-option-thumb">
                      <Image
                        src={visual.image}
                        alt={visual.alt}
                        fill
                        sizes="72px"
                        style={{ objectFit: "cover" }}
                      />
                    </span>
                  )}
                  <span className="finder-option-text">
                    <b>{opt}</b>
                    {visual && <small>{visual.hint}</small>}
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((prev) => prev - 1)}
              style={{
                marginTop: "14px",
                fontSize: "0.875rem",
                color: "var(--muted)",
                textDecoration: "underline",
              }}
            >
              ← Назад
            </button>
          )}
        </div>
      ) : (
        recommendation && (
          <div className="finder-question">
            <span className="level-pill" style={{ marginBottom: "10px", display: "inline-block" }}>
              {recommendation.code}
            </span>
            <h3>{recommendation.title}</h3>
            <p style={{ margin: "10px 0 18px", color: "var(--muted)" }}>
              {recommendation.description}
            </p>
            <div className="button-row" style={{ gap: "10px", flexWrap: "wrap" }}>
              <Link className="button button-primary" href="/probna-otsenka">
                Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button-secondary" href={recommendation.href}>
                Виж програмата
              </Link>
            </div>
            <button
              type="button"
              onClick={handleReset}
              style={{
                marginTop: "16px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.875rem",
                color: "var(--muted)",
              }}
            >
              <RotateCcw size={14} aria-hidden="true" /> Започни отначало
            </button>
          </div>
        )
      )}
    </div>
  );
}
