import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bus, Car, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Шахматна академия в Плевен",
  description:
    "Присъствено шахматно обучение в центъра на Плевен (пл. „Възраждане“ 7) — малки групи за деца и напреднали.",
};

export default function PlevenLocationPage() {
  return (
    <>
      <section className="location-hero">
        <div className="location-photo">
          <Image
            src="/images/gallery/event-thumb.webp"
            alt="Занятие на Think Move в Плевен"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="shell location-panel">
          <nav className="breadcrumb breadcrumb-dark" aria-label="Breadcrumb">
            <Link href="/">Начало</Link>
            <span>/</span>
            <b>Плевен</b>
          </nav>
          <span className="eyebrow eyebrow-light">Присъствено обучение</span>
          <h1>
            Think Move{" "}
            <br />в Плевен
          </h1>
          <p>
            <MapPin size={16} aria-hidden="true" /> пл. „Възраждане“ 7, център ·{" "}
            <a
              href="https://www.google.com/maps/search/?api=1&query=%D0%BF%D0%BB.+%D0%92%D1%8A%D0%B7%D1%80%D0%B0%D0%B6%D0%B4%D0%B0%D0%BD%D0%B5+7+%D0%9F%D0%BB%D0%B5%D0%B2%D0%B5%D0%BD"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "underline", color: "inherit" }}
            >
              Отвори в Google Maps
            </a>
          </p>
          <div className="button-row" style={{ gap: "12px", flexWrap: "wrap" }}>
            <Link className="button button-primary" href="/probna-otsenka">
              Провери подходяща група <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a className="button button-on-dark" href="tel:+359877662829">
              +359 877 662 829
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell location-grid">
          <div>
            <span className="eyebrow">Преди първото посещение</span>
            <h2>Лесно намиране, ясна организация</h2>
            <p>
              Залата се намира в централната част на Плевен на пл. „Възраждане“
              7 с удобен достъп пеша и с градски транспорт.
            </p>
          </div>
          <div className="access-cards">
            <article>
              <Car size={20} aria-hidden="true" />
              <h3>Паркиране</h3>
              <p>
                Удобни паркинг зони в непосредствена близост до пл. „Възраждане“
                и централната пешеходна зона.
              </p>
            </article>
            <article>
              <Bus size={20} aria-hidden="true" />
              <h3>Градски транспорт</h3>
              <p>
                Централни спирки на няколко минути пеша от залата — удобно за
                ученици и родители след училище.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section schedule-section">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">Програми в Плевен</span>
            <h2>Групи според възрастта и нивото</h2>
          </div>
          <div className="outcomes-grid">
            <article>
              <span>01</span>
              <h3>Първи ходове</h3>
              <p>Начинаещи деца 6–9 г.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Развитие</h3>
              <p>Средно ниво 9–12 г.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Турнирна група</h3>
              <p>След индивидуална оценка.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
