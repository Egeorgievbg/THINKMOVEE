"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export function SiteFooter() {
  const [consentOpen, setConsentOpen] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-grid shell">
        <div className="footer-intro">
          <Link className="brand brand-light" href="/">
            <span className="brand-mark">
              <span>TM</span>
            </span>
            <span>
              THINK <b>MOVE</b>
            </span>
          </Link>
          <p>
            Модерна шахматна академия с ясна система за развитие на всеки ученик.
          </p>
          <div className="socials">
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Think Move във Facebook"
            >
              f
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Think Move в Instagram"
            >
              ig
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Обучение</h3>
          <Link href="/programi/shah-za-deca/nachinaeshti">Деца</Link>
          <Link href="/programi/shah-za-vazrastni">Възрастни</Link>
          <Link href="/online">Онлайн</Link>
          <Link href="/programi/turnirna-podgotovka">Индивидуално</Link>
          <Link href="/programi#group">Групово</Link>
          <Link href="/programi/turnirna-podgotovka">Турнирна подготовка</Link>
        </div>

        <div className="footer-column">
          <h3>Академия</h3>
          <Link href="/#method">Методика</Link>
          <Link href="/#trainers">Треньори</Link>
          <Link href="/tseni">Цени</Link>
          <Link href="/#schedule">График</Link>
          <Link href="/lokatsii/pleven">Плевен</Link>
          <Link href="/#journey">Развитие</Link>
        </div>

        <div className="footer-column">
          <h3>Ресурси</h3>
          <Link href="/blog">Блог</Link>
          <Link href="/#resources">Шах задачи</Link>
          <Link href="/#events">Турнири</Link>
          <Link href="/#events">Лагери</Link>
          <Link href="/#faq">FAQ</Link>
        </div>

        <div className="footer-column footer-contact">
          <h3>Контакти</h3>
          <a href={SITE_CONFIG.phoneHref}>
            <Phone size={15} aria-hidden="true" /> {SITE_CONFIG.phone}
          </a>
          <a href={SITE_CONFIG.emailHref}>
            <Mail size={15} aria-hidden="true" /> {SITE_CONFIG.email}
          </a>
          <Link href="/lokatsii/pleven">
            <MapPin size={15} aria-hidden="true" /> {SITE_CONFIG.address}
          </Link>
        </div>
      </div>

      <div className="footer-bottom shell">
        <span>© {new Date().getFullYear()} Think Move</span>
        <div>
          <Link href="/privacy">Поверителност</Link>
          <Link href="/cookies">Бисквитки</Link>
          <Link href="/terms">Условия</Link>
          <button type="button" onClick={() => setConsentOpen((prev) => !prev)}>
            Настройки за съгласие
          </button>
        </div>
      </div>

      {consentOpen && (
        <div
          className="shell"
          style={{
            paddingBottom: "24px",
            fontSize: "0.875rem",
            color: "rgba(255,253,248,0.82)",
          }}
          role="status"
        >
          Използваме само технически необходими бисквитки. Аналитични и
          маркетингови бисквитки не се активират без изрично съгласие.{" "}
          <button
            type="button"
            onClick={() => setConsentOpen(false)}
            style={{
              textDecoration: "underline",
              color: "#8fb9a8",
              marginLeft: "8px",
            }}
          >
            Затвори
          </button>
        </div>
      )}
    </footer>
  );
}
