import type { Metadata } from "next";
import Link from "next/link";
import { Check, Compass, MessageSquare, Sparkles } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Пробна оценка",
  description:
    "Запазете пробна оценка на нивото по шах в Think Move — Плевен или онлайн. Без изискване за рейтинг.",
};

export default function ProbnaOtsenkaPage() {
  return (
    <section className="trial-hero">
      <div className="shell trial-layout">
        <div>
          <nav className="breadcrumb breadcrumb-dark" aria-label="Breadcrumb">
            <Link href="/">Начало</Link>
            <span>/</span>
            <b>Пробна оценка</b>
          </nav>
          <span className="eyebrow eyebrow-light">Първата стъпка</span>
          <h1>
            Не е изпит.{" "}
            <br />
            Това е <em>правилно начало.</em>
          </h1>
          <p>
            Разбираме текущото ниво и целите, след което препоръчваме
            най-подходящата програма.
          </p>

          <div className="trial-steps">
            <div>
              <MessageSquare size={18} aria-hidden="true" />
              <span>
                <b>Кратък разговор</b>
                <small>За опита и целите</small>
              </span>
            </div>
            <div>
              <Compass size={18} aria-hidden="true" />
              <span>
                <b>Позиции или партия</b>
                <small>Наблюдаваме мисленето</small>
              </span>
            </div>
            <div>
              <Sparkles size={18} aria-hidden="true" />
              <span>
                <b>Лична препоръка</b>
                <small>Програма и следващ ход</small>
              </span>
            </div>
          </div>

          <p className="trial-note">
            <Check size={15} aria-hidden="true" /> Не е необходим рейтинг или
            предишен опит.
          </p>
        </div>

        <div className="booking-card trial-form-card">
          <h2>Разкажете ни за ученика</h2>
          <p>Попълването отнема около минута.</p>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
