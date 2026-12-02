import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Политика за поверителност",
  description: "Политика за поверителност и защита на личните данни на Think Move.",
};

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Начало</Link>
          <span>/</span>
          <b>Политика за поверителност</b>
        </nav>
        <span className="eyebrow">Правна информация</span>
        <h1>Политика за поверителност</h1>
        <div className="legal-content">
          <h2>Какви данни обработваме</h2>
          <p>
            Данни за контакт и информация, която доброволно предоставяте при
            запитване за обучение.
          </p>
          <h2>За какво ги използваме</h2>
          <p>
            Само за отговор на запитването, организация на пробна оценка и
            изпълнение на заявена услуга.
          </p>
          <h2>Вашите права</h2>
          <p>
            Можете да поискате информация, корекция или изтриване чрез{" "}
            <a href={SITE_CONFIG.emailHref}>{SITE_CONFIG.email}</a>.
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
