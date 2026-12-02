"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface BookingFormProps {
  compact?: boolean;
}

export function BookingForm({ compact = false }: BookingFormProps) {
  const uid = useId();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || "").trim(),
      student: String(formData.get("student") || ""),
      age: String(formData.get("age") || ""),
      level: String(formData.get("level") || ""),
      format: String(formData.get("format") || ""),
      contact: String(formData.get("contact") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
      website: String(formData.get("website") || ""),
    };

    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Възникна грешка при изпращането. Опитайте отново.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Няма връзка със сървъра. Можете да ни се обадите на +359 877 662 829.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        style={{
          padding: "20px",
          borderRadius: "14px",
          background: "var(--mint-light)",
          color: "var(--ink)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <CheckCircle2 size={20} color="var(--success)" aria-hidden="true" />
          <strong>Запитването е прието!</strong>
        </div>
        <p style={{ margin: 0, fontSize: "0.95rem" }}>
          Ще се свържем с вас до 24 часа, за да уговорим удобен час за пробната
          оценка. При спешен въпрос: <a href="tel:+359877662829">+359 877 662 829</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      className={`booking-form ${compact ? "is-compact" : ""}`}
      onSubmit={handleSubmit}
    >
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }}
      />

      <div className="field">
        <label htmlFor={`${uid}-name`}>Име на родител или ученик</label>
        <input
          id={`${uid}-name`}
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder="Вашето име"
        />
      </div>

      <div className="field">
        <label htmlFor={`${uid}-student`}>За кого е обучението?</label>
        <select id={`${uid}-student`} name="student" required defaultValue="">
          <option value="" disabled>
            Изберете
          </option>
          <option value="За детето ми">За детето ми</option>
          <option value="За мен">За мен</option>
          <option value="За друг човек">За друг човек</option>
        </select>
      </div>

      <div className="field-grid">
        <div className="field">
          <label htmlFor={`${uid}-age`}>Възрастова група</label>
          <select id={`${uid}-age`} name="age" required defaultValue="">
            <option value="" disabled>
              Изберете
            </option>
            <option value="6–8 г.">6–8 г.</option>
            <option value="9–12 г.">9–12 г.</option>
            <option value="13–17 г.">13–17 г.</option>
            <option value="18+ г.">18+ г.</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor={`${uid}-level`}>Приблизително ниво</label>
          <select id={`${uid}-level`} name="level" required defaultValue="">
            <option value="" disabled>
              Изберете
            </option>
            <option value="Абсолютен начинаещ">Абсолютен начинаещ</option>
            <option value="Знае правилата">Знае правилата</option>
            <option value="Играе редовно">Играе редовно</option>
            <option value="Турнирно ниво">Турнирно ниво</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor={`${uid}-format`}>Формат</label>
        <select id={`${uid}-format`} name="format" required defaultValue="">
          <option value="" disabled>
            Плевен / Онлайн
          </option>
          <option value="Плевен">Плевен</option>
          <option value="Онлайн">Онлайн</option>
          <option value="Нямам предпочитание">Нямам предпочитание</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor={`${uid}-contact`}>Телефон или имейл</label>
        <input
          id={`${uid}-contact`}
          name="contact"
          type="text"
          autoComplete="tel"
          required
          placeholder="напр. 0888 123 456 или name@example.com"
        />
      </div>

      {!compact && (
        <div className="field">
          <label htmlFor={`${uid}-notes`}>Предпочитано време или бележка (по избор)</label>
          <input
            id={`${uid}-notes`}
            name="notes"
            type="text"
            placeholder="напр. след 17:30 ч. или уикенд"
          />
        </div>
      )}

      <label className="consent">
        <input type="checkbox" required />{" "}
        <span>
          Съгласен/на съм Think Move да използва данните само за връзка по това
          запитване.
        </span>
      </label>

      {error && (
        <p role="alert" style={{ color: "var(--error)", fontSize: "0.875rem", margin: 0 }}>
          {error}
        </p>
      )}

      <button
        className="button button-primary button-full"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Изпращане..." : "Заяви пробна оценка"}{" "}
        <ArrowRight size={16} aria-hidden="true" />
      </button>

      <p className="security-note">
        Отговаряме лично в рамките на 24 часа. Без автоматичен спам.
      </p>
    </form>
  );
}
