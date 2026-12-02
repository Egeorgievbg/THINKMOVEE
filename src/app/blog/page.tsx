import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BLOG_ARTICLES } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Блог и ресурси по шах",
  description:
    "Практически статии за родители, млади шахматисти и турнирна подготовка от треньорите на Think Move.",
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="index-hero">
        <div className="shell">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Начало</Link>
            <span>/</span>
            <b>Ресурси</b>
          </nav>
          <span className="eyebrow">Knowledge Hub</span>
          <h1>
            Шахматът,{" "}
            <br />
            <em>обяснен разбираемо.</em>
          </h1>
          <p>
            Практически насоки за родители, начинаещи и състезатели от
            треньорите на Think Move.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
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
                  <p style={{ margin: "0 0 12px", color: "var(--muted)", fontSize: "0.92rem" }}>
                    {article.readTime} · {article.author}
                  </p>
                  <Link className="text-action" href={`/blog/${article.slug}`}>
                    Прочети статията <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
