"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" aria-label="Think Move — начало" href="/">
          <span className="brand-mark" aria-hidden="true">
            <span>TM</span>
          </span>
          <span>
            THINK <b>MOVE</b>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Основна навигация">
          <div className="mega-trigger">
            <Link href="/programi">
              Програми <ChevronDown size={15} aria-hidden="true" />
            </Link>
            <div className="mega-menu">
              <div>
                <p className="menu-label">По възраст</p>
                <Link href="/programi/shah-za-deca/nachinaeshti">Деца</Link>
                <Link href="/programi/razvitie">Тийнейджъри</Link>
                <Link href="/programi/shah-za-vazrastni">Възрастни</Link>
              </div>
              <div>
                <p className="menu-label">По ниво</p>
                <Link href="/programi/shah-za-deca/nachinaeshti">Начинаещи</Link>
                <Link href="/programi/razvitie">Средно ниво</Link>
                <Link href="/programi/turnirna-podgotovka">Напреднали</Link>
                <Link href="/programi/turnirna-podgotovka">
                  Турнирна подготовка
                </Link>
              </div>
              <div>
                <p className="menu-label">По формат</p>
                <Link href="/online">Онлайн</Link>
                <Link href="/lokatsii/pleven">Присъствено в Плевен</Link>
                <Link href="/programi#group">Групово</Link>
                <Link href="/programi/turnirna-podgotovka">Индивидуално</Link>
              </div>
              <Link className="mega-help" href="/#finder">
                <span>Не знаете кое е подходящо?</span>
                <b>
                  Намерете програма за 30 секунди{" "}
                  <ArrowRight size={14} aria-hidden="true" />
                </b>
              </Link>
            </div>
          </div>

          <Link href="/programi/shah-za-deca/nachinaeshti">За деца</Link>
          <Link href="/programi/shah-za-vazrastni">За възрастни</Link>
          <Link href="/online">Онлайн</Link>
          <Link href="/#trainers">Треньори</Link>
          <Link href="/#events">Събития</Link>
          <Link href="/blog">Ресурси</Link>
        </nav>

        <div className="header-actions">
          <Link className="price-link" href="/tseni">
            Цени
          </Link>
          <Link className="button button-primary button-small" href="/probna-otsenka">
            Пробна оценка
          </Link>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Затвори менюто" : "Отвори менюто"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <div
        className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        id="mobile-navigation"
      >
        <nav aria-label="Мобилна навигация">
          <Link href="/programi" onClick={() => setMobileOpen(false)}>
            Програми
          </Link>
          <Link
            href="/programi/shah-za-deca/nachinaeshti"
            onClick={() => setMobileOpen(false)}
          >
            За деца
          </Link>
          <Link
            href="/programi/shah-za-vazrastni"
            onClick={() => setMobileOpen(false)}
          >
            За възрастни
          </Link>
          <Link href="/online" onClick={() => setMobileOpen(false)}>
            Онлайн
          </Link>
          <Link href="/#trainers" onClick={() => setMobileOpen(false)}>
            Треньори
          </Link>
          <Link href="/#events" onClick={() => setMobileOpen(false)}>
            Събития
          </Link>
          <Link href="/blog" onClick={() => setMobileOpen(false)}>
            Ресурси
          </Link>
          <Link href="/tseni" onClick={() => setMobileOpen(false)}>
            Цени
          </Link>
          <Link
            className="button button-primary"
            href="/probna-otsenka"
            onClick={() => setMobileOpen(false)}
          >
            Запази пробна оценка
          </Link>
        </nav>
      </div>
    </header>
  );
}
