import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Общи условия",
  description: "Общи условия за записване и обучение в шахматна академия Think Move.",
};

export default function TermsPage() {
  return (
    <section className="section">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Начало</Link>
          <span>/</span>
          <b>Общи условия</b>
        </nav>
        <span className="eyebrow">Правна информация</span>
        <h1>Общи условия</h1>
        <div className="legal-content">
          <h2>Услуги и записване</h2>
          <p>
            Конкретната програма, график и цена се потвърждават след оценка на
            нивото и преди плащане.
          </p>
          <h2>Пропуснати занятия и пренасрочване</h2>
          <p>
            Политиката се предоставя ясно преди записване и отразява реалния
            работен процес на академията.
          </p>
          <div className="verification-callout">
            Този текст е структурен placeholder и трябва да бъде прегледан от
            квалифициран юрист и съобразен с реалните процеси преди публикуване.
          </div>
        </div>
      </div>
    </section>
  );
}
