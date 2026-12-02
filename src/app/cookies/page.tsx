import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Политика за бисквитки",
  description: "Информация за използваните бисквитки на сайта на Think Move.",
};

export default function CookiesPage() {
  return (
    <section className="section">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Начало</Link>
          <span>/</span>
          <b>Политика за бисквитки</b>
        </nav>
        <span className="eyebrow">Правна информация</span>
        <h1>Политика за бисквитки</h1>
        <div className="legal-content">
          <h2>Необходими бисквитки</h2>
          <p>
            Използват се само когато са нужни за основната работа и сигурността
            на сайта.
          </p>
          <h2>Аналитични и маркетингови бисквитки</h2>
          <p>
            Не се активират преди валидно съгласие. Consent платформата се
            конфигурира преди production launch.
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
