import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  Compass,
  MapPin,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  BLOG_ARTICLES,
  FAQ_ITEMS,
  PROGRAMS,
  SITE_CONFIG,
  TRAINERS,
} from "@/lib/site-data";
import { ProgramFinder } from "@/components/ProgramFinder";
import { BookingForm } from "@/components/BookingForm";
import { ScheduleSection } from "@/components/ScheduleSection";
import { DailyPuzzle } from "@/components/DailyPuzzle";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }}
      />

      {/* 1. Hero */}
      <section className="hero">
        <div className="hero-grid shell">
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> Шахматна академия · Плевен + онлайн
            </span>
            <h1>
              По-силна игра.{" "}
              <br />
              По-уверено мислене.{" "}
              <br />
              <em>Ясен план за развитие.</em>
            </h1>
            <p>
              Шахматно обучение за деца и възрастни според възрастта, нивото и
              целите — с индивидуален подход, реална обратна връзка и
              професионални треньори.
            </p>
            <div className="button-row hero-buttons">
              <Link className="button button-primary" href="/probna-otsenka">
                Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="button button-secondary" href="#finder">
                Намери програма
              </a>
            </div>
            <div className="hero-audiences">
              <span>За начинаещи</span>
              <span>Напреднали</span>
              <span>Деца</span>
              <span>Възрастни</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <Image
                src="/images/hero-section-bg-1280.webp"
                alt="Треньор и ученик анализират шахматна позиция в Think Move"
                fill
                priority
                sizes="(max-width: 767px) 100vw, 45vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="move-notation" aria-hidden="true">
              e2 <ArrowRight size={14} /> e4
            </div>
            <div className="floating-card floating-main">
              <span>Следваща стъпка</span>
              <b>Пробна оценка</b>
              <small>→ препоръчана програма</small>
            </div>
            <div className="floating-card floating-location">
              <MapPin size={18} aria-hidden="true" />
              <span>
                <b>Плевен</b>
                <small>+ онлайн в България</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Strip */}
      <section className="trust-strip">
        <div className="shell trust-grid">
          <div>
            <Award size={20} aria-hidden="true" />
            <span>
              <b>FIDE опит</b>
              <small>Проверими профили</small>
            </span>
          </div>
          <div>
            <MapPin size={20} aria-hidden="true" />
            <span>
              <b>Плевен + онлайн</b>
              <small>Независимо от града</small>
            </span>
          </div>
          <div>
            <Compass size={20} aria-hidden="true" />
            <span>
              <b>Според нивото</b>
              <small>Начинаещи → напреднали</small>
            </span>
          </div>
          <div>
            <TrendingUp size={20} aria-hidden="true" />
            <span>
              <b>Обратна връзка</b>
              <small>Ясна следваща стъпка</small>
            </span>
          </div>
        </div>
      </section>

      {/* 3. Audience */}
      <section className="section audience-section">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Намерете своята посока</span>
              <h2>
                Всеки започва от{" "}
                <br />
                <em>различно място.</em>
              </h2>
            </div>
            <p>
              Изберете ситуацията, която най-добре описва вас или детето ви.
            </p>
          </div>
          <div className="audience-grid">
            <Link
              className="audience-card accent-mint"
              href="/programi/shah-za-deca/nachinaeshti"
            >
              <div className="audience-media">
                <Image
                  src="/images/sections/audience-start.webp"
                  alt="Дете прави първи стъпки в шахмата на дървена дъска"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1180px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="card-number">01</span>
              </div>
              <div className="audience-body">
                <div>
                  <h3>Детето ми започва сега</h3>
                  <p>Първи стъпки, правила, основни идеи и любов към играта.</p>
                </div>
                <span className="text-action">
                  Виж програмата <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>

            <a className="audience-card accent-amber" href="#finder">
              <div className="audience-media">
                <Image
                  src="/images/sections/audience-build.webp"
                  alt="Деца тренират тактика и стратегия с треньор по шах"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1180px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="card-number">02</span>
              </div>
              <div className="audience-body">
                <div>
                  <h3>Детето ми вече играе</h3>
                  <p>
                    По-малко случайни ходове. Повече стратегия, анализ и система.
                  </p>
                </div>
                <span className="text-action">
                  Определи нивото <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </a>

            <Link
              className="audience-card accent-coral"
              href="/programi/turnirna-podgotovka"
            >
              <div className="audience-media">
                <Image
                  src="/images/sections/audience-compete.webp"
                  alt="Подготовка за шахматни турнири с часовник и анализ"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1180px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="card-number">03</span>
              </div>
              <div className="audience-body">
                <div>
                  <h3>Подготвяме се за турнири</h3>
                  <p>Анализ на партии, слабости, тренировъчен план и практика.</p>
                </div>
                <span className="text-action">
                  Турнирна подготовка <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              className="audience-card accent-navy"
              href="/programi/shah-za-vazrastni"
            >
              <div className="audience-media">
                <Image
                  src="/images/sections/audience-adult.webp"
                  alt="Обучение по шах за възрастни на класическа дъска"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1180px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="card-number">04</span>
              </div>
              <div className="audience-body">
                <div>
                  <h3>Искам да уча като възрастен</h3>
                  <p>
                    От първата партия до системно подобрение — без значение от
                    възрастта.
                  </p>
                </div>
                <span className="text-action">
                  Шах за възрастни <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Program Finder */}
      <section className="section finder-section" id="finder">
        <div className="shell finder-layout">
          <div className="finder-copy">
            <span className="eyebrow eyebrow-light">Program Finder</span>
            <h2>
              Не знаете откъде{" "}
              <br />
              да започнете?
            </h2>
            <p>
              Отговорете на 4 кратки въпроса и ще ви покажем най-подходящия
              вариант.
            </p>
            <div className="finder-assurance">
              <ShieldCheck size={20} aria-hidden="true" />
              <span>
                <b>Без регистрация</b>
                <small>Резултат за около 30 секунди</small>
              </span>
            </div>
          </div>
          <ProgramFinder />
        </div>
      </section>

      {/* 5. Programs */}
      <section className="section programs-section" id="programs">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">Програмите</span>
            <h2>
              Програма според нивото.{" "}
              <br />
              <em>Не универсален курс.</em>
            </h2>
          </div>
          <div className="program-grid">
            {PROGRAMS.map((program) => (
              <article className="program-card" key={program.code}>
                <div className="program-media">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1180px) 50vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="program-body">
                  <div className="program-top">
                    <span className="program-code">{program.code}</span>
                    <span className="level-pill">{program.levelPill}</span>
                  </div>
                  <h3>{program.cardTitle}</h3>
                  <p>{program.shortDescription}</p>
                  <ul>
                    <li>
                      <Users size={14} aria-hidden="true" /> {program.age}
                    </li>
                    <li>
                      <Calendar size={14} aria-hidden="true" /> {program.format}
                    </li>
                    <li>
                      <MapPin size={14} aria-hidden="true" /> {program.location}
                    </li>
                  </ul>
                  <div className="program-price">
                    <small>Цена</small>
                    <b>{program.price}</b>
                  </div>
                  <Link className="text-action" href={program.href}>
                    Виж програмата <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Player Journey */}
      <section className="section journey-section" id="journey">
        <div className="journey-backdrop" aria-hidden="true">
          <Image
            src="/images/sections/journey-bg.svg"
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="shell journey-inner">
          <div className="section-heading centered">
            <span className="eyebrow">Player Journey</span>
            <h2>Пътят на шахматиста</h2>
            <p>
              Развитието е поредица от правилно подредени следващи ходове.
            </p>
          </div>
          <div className="journey-track">
            {[
              ["01", "Основи"],
              ["02", "Тактическо виждане"],
              ["03", "Стратегическо мислене"],
              ["04", "Анализ и самостоятелност"],
              ["05", "Турнирна подготовка"],
              ["06", "Състезателно развитие"],
            ].map(([num, label]) => (
              <div className="journey-item" key={num}>
                <span>{num}</span>
                <i />
                <h3>{label}</h3>
              </div>
            ))}
          </div>
          <div className="journey-note">
            <p>
              Нивото не се определя единствено от рейтинг. Треньорът оценява
              начина на мислене, познанията и реалните партии.
            </p>
            <a className="text-action" href="#method">
              Виж методиката <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. Method */}
      <section className="section method-section" id="method">
        <div className="shell method-grid">
          <div className="method-intro">
            <span className="eyebrow">Методика</span>
            <h2>
              Не просто урок.{" "}
              <br />
              <em>Система.</em>
            </h2>
            <p>Всяко занятие има място в по-голям план за развитие.</p>
            <div className="method-visual">
              <Image
                src="/images/sections/method-system.webp"
                alt="Структурирана шахматна тренировка в малка група в Think Move"
                fill
                sizes="(max-width: 900px) 100vw, 38vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div className="method-steps">
            <div>
              <span>01</span>
              <h3>Оценка</h3>
              <p>Разбираме текущото ниво.</p>
            </div>
            <div>
              <span>02</span>
              <h3>План</h3>
              <p>Определяме какво трябва да бъде подобрено.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Практика</h3>
              <p>Уроци, позиции, партии и упражнения.</p>
            </div>
            <div>
              <span>04</span>
              <h3>Обратна връзка</h3>
              <p>Какво вече работи и коя е следващата стъпка.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Parent Report */}
      <section className="section report-section">
        <div className="shell report-grid">
          <div className="report-copy">
            <span className="eyebrow">Видим напредък</span>
            <h2>
              Родителят трябва да знае <em>как</em> се развива детето.
            </h2>
            <p>
              Не само дали посещава занятията. Отчетът показва силните страни,
              фокуса за следващия период и конкретни препоръки.
            </p>
            <a className="button button-secondary" href="#method">
              Как измерваме развитието
            </a>
          </div>
          <div className="report-card">
            <div className="report-header">
              <div>
                <small>Примерен месечен отчет</small>
                <h3>Развитие · Ниво 2</h3>
              </div>
              <span>ДЕМО</span>
            </div>
            <div className="metric">
              <div>
                <span>Игра и стратегия</span>
                <b>72%</b>
              </div>
              <div className="metric-bar">
                <span style={{ width: "72%" }} />
              </div>
            </div>
            <div className="metric">
              <div>
                <span>Тактическо виждане</span>
                <b>81%</b>
              </div>
              <div className="metric-bar">
                <span style={{ width: "81%" }} />
              </div>
            </div>
            <div className="metric">
              <div>
                <span>Ендшпил</span>
                <b>58%</b>
              </div>
              <div className="metric-bar">
                <span style={{ width: "58%" }} />
              </div>
            </div>
            <div className="report-focus">
              <Target size={18} aria-hidden="true" />
              <div>
                <small>Следващ фокус</small>
                <b>Проверка на заплахите преди ход</b>
              </div>
            </div>
            <p className="fine-print">
              Илюстративен отчет. Не съдържа данни за реално дете.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Trainers (P0 FIX: Each trainer links to their own profile!) */}
      <section className="section trainers-section" id="trainers">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Екипът</span>
              <h2>
                Зад всяка програма{" "}
                <br />
                <em>стои човек.</em>
              </h2>
            </div>
            <p>
              Активни състезатели с проверими FIDE профили и ясен
              преподавателски подход.
            </p>
          </div>
          <div className="trainer-grid">
            {TRAINERS.map((trainer) => (
              <article className="trainer-card" key={trainer.slug}>
                <div className="trainer-image">
                  <Image
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="trainer-info">
                  <span className="level-pill">{trainer.title}</span>
                  <h3>{trainer.name}</h3>
                  <a href={trainer.fideUrl} target="_blank" rel="noreferrer">
                    <Award size={15} aria-hidden="true" /> FIDE ID{" "}
                    {trainer.fideId}
                  </a>
                  <p>{trainer.shortBio}</p>
                  <Link
                    className="text-action"
                    href={`/trenyori/${trainer.slug}`}
                  >
                    Виж профила <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Proof / Case study */}
      <section className="section proof-section">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">Реален контекст</span>
            <h2>Развитието има история.</h2>
          </div>
          <article className="case-study">
            <div className="case-title">
              <span>Примерна структура за реален случай</span>
              <h3>От първи турнир до по-уверена турнирна игра</h3>
            </div>
            <div className="case-step">
              <span>01</span>
              <div>
                <h4>Начално състояние</h4>
                <p>Познава правилата, но играе прибързано.</p>
              </div>
            </div>
            <div className="case-step">
              <span>02</span>
              <div>
                <h4>Работа</h4>
                <p>
                  Проверка на заплахи, анализ на собствени партии и практическа
                  подготовка.
                </p>
              </div>
            </div>
            <div className="case-step">
              <span>03</span>
              <div>
                <h4>Следваща стъпка</h4>
                <p>Работа върху ендшпил и управление на времето.</p>
              </div>
            </div>
            <p className="fine-print">
              Примерен път на развитие в програмите на Think Move.
            </p>
          </article>
        </div>
      </section>

      {/* 11. Booking section */}
      <section className="section booking-section">
        <div className="shell booking-grid">
          <div className="booking-copy">
            <span className="eyebrow eyebrow-light">Пробна оценка</span>
            <h2>Какво се случва на първата среща?</h2>
            <ol>
              <li>
                <span>01</span> Кратък разговор
              </li>
              <li>
                <span>02</span> Няколко позиции или партия
              </li>
              <li>
                <span>03</span> Наблюдаваме начина на мислене
              </li>
              <li>
                <span>04</span> Получавате препоръчана програма
              </li>
            </ol>
            <div className="booking-notes">
              <span>
                <Check size={15} aria-hidden="true" /> Не се изисква рейтинг
              </span>
              <span>
                <Check size={15} aria-hidden="true" /> Подходящо и за абсолютни
                начинаещи
              </span>
            </div>
          </div>
          <div className="booking-card">
            <h3>Намерете подходящ час</h3>
            <p>Разкажете ни накратко за ученика.</p>
            <BookingForm compact />
          </div>
        </div>
      </section>

      {/* 12. Interactive Schedule */}
      <ScheduleSection />

      {/* 13. Events */}
      <section className="section events-section" id="events">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Събития</span>
              <h2>
                Шахът не свършва{" "}
                <br />
                <em>след урока.</em>
              </h2>
            </div>
            <a className="text-action" href="#events">
              Всички събития <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="event-feature">
            <div className="event-image">
              <Image
                src="/images/gallery/event-thumb.webp"
                alt="Шахматно събитие на Think Move в Плевен"
                fill
                sizes="(max-width: 767px) 100vw, 48vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="event-content">
              <span className="level-pill">Открита тренировка</span>
              <h3>Практическа шахматна среща за деца</h3>
              <div className="event-meta">
                <span>
                  <Calendar size={15} aria-hidden="true" /> Датата предстои
                </span>
                <span>
                  <MapPin size={15} aria-hidden="true" /> Плевен
                </span>
                <span>
                  <Users size={15} aria-hidden="true" /> 7–14 г.
                </span>
              </div>
              <p>
                Запознаване с методиката, практическа задача и време за въпроси
                от родители.
              </p>
              <Link className="button button-primary" href="/probna-otsenka">
                Заяви интерес
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Testimonials */}
      <section className="section testimonials-section">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">Отзиви</span>
            <h2>Какво ценят семействата в Think Move</h2>
          </div>
          <div className="testimonial-grid">
            {[
              {
                quote:
                  "Ясна комуникация след занятията и конкретни насоки за работа у дома.",
                label: "Родител на ученик",
                meta: "Програма „Първи ходове“ · Плевен",
              },
              {
                quote:
                  "Детето очаква тренировките и вече мисли по-спокойно преди ход.",
                label: "Родител на ученик",
                meta: "Програма „Развитие“ · Плевен",
              },
              {
                quote:
                  "Структурата на заниманията помогна да разберем върху какво точно работим.",
                label: "Ученик в онлайн група",
                meta: "Онлайн обучение · България",
              },
            ].map((item) => (
              <blockquote key={item.meta}>
                <span>“</span>
                <p>{item.quote}</p>
                <footer>
                  <b>{item.label}</b>
                  <small>{item.meta}</small>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Resources / Blog + Interactive Chess Puzzle */}
      <section className="section resources-section" id="resources">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Knowledge Hub</span>
              <h2>Шахматът, обяснен разбираемо</h2>
            </div>
            <Link className="text-action" href="/blog">
              Всички ресурси <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="article-grid">
            {BLOG_ARTICLES.map((article) => (
              <article className="article-card" key={article.slug}>
                <Link className="article-image" href={`/blog/${article.slug}`}>
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </Link>
                <div>
                  <span>{article.category}</span>
                  <h3>
                    <Link href={`/blog/${article.slug}`}>
                      {article.cardTitle}
                    </Link>
                  </h3>
                  <Link
                    className="text-action"
                    href={`/blog/${article.slug}`}
                  >
                    Прочети статията <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <DailyPuzzle />
        </div>
      </section>

      {/* 16. FAQ */}
      <section className="section faq-section" id="faq">
        <div className="shell faq-grid">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2>
              Въпроси преди{" "}
              <br />
              първия ход
            </h2>
            <p>
              Не намирате отговора? Обадете се на{" "}
              <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phone}</a>.
            </p>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.q} open={idx === 0}>
                <summary>
                  {item.q}
                  <span>+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 17. Final CTA */}
      <section className="final-cta">
        <div className="shell final-cta-inner">
          <div className="final-mark" aria-hidden="true">
            e2 → e4
          </div>
          <span className="eyebrow eyebrow-light">
            Следващият правилен ход
          </span>
          <h2>
            Правилната програма започва{" "}
            <br />с правилната оценка.
          </h2>
          <p>
            Разкажете ни накратко за ученика. Ние ще помогнем да определим
            най-подходящата следваща стъпка.
          </p>
          <div className="button-row">
            <Link className="button button-primary" href="/probna-otsenka">
              Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a className="button button-on-dark" href="#finder">
              Намери програма
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
