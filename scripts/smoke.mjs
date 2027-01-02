// CI smoke test: each page loads, renders its key elements, and logs no
// console errors.
//
//   node scripts/smoke.mjs [baseURL]
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
// Projects visitors can try, each with its live address.
const tryIt = {
  "co-op-radar-canada": "https://co-op-radar-canada.vercel.app",
  "ttc-delay-pulse": "https://ttc-delay-pulse.vercel.app",
  "student-cost-map-canada": "https://student-cost-map-canada.vercel.app",
  "scamcheck-canada": "https://scamcheck-canada.vercel.app",
};

const checks = [
  {
    path: "/",
    selectors: [
      "h1",
      "#work",
      "#contact",
      "nav",
      ...Object.values(tryIt).map((url) => `[data-try-it] a[href='${url}']`),
    ],
  },
  ...Object.entries(tryIt).map(([slug, url]) => ({
    path: `/work/${slug}`,
    selectors: ["h1", "article", `article a[href='${url}']`],
  })),
  {
    path: "/work/email-ab-test",
    selectors: [
      "h1",
      "article",
      "article img[alt^='Power BI page']:visible",
      "article a[href='https://github.com/suryalionael/email-ab-test-case-study']",
    ],
  },
  ...Object.entries({
    "f1-race-replay": "https://f1-replay-lionael.vercel.app",
    "retail-sales-etl-pipeline": "https://retail-etl-lionael.vercel.app",
    "beyond-gdp": "https://beyond-gdp-lionael.vercel.app",
    "churn-model-check": "https://churn-model-lionael.vercel.app",
  }).map(([slug, url]) => ({
    path: `/work/${slug}`,
    selectors: ["h1", "article", "article img:visible", `article a[href='${url}']`],
  })),
  { path: "/resume", selectors: ["h1", "a[href$='.pdf']"] },
  { path: "/work/kawan", selectors: ["h1", "article", "article img[alt^='Three Kawan phone screens']:visible"] },
  { path: "/work/teamwell", selectors: ["h1", "article", "nav"] },
  { path: "/work/receipts", selectors: ["h1", "article", "article img[alt^='Receipts page']:visible", "article a[href='https://receipts-lionael.vercel.app']"] },
];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
let failed = false;

for (const check of checks) {
  let pageFailed = false;
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const url = msg.location()?.url ?? "";
    // The Vercel Analytics script only exists on Vercel deployments.
    if (url.includes("/_vercel/")) return;
    errors.push(`${msg.text()} (${url})`);
  });
  page.on("pageerror", (err) => errors.push(String(err)));

  const res = await page.goto(`${base}${check.path}`, { waitUntil: "networkidle" });
  if (!res?.ok()) {
    console.error(`FAIL ${check.path}: HTTP ${res?.status() ?? "no response"}`);
    pageFailed = true;
  }
  for (const selector of check.selectors) {
    const visible = await page
      .locator(selector)
      .first()
      .isVisible()
      .catch(() => false);
    if (!visible) {
      console.error(`FAIL ${check.path}: "${selector}" not visible`);
      pageFailed = true;
    }
  }
  // Ignore third-party noise; fail on anything from our own origin.
  const own = errors.filter((e) => !/analytics|third-party/i.test(e));
  if (own.length) {
    console.error(`FAIL ${check.path}: console errors:\n  ${own.join("\n  ")}`);
    pageFailed = true;
  }
  if (pageFailed) failed = true;
  else console.log(`ok ${check.path}`);
  await page.close();
}

await browser.close();
process.exit(failed ? 1 : 0);
