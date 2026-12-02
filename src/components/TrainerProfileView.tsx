import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Check } from "lucide-react";
import type { TrainerItem } from "@/lib/site-data";
import { SITE_CONFIG } from "@/lib/site-data";
import { JsonLd } from "@/components/JsonLd";

interface TrainerProfileViewProps {
  trainer: TrainerItem;
}

export function TrainerProfileView({ trainer }: TrainerProfileViewProps) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: trainer.name,
          jobTitle: `${trainer.title}, треньор по шах`,
          sameAs: [trainer.fideUrl],
          worksFor: {
            "@type": "EducationalOrganization",
            name: SITE_CONFIG.legalName,
            url: SITE_CONFIG.url,
          },
        }}
      />

      <section className="trainer-hero">
        <div className="shell trainer-hero-grid">
          <div className="trainer-profile-image">
            <Image
              src={trainer.image}
              alt={trainer.imageAlt}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 42vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Начало</Link>
              <span>/</span>
              <Link href="/#trainers">Треньори</Link>
              <span>/</span>
              <b>{trainer.name}</b>
            </nav>
            <span className="eyebrow">{trainer.eyebrow}</span>
            <h1>{trainer.name}</h1>
            <a
              className="fide-link"
              href={trainer.fideUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Award size={16} aria-hidden="true" /> FIDE ID {trainer.fideId} ·
              проверим профил
            </a>
            <p>{trainer.heroBio}</p>
            <Link className="button button-primary" href="/probna-otsenka">
              Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell bio-grid">
          <div>
            <span className="eyebrow">Как преподавам</span>
            <h2>{trainer.philosophyHeading}</h2>
            <p>{trainer.philosophyBody}</p>
          </div>
          <div className="specialties">
            <h3>Специализации</h3>
            {trainer.specialties.map((spec) => (
              <span key={spec}>
                <Check size={15} aria-hidden="true" /> {spec}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-cta">
        <div className="shell">
          <div>
            <span className="eyebrow eyebrow-light">
              Подходящ треньор и програма
            </span>
            <h2>Започнете с оценка на нивото.</h2>
          </div>
          <Link className="button button-primary" href="/probna-otsenka">
            Запази час <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
