"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { SCHEDULE_ITEMS } from "@/lib/site-data";

export function ScheduleSection() {
  const [filter, setFilter] = useState<"all" | "pleven" | "online">("all");

  const items =
    filter === "all"
      ? SCHEDULE_ITEMS
      : SCHEDULE_ITEMS.filter((item) => item.format === filter);

  return (
    <section className="section schedule-section" id="schedule">
      <div className="shell">
        <div className="section-heading split-heading">
          <div>
            <span className="eyebrow">График</span>
            <h2>Намерете удобен формат</h2>
          </div>
          <div className="tab-static" role="tablist" aria-label="Филтър по формат">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={filter === "all" ? "is-active" : ""}
              onClick={() => setFilter("all")}
            >
              Всички
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "pleven"}
              className={filter === "pleven" ? "is-active" : ""}
              onClick={() => setFilter("pleven")}
            >
              Плевен
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "online"}
              className={filter === "online" ? "is-active" : ""}
              onClick={() => setFilter("online")}
            >
              Онлайн
            </button>
          </div>
        </div>

        <div className="schedule-grid">
          {items.map((item) => (
            <article className="schedule-card" key={item.id}>
              <div className="schedule-media">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="schedule-badge">
                  <span className="status-dot" /> {item.status}
                </span>
              </div>
              <div className="schedule-body">
                <h3>{item.title}</h3>
                <p>
                  <Calendar size={15} aria-hidden="true" /> {item.days}
                </p>
                <p>
                  <Clock size={15} aria-hidden="true" /> <b>{item.time}</b>
                </p>
                <Link className="text-action" href="/probna-otsenka">
                  Провери възможностите <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="fine-print schedule-disclaimer">
          Свободните места и точните часове се потвърждават при записване след
          пробната оценка.
        </p>
      </div>
    </section>
  );
}
