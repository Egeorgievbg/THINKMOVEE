import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, MapPin, Users } from "lucide-react";
import type { ProgramItem } from "@/lib/site-data";
import { SITE_CONFIG } from "@/lib/site-data";
import { JsonLd } from "@/components/JsonLd";

interface ProgramDetailViewProps {
  program: ProgramItem;
}

export function ProgramDetailView({ program }: ProgramDetailViewProps) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: program.title,
          description: program.heroDescription,
          provider: {
            "@type": "EducationalOrganization",
            name: SITE_CONFIG.legalName,
            sameAs: SITE_CONFIG.url,
          },
        }}
      />

      <section className="inner-hero">
        <div className="shell inner-hero-grid">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Начало</Link>
              <span>/</span>
              <Link href="/programi">Програми</Link>
              <span>/</span>
              <b>{program.title}</b>
            </nav>
            <span className="eyebrow">{program.eyebrow}</span>
            <h1>{program.title}</h1>
            <p>{program.heroDescription}</p>
            <div className="meta-row">
              {program.meta.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <Link className="button button-primary" href="/probna-otsenka">
              Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="inner-hero-image">
            <Image
              src={program.image}
              alt={program.imageAlt}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 44vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell program-detail-grid">
          <div>
            <span className="eyebrow">Подходящо за</span>
            <h2>Правилното начало според текущото ниво</h2>
            <ul className="check-list">
              {program.suitableFor.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="program-facts">
            <div>
              <Users size={18} aria-hidden="true" />
              <span>
                <small>Формат</small>
                <b>{program.facts.format}</b>
              </span>
            </div>
            <div>
              <Clock size={18} aria-hidden="true" />
              <span>
                <small>Ритъм</small>
                <b>{program.facts.rhythm}</b>
              </span>
            </div>
            <div>
              <MapPin size={18} aria-hidden="true" />
              <span>
                <small>Място</small>
                <b>{program.facts.location}</b>
              </span>
            </div>
            <div className="fact-price">
              <small>Цена</small>
              <strong>{program.facts.price}</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className="section outcomes-section">
        <div className="shell">
          <div className="section-heading">
            <span className="eyebrow">Какво ще научи ученикът</span>
            <h2>Умения, които се надграждат</h2>
          </div>
          <div className="outcomes-grid">
            {program.outcomes.map((outcome) => (
              <article key={outcome.number}>
                <span>{outcome.number}</span>
                <h3>{outcome.title}</h3>
                <p>{outcome.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact-method">
        <div className="shell">
          <div className="section-heading centered">
            <span className="eyebrow">Как протича</span>
            <h2>Оценка → план → практика → обратна връзка</h2>
            <p>
              Програмата се потвърждава след пробната оценка. Не използваме един
              и същ план за всички.
            </p>
          </div>
        </div>
      </section>

      <section className="inner-cta">
        <div className="shell">
          <div>
            <span className="eyebrow eyebrow-light">Следващ ход</span>
            <h2>Проверете дали тази програма е подходяща.</h2>
          </div>
          <Link className="button button-primary" href="/probna-otsenka">
            Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
