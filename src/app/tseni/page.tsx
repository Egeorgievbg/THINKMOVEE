import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Цени",
  description:
    "Прозрачно ценообразуване за групови занятия в Плевен, онлайн групи и индивидуални уроци по шах.",
};

export default function TseniPage() {
  return (
    <>
      <section className="index-hero">
        <div className="shell">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Начало</Link>
            <span>/</span>
            <b>Цени</b>
          </nav>
          <span className="eyebrow">Прозрачно ценообразуване</span>
          <h1>
            Ясна цена.{" "}
            <br />
            <em>Правилен формат.</em>
          </h1>
          <p>
            Първо определяме подходящото ниво. След това знаете точно какво
            включва програмата.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell pricing-grid">
          <article>
            <span className="level-pill">Групово в Плевен</span>
            <h2>от 40 €</h2>
            <p>на месец</p>
            <ul>
              <li>
                <Check size={15} aria-hidden="true" /> 1 ч. 30 мин.
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Малки групи до 10 деца
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Начинаещи и напреднали
              </li>
            </ul>
            <Link
              className="button button-secondary button-full"
              href="/probna-otsenka"
            >
              Провери подходящия вариант{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>

          <article>
            <span className="level-pill">Онлайн група</span>
            <h2>10 €</h2>
            <p>на посещение</p>
            <ul>
              <li>
                <Check size={15} aria-hidden="true" /> 60 минути
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Живо занятие
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Задачи и материали
              </li>
            </ul>
            <Link
              className="button button-secondary button-full"
              href="/probna-otsenka"
            >
              Провери подходящия вариант{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>

          <article>
            <span className="level-pill">Онлайн 1:1</span>
            <h2>20 €</h2>
            <p>на урок</p>
            <ul>
              <li>
                <Check size={15} aria-hidden="true" /> 60 минути
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Индивидуален фокус
              </li>
              <li>
                <Check size={15} aria-hidden="true" /> Анализ на партии
              </li>
            </ul>
            <Link
              className="button button-secondary button-full"
              href="/probna-otsenka"
            >
              Провери подходящия вариант{" "}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
        </div>

        <div className="shell policy-note">
          <h2>Условия преди плащане</h2>
          <p>
            Правилата за пропуснати занятия, пренасрочване, валидност на
            пакетите и плащане се предоставят ясно преди записване и плащане.
          </p>
        </div>
      </section>
    </>
  );
}
