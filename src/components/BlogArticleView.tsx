import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Clock } from "lucide-react";
import type { BlogArticle } from "@/lib/site-data";

interface BlogArticleViewProps {
  article: BlogArticle;
}

export function BlogArticleView({ article }: BlogArticleViewProps) {
  return (
    <article>
      <header className="article-hero">
        <div className="shell article-hero-grid">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Начало</Link>
              <span>/</span>
              <Link href="/blog">Ресурси</Link>
              <span>/</span>
              <b>{article.category}</b>
            </nav>
            <span className="eyebrow">{article.category}</span>
            <h1>{article.title}</h1>
            <p className="answer-first">{article.answerFirst}</p>
            <div className="article-meta">
              <span>
                <Clock size={15} aria-hidden="true" /> {article.readTime}
              </span>
              <span>Актуализирано: {article.updatedAt}</span>
            </div>
          </div>
          <div className="article-hero-image">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 44vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </header>

      <div className="shell article-layout">
        <aside>
          <b>В статията</b>
          {article.toc.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </aside>

        <div className="article-content">
          <div className="author-card">
            <Award size={20} aria-hidden="true" />
            <div>
              <b>Автор: {article.author}</b>
              <span>{article.authorRole}</span>
            </div>
          </div>

          {article.sections.map((sec) => (
            <div key={sec.id}>
              <h2 id={sec.id}>{sec.heading}</h2>
              {sec.paragraphs?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.subsections?.map((sub) => (
                <div key={sub.title}>
                  <h3>{sub.title}</h3>
                  <p>{sub.body}</p>
                </div>
              ))}
            </div>
          ))}

          <div className="article-cta">
            <h3>Проверете подходящото начало</h3>
            <p>Оценка на нивото и препоръка за програма.</p>
            <Link className="button button-primary" href="/probna-otsenka">
              Запази пробна оценка <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
