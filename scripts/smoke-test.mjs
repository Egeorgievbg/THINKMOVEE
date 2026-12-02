import { spawn } from "node:child_process";

const PORT = 4017;
const BASE = `http://127.0.0.1:${PORT}`;

const ROUTES = [
  "/",
  "/programi",
  "/programi/shah-za-deca/nachinaeshti",
  "/programi/razvitie",
  "/programi/turnirna-podgotovka",
  "/programi/shah-za-vazrastni",
  "/online",
  "/tseni",
  "/lokatsii/pleven",
  "/probna-otsenka",
  "/trenyori/dario-dereshki",
  "/trenyori/mihail-gigov",
  "/blog",
  "/blog/koga-da-zapochne-dete-shah",
  "/blog/kak-da-analizirame-partii",
  "/blog/podgotovka-za-parvi-turnir",
  "/privacy",
  "/cookies",
  "/terms",
];

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Server did not start in time");
}

async function run() {
  const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "pipe",
  });

  try {
    await waitForServer();
    let failed = 0;

    for (const route of ROUTES) {
      const res = await fetch(`${BASE}${route}`);
      const html = await res.text();
      const hasTitle = /<title>[^<]+<\/title>/.test(html);
      const imgs = html.match(/<img[^>]+>/g) || [];
      const badAlts = imgs.filter(
        (tag) => !/alt="[^"]+"/.test(tag) || /alt=""/.test(tag)
      );

      if (res.status !== 200 || !hasTitle || badAlts.length > 0) {
        console.error(
          `FAIL ${route}: status=${res.status} hasTitle=${hasTitle} badAlts=${badAlts.length}`
        );
        failed++;
      } else {
        console.log(`PASS ${route} (200, imgs=${imgs.length})`);
      }
    }

    // Check sitemap, robots, opengraph-image
    for (const special of ["/sitemap.xml", "/robots.txt", "/opengraph-image"]) {
      const res = await fetch(`${BASE}${special}`);
      if (res.status !== 200) {
        console.error(`FAIL ${special}: status=${res.status}`);
        failed++;
      } else {
        console.log(`PASS ${special} (200, ${res.headers.get("content-type")})`);
      }
    }

    // Check POST /api/assessment validation (400 on bad input, 200 on valid input)
    const badRes = await fetch(`${BASE}/api/assessment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "A", contact: "1" }),
    });
    if (badRes.status !== 400) {
      console.error(`FAIL POST /api/assessment bad input: expected 400 got ${badRes.status}`);
      failed++;
    } else {
      console.log("PASS POST /api/assessment (400 on invalid input)");
    }

    const okRes = await fetch(`${BASE}/api/assessment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Иван Петров",
        student: "За детето ми",
        age: "6–8 г.",
        level: "Абсолютен начинаещ",
        format: "Плевен",
        contact: "0888123456",
        notes: "След 17:30",
      }),
    });
    if (okRes.status !== 200) {
      console.error(`FAIL POST /api/assessment valid input: expected 200 got ${okRes.status}`);
      failed++;
    } else {
      console.log("PASS POST /api/assessment (200 on valid input)");
    }

    if (failed > 0) {
      server.kill("SIGTERM");
      process.exit(1);
    } else {
      console.log(`\nALL ${ROUTES.length + 5} SMOKE CHECKS PASSED!`);
      server.kill("SIGTERM");
      process.exit(0);
    }
  } finally {
    server.kill("SIGTERM");
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
