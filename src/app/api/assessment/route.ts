import { NextResponse } from "next/server";

interface AssessmentPayload {
  name?: string;
  student?: string;
  age?: string;
  level?: string;
  format?: string;
  contact?: string;
  notes?: string;
  website?: string; // Honeypot field
}

async function notifyLead(lead: {
  name: string;
  student: string;
  age: string;
  level: string;
  format: string;
  contact: string;
  notes: string;
  receivedAt: string;
}) {
  const tasks: Promise<unknown>[] = [];

  const summaryText = [
    "♟️ Ново запитване за пробна оценка — Think Move",
    `Име: ${lead.name}`,
    `За кого: ${lead.student}`,
    `Възраст: ${lead.age}`,
    `Ниво: ${lead.level}`,
    `Формат: ${lead.format}`,
    `Контакт: ${lead.contact}`,
    lead.notes ? `Бележка: ${lead.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  if (process.env.RESEND_API_KEY) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "Think Move <onboarding@resend.dev>",
          to: [process.env.LEAD_TO_EMAIL || "info@thinkmove.bg"],
          subject: `Пробна оценка: ${lead.name} (${lead.format})`,
          text: summaryText,
        }),
      })
    );
  }

  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    tasks.push(
      fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: process.env.TELEGRAM_CHAT_ID,
            text: summaryText,
          }),
        }
      )
    );
  }

  if (process.env.LEAD_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "thinkmove-web", ...lead }),
      })
    );
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AssessmentPayload;

    // Honeypot check: silently accept bots without sending notifications
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = body.name?.trim() || "";
    const contact = body.contact?.trim() || "";
    const notes = body.notes?.trim().slice(0, 500) || "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Моля, въведете валидно име." },
        { status: 400 }
      );
    }

    if (contact.length < 5) {
      return NextResponse.json(
        { error: "Моля, въведете валиден телефон или имейл." },
        { status: 400 }
      );
    }

    if (!body.student || !body.age || !body.level || !body.format) {
      return NextResponse.json(
        { error: "Моля, попълнете всички задължителни полета." },
        { status: 400 }
      );
    }

    await notifyLead({
      name,
      student: body.student,
      age: body.age,
      level: body.level,
      format: body.format,
      contact,
      notes,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Невалидна заявка. Опитайте отново." },
      { status: 400 }
    );
  }
}
