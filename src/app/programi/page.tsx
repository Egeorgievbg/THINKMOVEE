import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ProgramFinder } from "@/components/ProgramFinder";

export const metadata: Metadata = {
  title: "Програми по шах",
  description:
    "Учебни пътеки по шах за начинаещи деца, средно ниво, състезателна подготовка и възрастни.",
};

export default function ProgramiPage() {
  return (
    <>
      <section className="index-hero">
        <div className="shell">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Начало</Link>
            <span>/</span>
            <b>Програми</b>
          </nav>
          <span className="eyebrow">Учебни пътеки</span>
          <h1>
            Не универсален курс.{" "}
            <br />
            <em>Правилна програма за нивото.</em>
          </h1>
          <p>
            Изберете посока или използвайте Program Finder, за да получите
            начална препоръка.
          </p>
        </div>
      </section>

      <section className="section" id="group">
        <div className="shell program-index-grid">
          <Link href="/programi/shah-za-deca/nachinaeshti">
            <span>START</span>
            <h2>Първи ходове</h2>
            <p>6–9 г. · начинаещи</p>
            <div>
              <Check size={15} aria-hidden="true" /> Оценка преди записване
            </div>
            <b>
              Разгледай <ArrowRight size={15} aria-hidden="true" />
            </b>
          </Link>

          <Link href="/programi/razvitie" id="build">
            <span>BUILD</span>
            <h2>Развитие</h2>
            <p>7–14 г. · средно ниво</p>
            <div>
              <Check size={15} aria-hidden="true" /> Оценка преди записване
            </div>
            <b>
              Разгледай <ArrowRight size={15} aria-hidden="true" />
            </b>
          </Link>

          <Link href="/programi/turnirna-podgotovka">
            <span>COMPETE</span>
            <h2>Състезателна подготовка</h2>
            <p>Напреднали · турнирна цел</p>
            <div>
              <Check size={15} aria-hidden="true" /> Оценка преди записване
            </div>
            <b>
              Разгледай <ArrowRight size={15} aria-hidden="true" />
            </b>
          </Link>

          <Link href="/programi/shah-za-vazrastni">
            <span>ADULT</span>
            <h2>Шах за възрастни</h2>
            <p>18+ г. · всички нива</p>
            <div>
              <Check size={15} aria-hidden="true" /> Оценка преди записване
            </div>
            <b>
              Разгледай <ArrowRight size={15} aria-hidden="true" />
            </b>
          </Link>
        </div>
      </section>

      <section className="section finder-section">
        <div className="shell finder-layout">
          <div className="finder-copy">
            <span className="eyebrow eyebrow-light">Program Finder</span>
            <h2>Коя програма е за вас?</h2>
            <p>Четири кратки въпроса, без регистрация.</p>
          </div>
          <ProgramFinder />
        </div>
      </section>
    </>
  );
}
