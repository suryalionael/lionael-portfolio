export type ArchNode = {
  id: string;
  label: string;
  tech: string;
  detail: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Fill the row on larger screens, for dashboards with small text. */
  wide?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  group?: string;
  discipline: Discipline;
  year: string;
  live: boolean;
  featured?: boolean;
  /** Shown in the "Try them yourself" row, with its live link up front. */
  tryIt?: boolean;
  summary: string;
  tags: string[];
  links: { github?: string; demo?: string; dashboard?: string };
  /** Show the GitHub link on the case study. Off by default. */
  showCode?: boolean;
  metrics: { value: string; label: string }[];
  architecture: { nodes: ArchNode[]; foundation: string[] };
  sections: { heading: string; body: string[] }[];
  images?: ProjectImage[];
  /** Card visual: the first image (default) or the architecture outline. */
  thumb?: "image" | "architecture";
};

export const disciplines = [
  "Data Engineering",
  "Data Science & ML",
  "Full Stack",
  "Automation",
  "Research & Simulation",
] as const;

export type Discipline = (typeof disciplines)[number];

export const projects: Project[] = [
  {
    slug: "kawan",
    title: "Kawan",
    category: "Personal AI assistant",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    summary:
      "Most assistants wait for you to ask. Kawan reads my calendar and email, messages my phone when something matters, and never adds an event or saves a draft until I tap Approve.",
    tags: ["Python", "Qwen3.5 fine-tuning", "FastAPI", "Azure", "Next.js", "MCP"],
    // The code is private, and the app holds one person's calendar and email.
    links: {},
    metrics: [
      { value: "15 of 17", label: "important test items caught after fine-tuning, up from 3" },
      { value: "657", label: "of my own emails and events labelled by me" },
      { value: "0 of 10", label: "made-up attacks fooled the sorting model" },
    ],
    architecture: {
      nodes: [
        {
          id: "sources",
          label: "Calendar and email",
          tech: "Google Apps Script",
          detail:
            "Small scripts in my own Google account send new events and emails to the API. Emails are treated as data, never as instructions.",
        },
        {
          id: "sort",
          label: "Rules, then a small model",
          tech: "Qwen3.5-4B · llama.cpp",
          detail:
            "Plain rules decide the clear cases. A 4-billion-parameter open model, fine-tuned on my own labels, sorts the rest into interrupt me, morning message or ignore. It runs on a processor inside the job, so no graphics card is needed.",
        },
        {
          id: "checkin",
          label: "Check-ins",
          tech: "Azure Container Apps",
          detail:
            "A job runs three times a day, sends at most one message each time and then stops, so it costs nothing while idle. A second small job sends the reminders I asked for within about five minutes of their time.",
        },
        {
          id: "chat",
          label: "Chat and reminders",
          tech: "GPT-4.1 mini · Azure",
          detail:
            "A larger model answers questions about my week. Code checks what it asks for, sets the reminders and writes the confirmation, so the model can't claim to have done something it didn't.",
        },
        {
          id: "app",
          label: "Phone app",
          tech: "Next.js · Web Push",
          detail:
            "An installable app with Today, Chat and Approvals. Adding an event or saving an email draft waits for my tap, works once and expires after 24 hours.",
        },
      ],
      foundation: [
        "560 passing Python tests",
        "locked test set",
        "no passwords for storage",
        "every design decision written down",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "An interview invitation and a newsletter arrive looking much the same. Checking everything takes time, and an assistant that interrupts for everything is no better than the inbox.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted an assistant that messages me first but asks before it acts. Kawan means friend in Indonesian. I also wanted to find out whether a small model, trained on one person's choices, could decide what is worth an interruption.",
        ],
      },
      {
        heading: "The value",
        body: [
          "I labelled 657 of my own emails and events and locked 139 of them away as a test. Before fine-tuning, the model caught 3 of the 17 important ones. Afterwards it caught 15, and false alarms fell from 17 to 6 of 122.",
          "It has been online since December 26, 2026. Each morning it sends one message with the day's plans, overlaps and coming deadlines. If I ask for a reminder in chat, it arrives as a phone notification.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "A much simpler classifier caught 12 of the 17 with fewer false alarms, 1 instead of 6. With so few important items, that is too close to call. I kept the fine-tuned model because it hid 2 important items completely where the simple one hid 5.",
          "Chat once promised me reminders that Kawan had no way to send. Now code does the work and writes the confirmation. Testing that fix showed a fake scam email could still talk the model into setting a reminder, so code blocks that too.",
          "It is built for one person, so there is no public version to try. The screenshots use made-up data, and neither my labels nor the trained model are shared.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/kawan.png",
        alt: "Three Kawan phone screens: the day's plans as a batik pattern, a chat that sets two reminders, and an email draft waiting for approval",
        caption: "Today, Chat and Approvals, shown with made-up data",
        width: 1440,
        height: 900,
        wide: true,
      },
    ],
  },
  {
    slug: "nutrition-priority-index",
    title: "Nutrition Priority Index",
    category: "Policy analytics",
    group: "Featured Systems",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    featured: true,
    summary:
      "Indonesia has 38 provinces, one budget and a hard question: who goes first? A ranking policymakers can defend, because every number traces to a government source and was tested before it was published.",
    tags: ["Python", "GeoPandas", "PySAL", "Streamlit", "pytest"],
    links: {
      github: "https://github.com/suryalionael/nutrition-analytics-indonesia",
      dashboard: "https://nutrition-analytics-indonesia.vercel.app",
    },
    metrics: [
      { value: "67", label: "passing tests" },
      { value: "0.74", label: "outcome correlation (Spearman)" },
      { value: "38/38", label: "provinces covered" },
    ],
    architecture: {
      nodes: [
        {
          id: "sources",
          label: "Government sources",
          tech: "BPS · Kemenkes · BIG",
          detail:
            "Seven datasets from Statistics Indonesia's WebAPI, health-ministry exports, and official province boundaries. Every file is traceable to a real government source — zero synthetic values anywhere in the pipeline.",
        },
        {
          id: "ingest",
          label: "Ingestion & validation",
          tech: "Python · pandas",
          detail:
            "Scripted ingestion with provenance — source URLs, publication dates, checksums — generated from real runs, never hand-written. Publication gaps (two series cover 34 of 38 provinces) are surfaced and documented, not patched over.",
        },
        {
          id: "index",
          label: "Priority index engine",
          tech: "weighted index · PCA benchmark",
          detail:
            "Combines socioeconomic vulnerability and education access into one ranking. The vulnerability input was decided empirically: a single expenditure indicator beat a PCA composite in head-to-head validation and was promoted. Stunting stays outcome context, never a weighted input.",
        },
        {
          id: "spatial",
          label: "Spatial statistics",
          tech: "Moran's I · LISA",
          detail:
            "Global Moran's I of 0.622 (p = 0.001) confirms need clusters geographically. LISA finds six significant local clusters, including one contiguous high-high cluster spanning the Papua region.",
        },
        {
          id: "dashboard",
          label: "Public dashboard",
          tech: "Streamlit",
          detail:
            "A six-page dashboard where a policymaker — or a skeptical analyst — can explore rankings, maps, and the full methodology, then audit every decision end to end. Deployed and public.",
        },
      ],
      foundation: [
        "pytest — 67 tests",
        "GitHub Actions CI",
        "every methodology decision documented",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Indonesia funds child-nutrition programs, including the national school-feeding program Makan Bergizi Gratis, across 38 provinces with very different needs and a limited budget. Deciding which provinces come first is a judgment call, and a ranking nobody can audit is one nobody can defend in front of a minister or a skeptical analyst.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted the ranking to survive that scrutiny, so the rules were fixed from the start: real government data only, every methodological choice tested against an alternative, every limitation written in plain language.",
          "That is also why the simpler method won. A single expenditure indicator predicted outcomes slightly better than a PCA composite (r = 0.74 vs 0.72) and can be explained in one sentence, so it was promoted and PCA stayed as a documented benchmark.",
        ],
      },
      {
        heading: "The value",
        body: [
          "A decision-support dashboard where the ranking, the map and the full methodology sit side by side. It surfaces a 2.5× gap in mean priority between Eastern and Western Indonesia and a contiguous high-need cluster across Papua: findings a funding allocation can act on.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The outcome correlation is 0.74 across all 38 provinces and 0.67 with partial-coverage provinces excluded; both are reported. Stunting is shown as context and never used as an input, so the index is not validated against the thing it was built from.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-nutrition.png",
        alt: "Live Nutrition Priority Index dashboard with province map and ranking",
        caption: "Live dashboard — priority map, ranking, and validation against measured stunting",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/nutrition-home.png",
        alt: "Nutrition Priority Index dashboard home page with national overview",
        caption: "Live six-page dashboard — overview, priority map, and ranking explorer",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/nutrition-map.png",
        alt: "Choropleth map of Indonesia showing provincial nutrition priority tiers",
        caption: "Live six-page dashboard — overview, priority map, and ranking explorer",
        width: 1440,
        height: 1000,
      },
      {
        src: "/projects/nutrition-ranking.png",
        alt: "Ranking explorer table listing provinces by Nutrition Priority Index score",
        caption: "Live six-page dashboard — overview, priority map, and ranking explorer",
        width: 1440,
        height: 1200,
      },
    ],
  },
  {
    slug: "sakti-21",
    title: "Sakti 21",
    category: "Payroll SaaS",
    group: "Featured Systems",
    discipline: "Full Stack",
    year: "2026",
    live: true,
    featured: true,
    // Source and screens are private while clients use it.
    thumb: "architecture",
    summary:
      "Withholding income tax correctly every month, for many companies, while the rules keep changing. Sakti 21 does it for 64 companies from one system, and can explain any past payslip.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Playwright"],
    links: {
      github:
        "https://github.com/suryalionael/Lionael-Surya/tree/main/software-products/sakti21",
    },
    metrics: [
      { value: "64", label: "companies served in production" },
      { value: "2", label: "tax methods — TER and Pasal 17" },
      { value: "Gross / Up", label: "employee- or company-borne tax" },
    ],
    architecture: {
      nodes: [
        {
          id: "import",
          label: "CSV import",
          tech: "schema + referential checks",
          detail:
            "Employees and monthly payroll inputs arrive in bulk as CSV. Each file is validated against a schema and checked for referential integrity before anything is written.",
        },
        {
          id: "tenancy",
          label: "Multi-tenant data",
          tech: "Prisma · row-level isolation",
          detail:
            "Every company is a tenant root with its own branches, employees, payroll periods, and users. Isolation is enforced at the row level through Prisma middleware rather than filtered in the UI.",
        },
        {
          id: "reference",
          label: "Tax reference data",
          tech: "versioned · effective-dated",
          detail:
            "PTKP allowances, TER monthly rates, and Pasal 17 brackets are stored as effective-dated database rows, not hardcoded — regulations change, and old calculations must stay reproducible.",
        },
        {
          id: "engine",
          label: "PPh 21 engine",
          tech: "TER Jan–Nov · Pasal 17 Dec",
          detail:
            "January to November uses the TER effective-rate lookup; December and terminations use progressive Pasal 17 brackets on annual income and reconcile against tax already withheld. Gross and Gross Up modes decide who bears the tax.",
        },
        {
          id: "output",
          label: "Reports & payslips",
          tech: "CSV export · PDF",
          detail:
            "Monthly and annual reports per company with CSV export, plus payslips on screen and as server-generated PDFs rendered with Playwright.",
        },
      ],
      foundation: [
        "NextAuth with company-scoped roles",
        "audit trail tied to the tax-rate version used",
        "architecture decisions recorded as ADRs",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Payroll providers calculate monthly PPh 21 withholding for many client companies under regulations that keep changing. In spreadsheets that is slow and error-prone, and once a rate changes nobody can say how an earlier payslip was worked out. Mistakes land on employees and on the companies that employ them.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "It started as a Glide app. The rebuild was about earning trust with other people's payroll: real authentication, isolation between companies at the row level, and tax rules stored with effective dates so a March payslip can still be explained in December.",
        ],
      },
      {
        heading: "The value",
        body: [
          "64 companies run their monthly payroll from one shared instance. Staff import payroll in bulk, get the right withholding under either tax method, and hand out payslips as PDFs. When a rate changes it is a new dated row, not a rewrite, and every stored calculation records the version it used.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The source repository is private while clients use it. The architecture and tax-engine design are documented publicly.",
        ],
      },
    ],
  },
  {
    slug: "streaming-clickstream-pipeline",
    title: "Streaming Clickstream Pipeline",
    category: "Real-time data",
    group: "Featured Systems",
    discipline: "Data Engineering",
    year: "2026",
    live: false,
    featured: true,
    summary:
      "Batch reports answer yesterday's questions. This pipeline shows what shoppers do on a store within a minute, and keeps counting correctly when things crash or restart.",
    tags: ["Kafka", "Spark", "Delta Lake", "DuckDB", "Docker"],
    links: {
      github: "https://github.com/suryalionael/streaming-clickstream-pipeline",
    },
    metrics: [
      { value: "~50/s", label: "events ingested" },
      { value: "10 s", label: "micro-batch cadence" },
      { value: "7", label: "services, one command" },
    ],
    architecture: {
      nodes: [
        {
          id: "generator",
          label: "Event generator",
          tech: "Python",
          detail:
            "Synthesizes ~50 clickstream events per second — page views, searches, cart actions, purchases — including deliberately invalid messages to exercise the dead-letter path.",
        },
        {
          id: "kafka",
          label: "Kafka",
          tech: "6 partitions",
          detail:
            "Durable, partitioned, replayable event log with an idempotent producer. Unparseable messages are captured in a dead-letter queue with failure metadata for offline reprocessing.",
        },
        {
          id: "spark",
          label: "Spark Structured Streaming",
          tech: "event time · watermarks",
          detail:
            "Ten-second micro-batches with event-time processing. A 10-minute watermark absorbs late-arriving events; a single foreachBatch writes all three lake layers so checkpointing stays simple.",
        },
        {
          id: "delta",
          label: "Delta lakehouse",
          tech: "Bronze → Silver → Gold on MinIO",
          detail:
            "Medallion layers with ACID transactions: raw events with ingestion metadata, then validated and deduplicated records, then aggregated business metrics — funnels, product performance, traffic.",
        },
        {
          id: "duckdb",
          label: "DuckDB",
          tech: "serving layer",
          detail:
            "Zero-config embedded OLAP that reads Delta directly — a serving layer without standing up a warehouse. The right size for the job, deliberately.",
        },
        {
          id: "dashboard",
          label: "Live dashboard",
          tech: "Streamlit",
          detail:
            "Six pages of real-time analytics: sparklines, conversion funnels, geographic heatmaps, and pipeline health monitoring.",
        },
      ],
      foundation: [
        "Docker Compose — 7 services with health checks",
        "GitHub Actions — lint · types · tests · build",
        "dead-letter queue for invalid events",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "An online store learns whether a campaign or a checkout change works while it is still running, or a day too late. Getting a click onto a dashboard in under a minute is the easy part. The hard part is not losing or double-counting events when something restarts.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Streaming is where data engineering gets honest, because the interesting problems are failures: late events, duplicates, bad messages, restarts. I built this to show those cases are handled by design, with idempotent writes, checkpoints and a dead-letter queue for invalid events.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Sub-minute latency from raw event to dashboard, with invalid events quarantined for review instead of crashing the stream. Anyone can clone the repo and run the whole seven-service stack with one command, so the claims can be checked rather than trusted.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The events are synthetic (about 50 a second, including deliberately invalid ones), so this demonstrates the engineering, not a real store's traffic.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/streaming-clickstream.png",
        alt: "Streaming Clickstream Pipeline GitHub repository with architecture documentation",
        caption: "Architecture documented in the repo — Kafka, Spark, Delta Lake, DuckDB, Streamlit",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "teamwell",
    title: "Teamwell",
    category: "Team software",
    group: "Featured Systems",
    discipline: "Full Stack",
    year: "2026",
    live: true,
    featured: true,
    summary:
      "A small team's work ends up split across a chat app, a board and a calendar. Teamwell keeps messages, tasks, files and meetings in one place, simple enough for people who aren't technical, and it runs on free plans.",
    tags: ["Next.js", "TypeScript", "Supabase", "Playwright", "MCP", "Vercel"],
    // The code is private and accounts are by invitation.
    links: { demo: "https://teamwell-app.vercel.app" },
    metrics: [
      { value: "78", label: "browser tests on every change" },
      { value: "52", label: "versioned SQL migrations" },
      { value: "$0", label: "a month to run" },
    ],
    architecture: {
      nodes: [
        {
          id: "ui",
          label: "Next.js app",
          tech: "App Router · TypeScript",
          detail:
            "Chat, boards, calendar and notes in one app that installs on a phone. Messages appear right away, and anything written offline is sent once when the connection returns.",
        },
        {
          id: "data",
          label: "Supabase",
          tech: "Postgres · row-level security · Realtime",
          detail:
            "The database itself decides who can read what, so a mistake in the interface can't show one team's messages to another. Those rules have their own tests.",
        },
        {
          id: "delivery",
          label: "Delivery queue",
          tech: "pg_cron · web push · email",
          detail:
            "Mentions, assignments and due dates become phone or desktop notifications, with email as the backup and reminders in each person's time zone. The queue lives in Postgres, so a failed send is tried again instead of lost.",
        },
        {
          id: "connections",
          label: "Connections",
          tech: "Google Calendar API · MCP · OAuth",
          detail:
            "Meetings are copied to each person's own Google Calendar. An MCP server lets someone ask Claude to read or update their work, with only their own access and no way to delete anything.",
        },
        {
          id: "ship",
          label: "Release and recovery",
          tech: "GitHub Actions · Vercel",
          detail:
            "Every change passes the full checks before it reaches the live site. Encrypted backups run nightly, and restoring one is tested automatically.",
        },
      ],
      foundation: [
        "TypeScript strict",
        "access rules tested in the database",
        "tested with five people chatting at once",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Small teams rarely lack tools. They have too many: a decision in one app, the task in another, the date in a third. The answer to \"where does this stand?\" then depends on who you ask.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Teamwell grew out of an internal work platform I built for a nursing-education company, where the staff use it daily. Watching people with other jobs to do adopt it showed me what a small team needs, and what it was still missing: a place to talk.",
          "So I made it general. Any small team can use it, each area of work has its chat and its board side by side, and the text is large enough to read without effort. It also had to cost nothing to run, which shaped most of the technical choices.",
        ],
      },
      {
        heading: "The value",
        body: [
          "One screen answers the questions people ask each morning: what is mine, what is new, and what is everyone doing this week.",
          "The less visible part is reliability. Reconnecting doesn't lose or repeat a message, a slow Google never holds up saving a meeting, and a broken job reports itself. Those are the details nobody notices until they fail.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/teamwell-home.png",
        alt: "Teamwell home page with one person's tasks, their due dates and new messages",
        caption: "Teamwell with sample data: home, chat, board and calendar",
        width: 2016,
        height: 1400,
      },
      {
        src: "/projects/teamwell-chat.png",
        alt: "Teamwell chat channel with messages from five teammates and emoji reactions",
        caption: "Each area has its own chat",
        width: 2016,
        height: 1400,
      },
      {
        src: "/projects/teamwell-board.png",
        alt: "Teamwell board with To do, Doing, Review and Done columns",
        caption: "The same area's board",
        width: 2016,
        height: 1400,
      },
      {
        src: "/projects/teamwell-calendar.png",
        alt: "Teamwell calendar for a month with meetings and task due dates",
        caption: "Meetings and due dates together",
        width: 2016,
        height: 1400,
      },
    ],
  },
  {
    slug: "idx-stock-scanner",
    title: "IDX Stock Scanner",
    category: "AI engineering",
    group: "Featured Systems",
    discipline: "Automation",
    year: "2026",
    live: true,
    featured: true,
    summary:
      "No one can read hundreds of IDX tickers a day, and an opaque model is no substitute. This scanner ranks candidates, explains each one in words, and tracks how its own signals performed.",
    tags: ["Python", "XGBoost", "Claude API", "GitHub Actions", "Streamlit"],
    links: {
      github: "https://github.com/suryalionael/idx-stock-scanner-agent",
    },
    metrics: [
      { value: "3", label: "layers — rules → ML → LLM" },
      { value: "8", label: "GitHub Actions workflows" },
      { value: "470+", label: "test functions" },
    ],
    architecture: {
      nodes: [
        {
          id: "fetch",
          label: "Data fetcher",
          tech: "yfinance · Parquet",
          detail:
            "Daily OHLCV for IDX-listed stocks behind an abstract fetcher contract, with incremental updates persisted to Parquet — providers can change without touching the pipeline.",
        },
        {
          id: "validate",
          label: "Validator & features",
          tech: "24 indicators",
          detail:
            "Data quality checks and gap handling, then a feature engine computing 24 technical indicators per ticker.",
        },
        {
          id: "rules",
          label: "Rule engine",
          tech: "guardrails first",
          detail:
            "Deterministic rules reject unsuitable stocks before any model sees them — liquidity, data quality, structural filters. The ML layer only ranks candidates that already passed judgment.",
        },
        {
          id: "ml",
          label: "ML ranker",
          tech: "XGBoost",
          detail:
            "Probabilistic ranking of how likely each candidate is to exceed a return threshold within a horizon — ordering, not oracle.",
        },
        {
          id: "llm",
          label: "LLM explainer",
          tech: "Claude",
          detail:
            "A short narrative per ticker: why this signal fired and what to watch — the layer that turns a score into something a human can interrogate.",
        },
      ],
      foundation: [
        "scheduled scans, alerts, and evening performance tracking",
        "challenger models promoted only through an explicit gate",
        "explicitly decision-support, not a profit guarantee",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Screening hundreds of Indonesian stocks by hand does not scale, but handing the decision to a black box is not safer. What makes a recommendation usable is that you can see why it was made and check afterwards whether it was any good.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I split the job by what each layer does best: rules reject unsuitable stocks with a reason you can state, a model ranks what is left, and an LLM only explains. Keeping them separate keeps each failure diagnosable. Rules fail loudly, models fail statistically, LLMs fail plausibly.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Every trading day it produces a ranked, explained shortlist without being run by hand, and each evening it records how earlier signals actually performed against the IHSG index. The model's ranking power is modest, which is exactly why that tracking and the rules around it matter.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "This is decision support, not a profit guarantee, and the README says so. New models are promoted only through an explicit gate, and an audit removed a silent mock-data fallback so missing data now fails visibly.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/idx-stock-scanner.png",
        alt: "IDX Stock Scanner dashboard showing daily market analysis",
        caption: "Daily decision-support dashboard — rules filter, ML ranker, and LLM explainer layers",
        width: 1440,
        height: 900,
      },
    ],
  },

  {
    slug: "fraudlens",
    title: "FraudLens",
    category: "ML systems · API",
    group: "Featured Systems",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    featured: true,
    summary:
      "A fraud team can investigate only so much. FraudLens ranks what to look at and why, and is built so every score can be defended: it never uses information the system couldn't have had.",
    tags: ["FastAPI", "PostgreSQL", "scikit-learn", "SHAP", "dbt", "Terraform"],
    links: {
      github: "https://github.com/suryalionael/fraudlens",
      dashboard: "https://fraudlens-lionael.vercel.app",
    },
    metrics: [
      { value: "139", label: "Python tests — API, leakage, idempotency" },
      { value: "5M", label: "transactions in PostgreSQL (synthetic)" },
      { value: "70 / 30", label: "ML / rules weighting in the risk score" },
    ],
    architecture: {
      nodes: [
        {
          id: "api",
          label: "FastAPI",
          tech: "Pydantic · extra=forbid",
          detail:
            "POST /score-transaction validates the raw transaction strictly: unknown fields and precomputed features are rejected, so a client can never inject its own risk signals.",
        },
        {
          id: "context",
          label: "Historical context",
          tech: "PostgreSQL · strict < T",
          detail:
            "Behavioral history is read from PostgreSQL with a strict temporal cutoff — only rows timestamped before the transaction being scored — so no future data leaks into a prediction.",
        },
        {
          id: "features",
          label: "Feature engineering",
          tech: "server-side · shared contract",
          detail:
            "Velocity, customer behavior, and merchant/location risk features are computed on the server from one shared MODEL_FEATURES contract, keeping training and inference identical.",
        },
        {
          id: "model",
          label: "Model + SHAP",
          tech: "Random Forest · TreeExplainer",
          detail:
            "Logistic Regression, Random Forest, and XGBoost were compared on a temporal split with PR-AUC as the primary metric. The served model returns SHAP feature contributions — explanations, not causal claims.",
        },
        {
          id: "risk",
          label: "Risk engine",
          tech: "ML 70% · rules 30%",
          detail:
            "Combines model probability with deterministic rules into a 0–100 score, a level (low → critical), and an action (allow, monitor, review, urgent review).",
        },
        {
          id: "persist",
          label: "Persistence & queue",
          tech: "upsert · Streamlit",
          detail:
            "Every score is persisted before the response is returned — a failed write is a 500, never a fake success. Duplicate transaction IDs return the existing result. A five-page Streamlit dashboard reads the same tables.",
        },
      ],
      foundation: [
        "dbt staging → intermediate → marts on PostgreSQL",
        "Docker multi-stage, non-root images",
        "Terraform for AWS ECS Fargate, RDS, S3 · GitHub Actions CI",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A fraud team has limited investigation capacity. A probability is not enough: an analyst needs a ranked queue, a reason for every flag, and confidence that the score was not computed with information the system could not have had at the time.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "In fraud work the leakage controls are the product. So features are built on the server and never accepted from the client, history is read with a strict cutoff before the transaction, and a score is stored before the response goes out, so the API never reports a result it failed to save.",
        ],
      },
      {
        heading: "The value",
        body: [
          "An investigation queue where every transaction has a risk level, a recommended action and the factors behind it. Being honest about the data matters as much: on the synthetic labels, logistic regression, LightGBM and random forest all reach PR-AUC of about 0.044 against 0.036 for random order, which is what the one-line rule \"not the sender's first transaction\" scores. The live dashboard shows each check and runs the risk engine in the browser.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The 5M-row dataset is synthetic, so scores say more about the pipeline than about real fraud. Latency has not been stress-tested at scale, drift monitoring is not implemented and the API has no authentication. These are documented in the repository.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-fraudlens.png",
        alt: "Live FraudLens dashboard comparing fraud rates by merchant and the first-transaction rule",
        caption: "Live dashboard — fraud by dimension, models against a one-line rule, and an in-browser scorer",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "co-op-radar-canada",
    title: "Co-op Radar Canada",
    category: "Job tracker",
    group: "Data Engineering",
    discipline: "Data Engineering",
    year: "2026",
    live: true,
    tryIt: true,
    summary:
      "Co-op students need to know which term a job is for and how long it lasts, and most postings bury both. Co-op Radar checks 172 Canadian employers every day and puts the term, length and province up front.",
    tags: ["Python", "DuckDB", "GitHub Actions", "Next.js", "Azure SQL", "pytest"],
    links: {
      github: "https://github.com/suryalionael/co-op-radar-canada",
      demo: "https://co-op-radar-canada.vercel.app",
    },
    metrics: [
      { value: "151", label: "open student roles on January 1, 2027" },
      { value: "172", label: "employers checked daily" },
      { value: "49", label: "student program pages watched" },
    ],
    architecture: {
      nodes: [
        {
          id: "boards",
          label: "Employer job boards",
          tech: "Greenhouse · Lever · Ashby",
          detail:
            "Open jobs come from employers' public feeds, and people can submit others, which are checked before they are added. Nothing is collected from LinkedIn, Indeed, Glassdoor or Reddit.",
        },
        {
          id: "daily",
          label: "Daily run",
          tech: "GitHub Actions",
          detail:
            "A scheduled job fetches every board, keeps a dated copy and rebuilds the site. It also records when a student program page changes.",
        },
        {
          id: "extract",
          label: "Term, length, province",
          tech: "Python rules",
          detail:
            "Rules pull each fact out of the posting and keep the exact words it came from. If a posting doesn't give its length, the site says so instead of guessing.",
        },
        {
          id: "warehouse",
          label: "Alerts and API",
          tech: "Azure SQL · Functions",
          detail:
            "An optional layer loads every posting into a warehouse, serves a read-only API and sends email alerts. The site keeps working without it.",
        },
        {
          id: "site",
          label: "Public site",
          tech: "Next.js · Vercel",
          detail:
            "Search by term, length and province, follow companies' hiring months and save jobs. Saved jobs stay in the visitor's own browser.",
        },
      ],
      foundation: ["pytest", "GitHub Actions", "decisions recorded in the repo", "the site costs $0 to run"],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A school approves a specific work term, so a great job in the wrong term is no use. Students end up opening posting after posting just to find out whether it is four months or eight.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I am looking for a co-op myself. Most internship trackers focus on the United States and leave out the term and length, so Ei Htoo and I built the one we needed.",
        ],
      },
      {
        heading: "The value",
        body: [
          "A search such as Summer 2027 in Ontario takes one step. On 200 labelled postings, every length the rules gave was right, 72 of 72, and they found 72 of the 79 that were stated.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "Claude, an AI, wrote both the labels and the rules, and the rules for length were improved using the same 200 postings. Those scores are probably too high until a person's labels confirm them. Job field is much weaker, at 142 of 200 right.",
          "Many large employers use Workday, which has no public feed, so the list is not complete. In one comparison, the boards it reads held about a quarter of the open listings.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-co-op-radar.png",
        alt: "Co-op Radar Canada job list with filters for term, province and length, next to a calendar of when companies hire",
        caption: "Open roles with the term, length and province of each",
        width: 1440,
        height: 900,
        wide: true,
      },
    ],
  },
  {
    slug: "ttc-delay-pulse",
    title: "TTC Delay Pulse",
    category: "Transit dashboard",
    group: "Data Engineering",
    discipline: "Data Engineering",
    year: "2026",
    live: true,
    tryIt: true,
    summary:
      "When does your line, station or bus route run late, and why? Search for your own commute and see its worst hours, common causes and monthly trend, from City of Toronto open data.",
    tags: ["Python", "DuckDB", "GitHub Actions", "Astro", "pytest"],
    links: {
      github: "https://github.com/suryalionael/ttc-delay-pulse",
      dashboard: "https://ttc-delay-pulse.vercel.app",
    },
    metrics: [
      { value: "171K", label: "TTC incidents since January 2025" },
      { value: "205", label: "bus routes to look up" },
      { value: "37%", label: "of bus delay minutes come from diversions" },
    ],
    architecture: {
      nodes: [
        {
          id: "source",
          label: "City open data",
          tech: "Toronto Open Data",
          detail:
            "Subway and bus delay records from the City of Toronto, starting January 2025. The City publishes a new month at a time, so this is a history of delays, not a live tracker.",
        },
        {
          id: "refresh",
          label: "Daily check",
          tech: "GitHub Actions",
          detail:
            "A scheduled job looks for new data every day. If a file is missing columns or fails a check, nothing is published and the last good version stays online.",
        },
        {
          id: "clean",
          label: "Clean and summarise",
          tech: "Python · DuckDB",
          detail:
            "Subway stations appear under 1,298 different spellings, which are matched to a reviewed list of 70. Unknown cause codes are labelled unknown, never guessed.",
        },
        {
          id: "odds",
          label: "Delay odds",
          tech: "three methods compared",
          detail:
            "An overall rate, an hour-and-weekday average and logistic regression were compared on six later months. Neither of the more complex methods was at least 1% better, so the site shows the simple rate.",
        },
        {
          id: "site",
          label: "Public site",
          tech: "Astro · Vercel",
          detail:
            "Every subway line and station, and 205 bus routes, has its own shareable page built from small data files. There is no server or database to run.",
        },
      ],
      foundation: ["pytest", "GitHub Actions", "designed to cost $0 to run"],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A system-wide average says little about your own trip. Riders know their line, their station and their hour, so that is where the site starts.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "My earlier TTC Delay Analysis was a study you read. This is a tool you use: pick a line, station or route and get its own page. It also keeps itself up to date when the City publishes a new month.",
        ],
      },
      {
        heading: "The value",
        body: [
          "It turns raw incident logs into answers. On Line 1, the roughest hour is Sunday at 8 a.m., when service starts: a delay of 10 minutes or more began in that hour on 30 of 100 Sundays. On buses, diversions are 7% of incidents but 37% of delay minutes.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The data lists reported incidents, not every trip, so it can't give the chance that your own trip is late. Knowing the hour and weekday didn't improve predictions on later months, so the site shows one figure per line or route instead of a more detailed guess.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-ttc-pulse.png",
        alt:
          "TTC Delay Pulse page for Line 1, with a grid of delay counts by weekday and hour",
        caption: "Live dashboard: Line 1 delays by weekday and hour",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "f1-race-replay",
    title: "F1 Race Replay",
    category: "Streaming and race analytics",
    group: "Data Engineering",
    discipline: "Data Engineering",
    year: "2026",
    live: true,
    summary:
      "A final result hides how the race was won. Replay eight 2026 Grands Prix lap by lap: who led when, why the order changed, and whose tyre strategy worked.",
    tags: ["Kafka", "Spark", "Delta Lake", "DuckDB", "FastAPI", "React"],
    links: {
      dashboard: "https://f1-replay-lionael.vercel.app",
    },
    metrics: [
      { value: "8", label: "2026 races to replay lap by lap" },
      { value: "96–100%", label: "of car positions match a separate feed, by race" },
      { value: "193", label: "automated tests" },
    ],
    architecture: {
      nodes: [
        {
          id: "source",
          label: "Race data",
          tech: "OpenF1 API",
          detail:
            "Laps, pit stops, tyres, gaps and race control messages. The same source feeds both the streaming pipeline and the public replay.",
        },
        {
          id: "stream",
          label: "Streaming",
          tech: "Kafka · Spark · Delta Lake",
          detail:
            "Events are delivered at least once, so repeats are expected. Each event's id is a hash of its content, and the silver layer keeps only the latest version of each record.",
        },
        {
          id: "sql",
          label: "One set of SQL",
          tech: "Spark SQL · DuckDB",
          detail:
            "Spark runs the queries in the pipeline and DuckDB runs the same files to build the replay. A test checks that both engines produce the same tables.",
        },
        {
          id: "checks",
          label: "Race checks",
          tech: "build stops on a mismatch",
          detail:
            "A race is not published if its final gaps disagree with the official result, if a lap doesn't start where the last one ended, or if a pit stop lands on the wrong lap.",
        },
        {
          id: "replay",
          label: "Public replay",
          tech: "React · Vercel",
          detail:
            "One lap slider drives the running order, gaps, tyres and stops. Any two drivers can be compared, and every view has its own link. It reads static files, so there is no server to run.",
        },
      ],
      foundation: ["pytest · Playwright", "GitHub Actions CI", "live mode through FastAPI"],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A driver who climbs from 19th to first did not simply overtake 18 cars. Some places come from the start, some from pit stops, some from cars that stopped. Without separating them, strategy and pace look the same.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted a streaming project whose output anyone can open and question. Running the whole stack for visitors would be fragile, so the pipeline's own SQL also builds small files for a public replay.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Every place gained or lost has a cause, and for every finisher the causes add up exactly to the final result. At Monza, Kimi Antonelli won from 19th: 5 places on lap 1, 4 at a restart, 12 on track and 1 from a car stopping, less 4 through pit stops.",
          "Checking against the source also caught a real error. Corrupt lap times had blamed one driver's drop at Zandvoort on a red flag when it was a drive-through penalty. The build now rejects that kind of mistake.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The public site replays finished races. It is not live. The pipeline's parts are tested separately, but the full Docker stack has not been run end to end since its last rewrite, and I make no latency claim.",
          "Race data is from OpenF1 under CC BY-NC-SA 4.0. This is an unofficial project, not associated with Formula 1.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-f1.png",
        alt:
          "F1 race replay at lap 50 of the 2026 Italian Grand Prix, with a position chart and the running order",
        caption: "Live replay: lap 50 at Monza, where Antonelli takes the lead. Data: OpenF1, CC BY-NC-SA 4.0",
        width: 1440,
        height: 900,
        wide: true,
      },
    ],
  },
  {
    slug: "student-cost-map-canada",
    title: "Student Cost Map Canada",
    category: "Cost calculator",
    group: "Client Software & Websites",
    discipline: "Full Stack",
    year: "2026",
    live: true,
    tryIt: true,
    summary:
      "Can a student job cover rent and transit in the city you're choosing? Set your hours and home, and compare 15 Canadian student cities. Every figure shows its source and date.",
    tags: ["TypeScript", "Astro", "Zod", "Vitest", "Azure Functions"],
    links: {
      github: "https://github.com/suryalionael/student-cost-map-canada",
      dashboard: "https://student-cost-map-canada.vercel.app",
    },
    metrics: [
      { value: "15", label: "student cities compared" },
      { value: "69", label: "figures, each with a source and date" },
      { value: "$0", label: "to use, no account needed" },
    ],
    architecture: {
      nodes: [
        {
          id: "sources",
          label: "Public sources",
          tech: "CMHC · provinces · transit agencies",
          detail:
            "Average rents, minimum wages and student transit-pass prices, copied from the page that published them.",
        },
        {
          id: "figures",
          label: "Figures with proof",
          tech: "CSV · Zod",
          detail:
            "Each of the 69 figures carries its source link, where to find it on the page and the date it was collected. A test fails if any of that is missing or more than 400 days old.",
        },
        {
          id: "calculator",
          label: "Calculator",
          tech: "TypeScript",
          detail:
            "Hours, wage, home and transit become one answer: how much is left, or missing, each month. Estimates are worked out on the spot and labelled, never stored as if they were sourced.",
        },
        {
          id: "map",
          label: "Map and city table",
          tech: "inline SVG · Astro",
          detail:
            "An illustrated map with a landmark for each city, coloured in by how much of the month your pay covers. The table beside it holds the same numbers and can be sorted.",
        },
        {
          id: "watcher",
          label: "Source watcher",
          tech: "Azure Functions",
          detail:
            "A scheduled function checks the source pages each week and opens a GitHub issue when one changes, so a person can review the figure.",
        },
      ],
      foundation: [
        "Vitest",
        "GitHub Actions CI",
        "every figure listed on the methodology page",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A student choosing a city for school or a co-op can't easily see how far a part-time job will go there. The numbers exist, but they are scattered across housing reports, provincial pages and transit sites, often without a clear date.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted one place that answers the question and shows where each number came from. If a figure has no source and date, it doesn't go in.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Change the hours, home or term and all 15 cities update together. It's a quick way to compare offers in different cities, and anyone who doubts a number can open its source.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "Pay is shown before tax, CPP and EI, and at minimum wage. Food, phone and tuition aren't included unless you add them as other costs. Half of a two-bedroom is an estimate and is labelled as one.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-student-cost.png",
        alt:
          "Student Cost Map calculator set to London, Ontario, beside an illustrated map of 15 Canadian cities",
        caption:
          "Live calculator: London at 20 hours a week, beside the map of 15 cities",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "scamcheck-canada",
    title: "ScamCheck Canada",
    category: "Fraud ML in the browser",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    tryIt: true,
    summary:
      "Paste a suspicious text and see how much it looks like a scam, which words raised the score, and what to do next. The model runs in your browser, so the message never leaves your device.",
    tags: ["Python", "scikit-learn", "TypeScript", "Astro", "Playwright"],
    links: {
      github: "https://github.com/suryalionael/scamcheck-canada",
      demo: "https://scamcheck-canada.vercel.app",
    },
    metrics: [
      { value: "18 / 32", label: "test scams rated High" },
      { value: "1 / 29", label: "legitimate texts rated High" },
      { value: "0", label: "messages sent off the device" },
    ],
    architecture: {
      nodes: [
        {
          id: "data",
          label: "Training messages",
          tech: "UCI SMS · Canadian drafts",
          detail:
            "About 5,100 public text messages, plus 300 made-up Canadian ones written with AI help from official descriptions of common scams. Similar messages stay together, so near-copies of a draft can't sit in both training and testing.",
        },
        {
          id: "model",
          label: "Two models compared",
          tech: "TF-IDF · Naive Bayes · logistic regression",
          detail:
            "Both were held to the same false-alarm limit. Naive Bayes caught more Canadian scams in cross-validation, so it was chosen, then tested once on messages kept aside from the start.",
        },
        {
          id: "export",
          label: "Export to the browser",
          tech: "JSON · 56 KB compressed",
          detail:
            "The trained model becomes a small file that loads with the page. The browser gives the same score as Python on all 50 comparison messages.",
        },
        {
          id: "signs",
          label: "Warning signs",
          tech: "eight fixed checks",
          detail:
            "Separate checks catch things words alone miss, such as a link that imitates the CRA. They are shown beside the score and never change it.",
        },
        {
          id: "site",
          label: "Private by design",
          tech: "Astro · content security policy",
          detail:
            "Nothing pasted is sent or saved. The site tells the browser to block background connections, and an automated test confirms that a check makes no requests.",
        },
      ],
      foundation: [
        "pytest · Vitest · Playwright",
        "GitHub Actions CI",
        "results and misses published",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Students and newcomers are common targets for fake CRA notices, job offers and rental deposits. When a message feels off, they need a quick second look and the right place to report it, without handing a private message to another website.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "FraudLens looks for fraud in transactions. ScamCheck takes the same question to text, with one firm rule: the message stays on the device. That meant a model small enough to run in the browser and simple enough to show which words raised the score.",
        ],
      },
      {
        heading: "The value",
        body: [
          "The answer arrives with its reasons. The words that raised the score are highlighted, warning signs are listed, and the next steps link to official channels such as the Canadian Anti-Fraud Centre.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "It misses a lot: 14 of the 32 test scams weren't rated High, and the site lists every one. Those tests used made-up messages, and it hasn't been tested on real ones yet. A low score never means a message is safe.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-scamcheck.png",
        alt:
          "ScamCheck Canada result showing High risk for a fake CRA refund text, with the suspicious words highlighted",
        caption: "Live demo: a fake CRA refund text, scored in the browser",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "receipts",
    title: "Receipts",
    category: "AI search with citations",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    summary:
      "Ask RBC and TD the same question and compare their answers side by side. Each answer shows the passage it came from in the bank's 2026 annual report, and says so when it finds no support.",
    tags: ["Python", "RAG", "PostgreSQL", "pgvector", "FastAPI", "Next.js", "Azure"],
    links: { demo: "https://receipts-lionael.vercel.app" },
    metrics: [
      { value: "19 of 20", label: "AI-written test questions right" },
      { value: "5 of 5", label: "unanswerable test questions refused" },
      { value: "420", label: "report pages searched" },
    ],
    architecture: {
      nodes: [
        {
          id: "reports",
          label: "Bank reports",
          tech: "SEC filings · checksums",
          detail:
            "The 2026 annual reports of RBC and TD, taken from their official SEC filings. Each source is recorded with its address, date and checksum. The site shows short passages and links to the filing.",
        },
        {
          id: "index",
          label: "Search index",
          tech: "Postgres · pgvector",
          detail:
            "Pages are split into short passages and labelled with their chapter, so a sentence about one division isn't mistaken for the whole bank. An open-source model turns each passage into numbers that can be compared by meaning.",
        },
        {
          id: "retrieve",
          label: "Page finder",
          tech: "meaning + keywords",
          detail:
            "A small model call picks the likely chapters and the report's own wording. Results by meaning and by keyword are then combined, and the eight best pages are read in full, because short passages often cut tables in half.",
        },
        {
          id: "answer",
          label: "Checked answer",
          tech: "Azure · GPT-4.1 mini",
          detail:
            "The model must quote the report for each answer. Code checks that every quote appears word for word on the page. If the check fails twice, the visitor sees that the report doesn't say.",
        },
        {
          id: "site",
          label: "Side-by-side page",
          tech: "FastAPI · Next.js",
          detail:
            "Both answers appear next to each other with the quoted words highlighted. Limits per visitor and per day cap what the model can cost.",
        },
      ],
      foundation: [
        "132 passing tests",
        "separate practice and test questions",
        "every design decision written down",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Bank annual reports run to hundreds of pages, and each bank words things its own way. AI tools can answer questions about them quickly, but a confident wrong figure is worse than none. The reader needs to see where an answer came from.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Many AI search projects stop at a chatbot that seems to work. I wanted one that shows its evidence, refuses when it has none, and reports how often it is wrong.",
        ],
      },
      {
        heading: "The value",
        body: [
          "One question gives two answers that can be compared and checked in seconds. On the first test only 6 of 20 answers were right. Adding keyword search and giving the model more to read raised that to 14 of 20, with all 5 unanswerable questions refused.",
          "The next problem was real quotes about the wrong thing, such as one division's profit given as the whole bank's. Chapter labels and full pages fixed most of those, and the live version got 19 of 20 right.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "Claude, an AI, wrote and scored the test questions, and no person has checked them. It had also read earlier test answers before making the last fixes, so 19 of 20 is probably too high. With only 20 questions, the true rate could be well below that.",
          "It still makes mistakes. Asked what RBC spent on technology, it often gives equipment costs instead of saying the report has no total. New answers are capped each day to control cost, and the example questions always work. The code is private for now.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/receipts.png",
        alt: "Receipts page showing RBC and TD answers side by side for the CET1 ratio, each with a highlighted row from its annual report",
        caption: "One question, two banks, with the source of each answer highlighted",
        width: 1440,
        height: 1200,
        wide: true,
      },
    ],
  },
  {
    slug: "email-ab-test",
    title: "Email A/B Test",
    category: "Experiment analysis",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: false,
    summary:
      "Which email should a retailer send, and should everyone get the same one? A real randomised test on 64,000 customers, taken from business question to a one-page decision.",
    tags: ["SQL", "Python", "Power BI", "DuckDB", "SciPy", "pytest"],
    links: {
      github: "https://github.com/suryalionael/email-ab-test-case-study",
    },
    showCode: true,
    metrics: [
      { value: "64,000", label: "customers, randomised to three arms" },
      { value: "+0.68 pts", label: "conversion lift, 95% interval 0.50 to 0.86" },
      { value: "+$0.77", label: "revenue per customer against no email" },
    ],
    architecture: {
      nodes: [
        {
          id: "source",
          label: "Public experiment",
          tech: "Hillstrom · 2008",
          detail:
            "A real retail test: a Men's email, a Women's email or no email, with visits, purchases and spend for two weeks. The download is verified by checksum.",
        },
        {
          id: "plan",
          label: "Plan before results",
          tech: "metrics · decision rule",
          detail:
            "The metrics, tests, segments and decision rule were written down before any outcome was queried. The dataset is well known, so this limits my own choices rather than being a blind preregistration.",
        },
        {
          id: "metrics",
          label: "Metric layer",
          tech: "DuckDB SQL",
          detail:
            "Conversion is the primary metric. Revenue per customer is the guardrail. Conversion per visitor and average order value are counter-metrics. Eight quality checks must pass first.",
        },
        {
          id: "stats",
          label: "Tests and intervals",
          tech: "Python · SciPy",
          detail:
            "Power analysis, a sample-ratio check, two-proportion tests with Newcombe intervals, a bootstrap for skewed spend, and Holm correction across three comparisons and 18 segment tests.",
        },
        {
          id: "report",
          label: "Decision page",
          tech: "Power BI · DAX",
          detail:
            "One page with 21 DAX measures. The confidence intervals are calculated in DAX, so they update with every filter.",
        },
      ],
      foundation: [
        "pytest, checked against statsmodels",
        "every number in the memo is generated",
        "one-page decision memo",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A retailer can send its recent customers a Men's email, a Women's email or nothing. The wrong choice costs sales, and slicing the results until something looks good leads to targeting rules that don't hold up.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted to work through a full experiment the way a product analyst would: write the question and the decision rule first, then look at the results, then recommend something specific.",
        ],
      },
      {
        heading: "The value",
        body: [
          "The answer is to send the Men's email to everyone and keep a 10% holdout. It raised conversion from 0.57% to 1.25% and beat the Women's email too. That is about 68 more orders and $7,700 more revenue per 10,000 customers emailed, before margin and send cost.",
          "The tempting next step was to send Women's emails to past Women's buyers. That pattern had p = 0.019 on its own but 0.31 after correcting for 18 segment tests, so the memo sizes a follow-up test instead of recommending it.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "There is no Simpson's paradox here, because customers were assigned at random. The second chart shows how sending the Women's email mostly to lapsed customers could have made a winning email look like a loser; that customer mix is hypothetical.",
          "The data is one send from 2008. Unsubscribes, margin and send cost were not recorded, and two weeks is too short to tell new purchases from ones that were only pulled forward.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-email-ab-test.png",
        alt: "Power BI page for the email test, with filters, conversion lift cards, bar charts by arm and customer segment, and a metric scorecard",
        caption: "Power BI decision page: every number recalculates with the filters",
        width: 1456,
        height: 810,
        wide: true,
      },
      {
        src: "/projects/email-ab-test-simpson.png",
        alt: "Bar chart: the Women's email beats no email among both recent and lapsed buyers, but loses when combined under a hypothetical uneven customer mix",
        caption: "How targeting could have hidden a winning email (hypothetical customer mix)",
        width: 1274,
        height: 875,
        wide: true,
      },
    ],
  },
  {
    slug: "beyond-gdp",
    title: "Beyond GDP",
    category: "Applied statistics",
    group: "Research & Simulation",
    discipline: "Research & Simulation",
    year: "2026",
    live: true,
    summary:
      "Does money still buy happiness once health, jobs and connectivity are controlled for? An independent answer with every limit stated, after finding that the usual data makes the question circular.",
    tags: ["R", "tidyverse", "regression", "testthat", "renv", "JavaScript"],
    links: {
      github:
        "https://github.com/suryalionael/Lionael-Surya/tree/main/case-studies/beyond-gdp",
      dashboard: "https://beyond-gdp-lionael.vercel.app",
    },
    metrics: [
      { value: "+0.32", label: "Life Ladder points per doubling of GDP (95% CI 0.15–0.49)" },
      { value: "144", label: "countries in the primary sample" },
      { value: "6", label: "countries outside the model's 95% range" },
    ],
    architecture: {
      nodes: [
        {
          id: "sources",
          label: "Official sources",
          tech: "WHR 2026 · World Bank API",
          detail:
            "Life Ladder comes from the World Happiness Report; every predictor is pulled independently from the World Bank REST API. The report's own decomposition columns were rejected as predictors after verifying they sum to the outcome by construction — max discrepancy 0.003 across 1,013 fully decomposed rows.",
        },
        {
          id: "join",
          label: "Join & sample",
          tech: "documented crosswalk",
          detail:
            "A country-code crosswalk matched 98.7% of rows, with 22 manual name overrides and 3 permanently unmatched political-status cases. The primary 2019 complete-case sample is 144 countries; every exclusion is counted.",
        },
        {
          id: "models",
          label: "Progressive models",
          tech: "OLS · nested F-tests",
          detail:
            "Intercept-only → GDP alone → health/employment → the full six-predictor model, compared on adjusted R² and AIC. A quadratic GDP term and one pre-specified GDP × unemployment interaction were both tested and rejected.",
        },
        {
          id: "diagnostics",
          label: "Diagnostics",
          tech: "Shapiro–Wilk · Breusch–Pagan · VIF",
          detail:
            "Residual diagnostics, Cook's distance, and VIF are reported in full, including the genuine multicollinearity between GDP and internet use (VIF ≈ 8.5–8.7). HC1 robust standard errors were evaluated, not applied by default.",
        },
        {
          id: "robustness",
          label: "Robustness",
          tech: "5 checks · pooled panel",
          detail:
            "The GDP coefficient stayed in a 0.409–0.497 range across five pre-specified checks and an independent 2019–2024 pooled panel with country-clustered SEs (146 countries, 809 country-year observations). The panel is a robustness check, not causal panel evidence.",
        },
        {
          id: "dashboard",
          label: "Public dashboard",
          tech: "static page · Vercel",
          detail:
            "Filter by year and region, pin countries, and try your own inputs. Predictions are recomputed in the browser, and a test checks them against R for all 809 country-years.",
        },
      ],
      foundation: [
        "R pipeline from raw files to dashboard",
        "renv.lock · R, Node and browser tests",
        "associations, never causal claims",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Whether income still matters once health, work and connectivity are accounted for is usually argued with charts. Many public treatments reuse the World Happiness Report's own \"Explained by: GDP\" columns as if they were independent predictors. They are the report's regression output and sum to the score by construction, so the analysis is close to circular.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "A feasibility check before any modelling caught the circularity, so I rebuilt the question around predictors pulled independently from the World Bank API. Data feasibility came before code, and the primary year was chosen for coverage, not recency, with the reason written down.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Countries with twice the GDP per person report a Life Ladder about 0.53 points higher, on a scale from 0 to 10. Hold five other measures fixed and the gap shrinks to 0.32. The coefficient behind it (0.462 on log GDP) stays between 0.409 and 0.497 across the robustness checks.",
          "The dashboard lets anyone explore that by year, region and country. Finland and Costa Rica sit well above what the model expects; Hong Kong, Botswana, Afghanistan and India sit well below.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "These are associations between countries. They don't show that money causes happiness, and they say nothing about individuals.",
          "One result did not hold up. Inflation looks significant in 2019 (p = 0.02), but that depends on Zimbabwe alone; without it, p is 0.13. The page says so instead of reporting the finding.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-beyond-gdp.png",
        alt:
          "Beyond GDP dashboard plotting GDP per person against Life Ladder for 144 countries, with Costa Rica and Hong Kong pinned",
        caption: "Live dashboard: GDP per person and Life Ladder, 2019",
        width: 1440,
        height: 900,
        wide: true,
      },
      {
        src: "/projects/beyond-gdp-country-gaps.png",
        alt: "Ranked bar chart of observed minus predicted Life Ladder scores for the 15 highest and 15 lowest countries",
        caption: "The gap between reported and predicted Life Ladder, 2019",
        width: 2700,
        height: 2400,
        wide: true,
      },
    ],
  },

  {
    slug: "behind-the-feed",
    title: "Behind the Feed",
    category: "Data science research",
    group: "Research & Simulation",
    discipline: "Research & Simulation",
    year: "2026",
    live: false,
    summary:
      "A news feed decides what millions of people see. 8.6 million Microsoft News impressions show whether personalization narrows that view, and what widening it would cost. Built with Margil Parekh for TECHNATION.",
    tags: ["Python", "pandas", "Jupyter", "scikit-learn", "matplotlib"],
    links: {
      github: "https://github.com/suryalionael/information-diversity",
    },
    metrics: [
      { value: "8.6M", label: "logged impressions analyzed (MIND)" },
      { value: "5.08×", label: "entertainment's exposure vs. catalogue share" },
      { value: "+89%", label: "categories for −3.2% nDCG@10 (simulated MMR)" },
    ],
    architecture: {
      nodes: [
        {
          id: "data",
          label: "MIND dataset",
          tech: "news.tsv · behaviors.tsv",
          detail:
            "Microsoft News articles and anonymized US behaviour logs. An impression is treated as a proxy for exposure and a click as engagement — never as proof that something was read.",
        },
        {
          id: "amplification",
          label: "Amplification",
          tech: "shares · CTR · Gini",
          detail:
            "Catalogue vs. exposure vs. click shares per category, exposure amplification, and article-level concentration with Lorenz curves, Gini coefficients, and top-X% shares.",
        },
        {
          id: "narrowing",
          label: "Narrowing",
          tech: "Shannon entropy",
          detail:
            "User-level category entropy of what people were shown versus what they clicked, compared across behavioral activity groups and against a history-blind baseline.",
        },
        {
          id: "tradeoff",
          label: "Relevance vs. diversity",
          tech: "simulated recommenders · MMR",
          detail:
            "Popularity, TF-IDF content, and category-preference recommenders, re-ranked with MMR to trace a relevance–diversity frontier. Explicitly simulated — not MSN's system.",
        },
        {
          id: "report",
          label: "Report",
          tech: "5-page PDF · provenance",
          detail:
            "Publication charts and a five-page visual report built from saved results. Every number is read from outputs/results with its denominator, population, filters, and source notebook recorded.",
        },
      ],
      foundation: [
        "run_pipeline.py — notebooks 01–04 + PDF in one command",
        "unit tests on a synthetic fixture, never on results",
        "observational, US-only, one week — limits stated up front",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "If a feed only reflects what each person already clicks, readers can end up with a thinner slice of the news without noticing. Whether that is happening is a question for evidence, not opinion.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "We took on TECHNATION's Behind the Feed challenge to put numbers on it: does exposure mirror the catalogue, does it narrow, and what would diversity cost a recommender? Every headline number is traceable to its denominator, filters and source notebook.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Exposure did not mirror the catalogue. Entertainment received 5.08× its catalogue share while sports, 29.7% of articles, received 0.37×, and the top 1% of shown articles took 34.7% of impressions. Diversity turned out to be cheap: in simulation, re-ranking raised the categories in the top 10 by 89% for a 3.2% drop in nDCG@10. That makes diversity a design choice rather than a sacrifice.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "MIND covers one week of US Microsoft News, so it does not represent Canadian audiences or the wider internet. The logs are observational, the impressions were produced by MSN's own system, and no demographic attributes are used or inferred.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/behind-the-feed-report.png",
        alt: "First page of the Behind the Feed Phase 1 report: What gets shown — and what gets overlooked?",
        caption: "Phase 1 report, page 1 — headline findings with provenance",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/behind-the-feed-frontier.png",
        alt: "Chart of relevance (nDCG@10) against diversity for three simulated recommenders with MMR re-ranking",
        caption: "Relevance–diversity frontier for three simulated recommenders",
        width: 1408,
        height: 1089,
      },
    ],
  },

  /* ── Data Engineering ── */

  {
    slug: "ttc-delay-analysis",
    title: "TTC Delay Analysis",
    category: "Transit analytics",
    group: "Data Engineering",
    discipline: "Data Science & ML",
    year: "2026",
    live: false,
    summary:
      "A network-wide average hides where transit delay really sits. 1.25 million TTC incidents show which lines carry the problem and when the long delays hit: overnight, not the PM rush.",
    tags: ["R", "SQL", "PostgreSQL", "tidyverse", "MASS", "pROC", "rmarkdown"],
    links: {
      github: "https://github.com/suryalionael/ttc-delay-analysis",
    },
    metrics: [
      { value: "1,251,597", label: "reported incidents, 2014–2026" },
      { value: "64.8%", label: "of incidents are bus" },
      { value: "0.756", label: "2024 holdout AUC" },
    ],
    architecture: {
      nodes: [
        {
          id: "source",
          label: "City open data",
          tech: "CKAN API · 2014–2026",
          detail:
            "Every yearly subway, bus, and streetcar file plus the rolling since-2025 extract, downloaded with SHA-256 checksums. Raw files stay out of git; re-running the pipeline re-fetches them.",
        },
        {
          id: "clean",
          label: "Harmonisation",
          tech: "R · legacy + 2025 schemas",
          detail:
            "Two legacy schemas and the newer 2025 schema are mapped to one grain: mode, date, time, line, location, delay code, delay minutes. Every exclusion is counted in a raw-to-clean reconciliation table.",
        },
        {
          id: "sql",
          label: "PostgreSQL views",
          tech: "window functions",
          detail:
            "Line and location rankings with cumulative shares, daily and monthly series, a 28-day rolling average, month-over-month and year-over-year change, hour-by-weekday rates, and cause shares — all versioned SQL.",
        },
        {
          id: "models",
          label: "Two models",
          tech: "logistic · negative binomial",
          detail:
            "P(delay ≥ 15 minutes) with hour, weekday, month, mode, line group, and cause category, using cluster-robust standard errors by line group and a 2024 time-based holdout. Daily incident counts use a negative binomial model with weekday, month, mode, COVID period, and year.",
        },
        {
          id: "checks",
          label: "Diagnostics & robustness",
          tech: "separation · VIF · ROC · 7 specs",
          detail:
            "Separation, influence, VIF, overdispersion, calibration, and ROC/AUC are reported. Robustness covers excluding 2020–2021, 10/20-minute thresholds, dropping the top 1% of delays, an alternate hour specification, and clustering by location.",
        },
        {
          id: "report",
          label: "Stakeholder report",
          tech: "R Markdown · HTML",
          detail:
            "A 3–4 page briefing with three charts, three recommendations for service planners, and limitations. Quarto was unavailable, so the report is R Markdown rendered to HTML with rmarkdown.",
        },
      ],
      foundation: [
        "numbered R pipeline, 00_config → 08_findings",
        "7 data-quality checks; 1,233 sentinel 999-minute rows documented",
        "associations, not causal effects",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "TTC service planners have limited recovery time, vehicles and staff. A network-wide average hides the fact that bus, streetcar and subway delays behave differently and that a small number of lines carry a large share of the problem.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted to answer a planner's questions directly: where, when and why delays concentrate, and what predicts a major one. The analysis plan was committed before any model was fitted, so the findings are not a search for something interesting.",
        ],
      },
      {
        heading: "The value",
        body: [
          "The bus problem is network-wide (the top 10 bus lines are only 17.4% of bus delay) while the streetcar problem is line-specific (the top 5 lines are 74.0% of streetcar delay minutes), which means different fixes. And the PM-peak hypothesis I set out to test was not supported: major delays peak overnight, with 57.3% of bus incidents at 03:00 lasting 15 minutes or more.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "An incident only appears if someone reports it, and there is no ridership, weather or staffing denominator. The 2024 holdout is a single, harder year. Every model result is an association, not a causal effect.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/ttc-major-delay-heatmap.png",
        alt: "Heatmap of the share of TTC incidents lasting 15 minutes or more, by weekday and hour, for bus, streetcar and subway",
        caption: "Major-delay rate by weekday and hour — bus and streetcar severity peaks overnight",
        width: 1440,
        height: 1280,
      },
      {
        src: "/projects/ttc-top-lines.png",
        alt: "Bar chart of the top TTC lines by reported delay minutes and their share of each mode's delay",
        caption: "Top lines by delay minutes — streetcar delay is concentrated, bus delay is not",
        width: 1440,
        height: 1280,
      },
    ],
  },

  {
    slug: "retail-sales-etl-pipeline",
    title: "Retail Sales ETL Pipeline",
    category: "Data engineering",
    group: "Data Engineering",
    discipline: "Data Engineering",
    year: "2026",
    live: true,
    summary:
      "Raw retail exports can't be reported on safely. This pipeline puts every row in a warehouse or a reject table with a reason, then shows the result in a public dashboard.",
    tags: ["Python", "PostgreSQL", "Airflow", "React", "pytest"],
    links: {
      github: "https://github.com/suryalionael/retail-sales-etl-pipeline",
      dashboard: "https://retail-etl-lionael.vercel.app",
    },
    metrics: [
      { value: "541,909", label: "source rows, every one accounted for" },
      { value: "7,781", label: "rows rejected, each with a reason" },
      { value: "£9.77m", label: "net product sales in the dashboard" },
    ],
    architecture: {
      nodes: [
        {
          id: "extract",
          label: "Extract",
          tech: "UCI Online Retail",
          detail:
            "A year of real transactions from a UK online giftware shop, with the mess left in: cancelled orders, missing customers, write-offs and duplicate lines.",
        },
        {
          id: "validate",
          label: "Data quality",
          tech: "reject with a reason",
          detail:
            "Rows that aren't sales, such as stock write-offs, zero prices and exact duplicates, go to their own table with the reason beside them. The run fails if more than 3% of rows are rejected.",
        },
        {
          id: "transform",
          label: "Transform",
          tech: "star schema",
          detail:
            "One sales fact table with date, market and product dimensions, so questions about revenue have one consistent answer.",
        },
        {
          id: "load",
          label: "Warehouse",
          tech: "PostgreSQL",
          detail:
            "The load is one transaction. Row counts and pounds must match before it commits, or nothing is saved. Each line has a key made from its content, so loading it twice adds nothing.",
        },
        {
          id: "orchestrate",
          label: "Orchestration and dashboard",
          tech: "Airflow · React · Vercel",
          detail:
            "An optional Airflow DAG runs the same commands as the command line. An export step then writes the small files behind the public dashboard.",
        },
      ],
      foundation: [
        "57 tests · GitHub Actions CI",
        "16 checks recorded on every run",
        "one transaction per load",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Retail leaders need reliable numbers across time, product category and market, but raw transaction exports contain cancelled orders, missing customers and inconsistent codes. Reporting straight from them means different people get different answers.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Safe reruns were the requirement I cared about most. Pipelines fail, and a pipeline you can't safely re-run is one you can't operate.",
          "A normal run adds whatever the warehouse is missing, whatever its date, and never deletes. A full reload also removes rows the source has dropped, but stops if that is more than 1% of them, because the file may be cut off.",
        ],
      },
      {
        heading: "The value",
        body: [
          "The dashboard filters a year of sales by market, category and month, and shows the pipeline's own checks beside the numbers. November 2011 was the best month at £1.43m net, three times April.",
          "Keeping the details also changes the story. Two cancelled orders make up 52% of everything returned. Without them the return rate falls from 4.6% to 2.3%.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "Product categories are guessed from product names, because the source has none. A quarter of loaded rows have no customer ID, and there are no costs, so nothing here is about profit. The data covers December 2010 to 9 December 2011.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-retail-etl.png",
        alt:
          "Retail sales dashboard with net sales of £9.77m, sales by month, and filters for market, category and month",
        caption: "Live dashboard: a year of sales and returns, built from the warehouse",
        width: 1440,
        height: 900,
        wide: true,
      },
    ],
  },
  {
    slug: "dbt-ecommerce-analytics-mart",
    title: "dbt E-Commerce Analytics Mart",
    category: "Analytics engineering",
    group: "Data Engineering",
    discipline: "Data Engineering",
    year: "2026",
    live: false,
    summary:
      "When teams compute revenue differently, you get three dashboards and three answers. This project defines revenue once, tests it, and makes every report agree.",
    tags: ["dbt", "PostgreSQL", "SQL", "Docker", "Power BI"],
    links: {
      github: "https://github.com/suryalionael/dbt-ecommerce-analytics-mart",
    },
    metrics: [
      { value: "14", label: "models, staging → marts" },
      { value: "1", label: "revenue definition everywhere" },
      { value: "100%", label: "real Olist data — no synthetic" },
    ],
    architecture: {
      nodes: [
        {
          id: "raw",
          label: "Raw sources",
          tech: "Olist dataset · Postgres",
          detail:
            "The real Brazilian e-commerce dataset from Olist — orders, items, payments, products, customers — loaded as raw sources with dbt source definitions and freshness context.",
        },
        {
          id: "staging",
          label: "Staging",
          tech: "stg_ models",
          detail:
            "One staging model per source table: rename, cast, standardize. Nothing downstream ever touches raw tables directly.",
        },
        {
          id: "intermediate",
          label: "Intermediate",
          tech: "int_ models",
          detail:
            "Enrichment happens once, in one place — order items joined to products and payments, customer lifetimes computed — so marts stay thin and consistent.",
        },
        {
          id: "marts",
          label: "Marts",
          tech: "facts & dimensions",
          detail:
            "Consumer-facing models at explicit grains: fct_orders at order-line grain, dim_products and dim_customers with rollups, fct_revenue_monthly for finance — all deriving revenue from one macro.",
        },
        {
          id: "bi",
          label: "BI layer",
          tech: "exposures · Power BI",
          detail:
            "dbt exposures declare what the dashboard depends on, so lineage runs from raw table to business chart.",
        },
      ],
      foundation: [
        "singular data tests — revenue consistency, no negatives",
        "GitHub Actions CI against real data",
        "Docker — one-command Postgres + dbt",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Every team that computes revenue slightly differently eventually has three dashboards with three answers, and the argument becomes about whose number is right instead of what to do about it.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I wanted to show what one trusted definition of a business looks like on a real dataset, Olist's Brazilian e-commerce data. Revenue lives in one macro, so a change is made once and every mart agrees. Tests encode business rules, such as customer spend reconciling across marts and revenue never being negative.",
        ],
      },
      {
        heading: "The value",
        body: [
          "The order-line fact, the customer dimension and the monthly revenue series provably agree, with lineage from the raw source to the Power BI exposure and CI that would catch a definition drifting. Fourteen models run against the real data, not a toy sample.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dbt-ecommerce.png",
        alt: "dbt E-Commerce Analytics Mart GitHub repository with model documentation",
        caption: "GitHub repository — 14 dbt models with staging, intermediate, and marts layers",
        width: 1440,
        height: 900,
      },
    ],
  },

  {
    slug: "toronto-mobility-intelligence",
    title: "Toronto Mobility Intelligence",
    category: "Spatial analytics",
    group: "Data Engineering",
    discipline: "Data Engineering",
    year: "2026",
    live: true,
    summary:
      "Raw collision counts mostly show where the people are, not where roads are dangerous. Twenty years of Toronto data turned into findings a city team could defend.",
    tags: ["PostgreSQL", "PostGIS", "Python", "Power BI", "pytest", "Docker"],
    links: {
      github:
        "https://github.com/suryalionael/Lionael-Surya/tree/main/case-studies/toronto-mobility-intelligence",
      dashboard: "https://toronto-mobility-intelligence.vercel.app",
    },
    metrics: [
      { value: "91", label: "passing tests" },
      { value: "20 m", label: "spatial match radius, derived from data" },
      { value: "19", label: "curated analytical SQL queries" },
    ],
    architecture: {
      nodes: [
        {
          id: "source",
          label: "Toronto Open Data",
          tech: "CKAN API · 4 datasets",
          detail:
            "KSI collisions, traffic volumes, traffic signals, and neighbourhood boundaries, downloaded through the CKAN API with schema-drift detection before anything is loaded.",
        },
        {
          id: "warehouse",
          label: "Three-layer warehouse",
          tech: "staging → clean → analytics",
          detail:
            "A 1:1 raw mirror, then typed and deduplicated tables with geometry built — every excluded row logged with a reason — then a star schema of collision and traffic facts with date, intersection, and neighbourhood dimensions.",
        },
        {
          id: "spatial",
          label: "Spatial matching",
          tech: "PostGIS · nearest neighbour",
          detail:
            "Each geocoded collision is matched to the nearest signalized intersection within 20 m — a threshold taken from the real distance distribution, not a round number. Matches live in a bridge table, so unmatched collisions are kept.",
        },
        {
          id: "analytics",
          label: "Analytics layer",
          tech: "19 SQL queries · 9 views",
          detail:
            "Curated SQL across temporal, severity, road-user, neighbourhood, intersection, exposure, and data-quality topics. Raw counts are always paired with land-area-normalized figures.",
        },
        {
          id: "bi",
          label: "Dashboard",
          tech: "Power BI (PBIP/TMDL) · HTML",
          detail:
            "A four-page Power BI project whose 18 DAX measures mirror the SQL definitions exactly, plus an interactive HTML prototype built on the same analytics schema.",
        },
      ],
      foundation: [
        "Docker + Makefile — one reproducible build",
        "KPI-to-SQL reconciliation tests",
        "seven limitations documented with the findings",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Collision counts say where severe crashes happened, not where risk is concentrated: a large, busy neighbourhood accumulates more collisions almost by construction. Acting on raw counts points attention at the wrong places.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "So the question became what, where, when and who, answered honestly: normalized where a fair denominator exists, and said plainly where it doesn't. Every layer builds on the one below, and no business logic hides in the dashboard. Even the 44.7% spatial match rate is reported rather than hidden, because most severe collisions happen midblock.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Findings that change the conversation. West Humber-Clairville ranks first by raw count but 120th of 158 once normalized by land area. The fatal share of severe collisions rose from under 12% (2006 to 2012) to 13 to 22% from 2013, even as raw counts fell, and pedestrians and cyclists were involved in the majority every year. Anyone can explore it on the live dashboard.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The data covers only collisions where someone was killed or seriously injured. Traffic counts are not aligned in time with collision history, so exposure compares intersections cross-sectionally and never as a trend.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-toronto.png",
        alt: "Live Toronto road safety dashboard with neighbourhood map and yearly trend",
        caption: "Live dashboard — neighbourhood map, yearly trend, and when and where people are hurt",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/toronto-mobility-overview.png",
        alt: "Toronto Mobility Intelligence dashboard overview with KSI totals, annual trend, and road-user involvement charts",
        caption: "Dashboard prototype — Overview page",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/toronto-mobility-where.png",
        alt: "Toronto Mobility Intelligence dashboard page comparing raw collision counts with land-area density by neighbourhood",
        caption: "Where — raw count and density ranked side by side",
        width: 1440,
        height: 900,
      },
    ],
  },
  /* ── Machine Learning & Data Science ── */

  {
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    category: "Machine learning",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    summary:
      "Blanket retention discounts burn budget on customers who were never leaving. This system finds who is worth an offer, which offers pay for themselves, and why each customer is flagged.",
    tags: ["XGBoost", "SHAP", "Optuna", "FastAPI", "Streamlit"],
    links: {
      github:
        "https://github.com/suryalionael/Lionael-Surya/tree/main/machine-learning/customer-churn-prediction-telecom",
      dashboard: "https://telco-churn-lionael.vercel.app",
    },
    metrics: [
      { value: "0.847", label: "ROC-AUC on holdout" },
      { value: "86.5%", label: "simulated campaign ROI" },
      { value: "0.657", label: "PR-AUC under class imbalance" },
    ],
    architecture: {
      nodes: [
        {
          id: "data",
          label: "Data & validation",
          tech: "schema + quality checks",
          detail:
            "Raw telecom data is downloaded by script and passed through schema and quality validation, with a generated validation report — the pipeline starts by proving its inputs.",
        },
        {
          id: "features",
          label: "Feature engineering",
          tech: "custom transformers",
          detail:
            "Robust preprocessing and custom feature engineering, built to run identically in training and inference.",
        },
        {
          id: "training",
          label: "Training & tuning",
          tech: "4 models · Optuna",
          detail:
            "Logistic regression, random forest, LightGBM, and XGBoost compared under cross-validation, then Optuna hyperparameter search on the winner.",
        },
        {
          id: "calibration",
          label: "Calibration & ROI",
          tech: "threshold optimization",
          detail:
            "Probabilities are calibrated, then the decision threshold is tuned to maximize simulated dollars saved — accounting for incentive costs — rather than an abstract metric.",
        },
        {
          id: "explain",
          label: "Explainability",
          tech: "SHAP",
          detail:
            "Global and per-customer SHAP attributions, so the retention team sees why a customer is flagged, not just that they are.",
        },
        {
          id: "serving",
          label: "Serving",
          tech: "FastAPI · Streamlit · drift",
          detail:
            "A REST API with /predict and /drift endpoints plus a stakeholder dashboard, with a serialized drift reference profile for production monitoring.",
        },
      ],
      foundation: [
        "GitHub Actions CI",
        "Docker",
        "drift reference profiling",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Winning a telecom customer costs several times more than keeping one, but discounting everyone wastes money on people who were staying anyway. The useful question is not who might churn. It is which interventions are worth their cost.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "A model's job ends at a probability. A system's job ends at a decision. So I carried it all the way: probabilities are calibrated before any threshold is set, the threshold maximizes net savings after incentive costs, and every flag comes with the reasons behind it.",
        ],
      },
      {
        heading: "The value",
        body: [
          "In simulation, a net saving of about $20,000 and 86.5% campaign ROI against doing nothing, at 0.847 ROC-AUC and 0.657 PR-AUC on holdout. The public dashboard lets anyone move the retention-offer threshold and watch the savings change, or score a customer in the browser with a calibrated logistic model (0.850 ROC-AUC on held-out data).",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The savings and ROI are simulated. I later rebuilt the model with a stricter evaluation as Churn Model Check, so its figures differ from the ones here.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-churn.png",
        alt: "Live telco churn dashboard with churn by tenure and campaign economics",
        caption: "Live dashboard — churn by tenure, campaign economics, and an in-browser customer scorer",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/customer-churn.png",
        alt: "Customer Churn Prediction GitHub repository with system architecture",
        caption: "GitHub repository — end-to-end churn prediction system with XGBoost and SHAP",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "churn-model-check",
    title: "Churn Model Check",
    category: "Model evaluation",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    summary:
      "A good score doesn't tell you when a model is wrong. I rebuilt my churn model around one question, can you trust it, and published where the answer is no.",
    tags: ["scikit-learn", "calibration", "nested CV", "FastAPI", "JavaScript"],
    links: {
      dashboard: "https://churn-model-lionael.vercel.app",
    },
    metrics: [
      { value: "26.7%", label: "predicted to leave; 26.5% did" },
      { value: "0.842", label: "ROC-AUC on 1,409 test customers" },
      { value: "42 of 45", label: "contract leavers missed, its main weakness" },
    ],
    architecture: {
      nodes: [
        {
          id: "data",
          label: "Data",
          tech: "IBM Telco sample",
          detail:
            "7,043 customers of a fictional telecom company. A script downloads the file, verifies its checksum and rejects impossible values. 1,409 customers are held out for testing.",
        },
        {
          id: "compare",
          label: "Model comparison",
          tech: "4 models · nested CV",
          detail:
            "Logistic regression, random forest, LightGBM and XGBoost go through the same nested cross-validation, with tuning kept inside each fold. The gaps between them are small.",
        },
        {
          id: "calibrate",
          label: "Calibration",
          tech: "no class weights",
          detail:
            "Weighting leavers more heavily pushed the average prediction to 41.6% when 26.5% left. Dropping the weights fixed it, with no correction step needed.",
        },
        {
          id: "explain",
          label: "Reasons",
          tech: "exact contributions",
          detail:
            "Each score splits exactly into what every answer added. The monthly bill is left out: the services a customer has explain 99.9% of it, so the data can't show a price effect.",
        },
        {
          id: "dashboard",
          label: "Public dashboard",
          tech: "static page · Vercel",
          detail:
            "Move the cut-off to see who is found, missed or wrongly flagged. Open a customer and change their answers. The model runs in the browser, and tests check its scores match Python's.",
        },
      ],
      foundation: ["pytest · Node tests", "GitHub Actions CI", "FastAPI service"],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "A retention team acts on probabilities. If a model says 40% and the truth is 20%, the budget goes to the wrong people, and a ranking score like ROC-AUC won't reveal it.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "My earlier Customer Churn Prediction project went from a model to a campaign decision. This one goes back and checks the model itself: whether its probabilities come true, who it fails, and what it can't answer.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Its probabilities hold up. At the default 40% cut-off it finds 246 of 374 leavers and raises 175 false alarms. It also shows a clear blind spot: of 45 customers who left a one- or two-year contract, it missed 42.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "I chose logistic regression over the model my own selection rule picked, a random forest, after seeing the scores. Tuned XGBoost was slightly more accurate still. I gave that up for scores that split exactly into reasons.",
          "The test set isn't fresh: it includes customers used to test the earlier version, and it was scored more than once. The default cut-off rests on assumed campaign costs.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-churn-check.png",
        alt:
          "Churn model check dashboard, with predicted churn plotted against actual churn close to the diagonal",
        caption: "Live dashboard: predicted against actual churn on 1,409 test customers",
        width: 1440,
        height: 900,
        wide: true,
      },
    ],
  },
  {
    slug: "retail-demand-forecasting",
    title: "Retail Demand Forecasting",
    category: "Forecasting",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    summary:
      "A forecast only helps if it beats what a planner would do anyway and its mistakes are the cheap kind. Four forecasters tested fairly, with the catch shown: the most accurate one under-orders.",
    tags: ["Prophet", "XGBoost", "pandas", "Docker", "pytest"],
    links: {
      github: "https://github.com/suryalionael/Retail-Demand-Forecasting",
      dashboard: "https://retail-forecasting-lionael.vercel.app",
    },
    metrics: [
      { value: "−30%", label: "WAPE vs seasonal naive, top 20 SKUs" },
      { value: "61%", label: "of actual demand forecast by XGBoost" },
      { value: "3,360", label: "SKU-days scored walk-forward" },
    ],
    architecture: {
      nodes: [
        {
          id: "data",
          label: "Transactions",
          tech: "UCI Online Retail II",
          detail:
            "Real retail transactions cleaned and aggregated to SKU-level demand series — the messy step most forecasting demos skip.",
        },
        {
          id: "backtest",
          label: "Backtesting framework",
          tech: "walk-forward",
          detail:
            "Every model is evaluated with walk-forward validation: train on the past, predict the next window, roll forward. No future information ever leaks into a forecast.",
        },
        {
          id: "baseline",
          label: "Naive seasonal baseline",
          tech: "the bar to beat",
          detail:
            "A seasonal-naive forecast is the honest baseline — if a sophisticated model can't beat last season's pattern, it doesn't deserve to ship.",
        },
        {
          id: "models",
          label: "Candidate models",
          tech: "Prophet · XGBoost",
          detail:
            "A 28-day moving average, Prophet with the repo's configuration, and a global direct multi-horizon XGBoost on engineered lag features. XGBoost wins on error; Prophet loses to the plain moving average.",
        },
        {
          id: "eval",
          label: "Evaluation",
          tech: "MAE · WAPE · bias",
          detail:
            "Multiple error metrics reported side by side — including bias, which tells an inventory planner whether the model systematically over- or under-orders.",
        },
      ],
      foundation: [
        "GitHub Actions CI",
        "ruff + black",
        "Docker-ready",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Order too little and you stock out. Order too much and capital sits on shelves. For any forecasting system the real question is whether it beats the naive approach a planner would use anyway, and what its mistakes cost.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "I built the evaluation first and the models second. Four forecasters predict the same 20 SKUs from the same dates, and are judged out of sample on error and bias, not on preference. Bias sits next to accuracy because over- and under-stocking do not cost the same.",
        ],
      },
      {
        heading: "The value",
        body: [
          "XGBoost cuts error by 30% against seasonal naive (WAPE 1.14 to 0.80) and is best on 18 of 20 SKUs. But it forecasts only 61% of what customers ordered, because it predicts a typical day and skips wholesale spikes. A planner would feel that as stock-outs. Seeing both numbers is the point: accuracy alone would have hidden the cost.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "An earlier version of this project claimed an 87% error cut. Re-running it like for like showed that figure compared the baseline on ten SKUs combined against XGBoost on one SKU, one step ahead. The README, this page and the live dashboard now carry the corrected number.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-retail.png",
        alt: "Live retail demand forecasting dashboard with forecasts against actual sales and a model scoreboard",
        caption: "Live dashboard — four forecasters against what sold, with accuracy and bias side by side",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "youtube-trending",
    title: "YouTube Trending",
    category: "Exploratory analysis",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: true,
    summary:
      "Creator advice says shout in the title, add an emoji, post at the right hour. 2.9M trending entries across 11 countries put those rules to a test, and none of them holds up.",
    tags: ["pandas", "DuckDB", "SciPy", "Effect sizes", "Data viz"],
    links: {
      github: "https://github.com/suryalionael/youtube-trending-eda",
      dashboard: "https://youtube-trending-eda.vercel.app",
    },
    metrics: [
      { value: "488.9K", label: "distinct trending videos, 11 countries" },
      { value: "89.7%", label: "trend in one country only" },
      { value: "0 of 5", label: "title and timing rules that help views" },
    ],
    architecture: {
      nodes: [
        {
          id: "data",
          label: "Trending lists",
          tech: "Kaggle · 11 country CSVs",
          detail:
            "Daily trending lists for 11 countries, August 2020 to April 2024 — 2,905,678 list entries. Collection paused after April 2024, so later rows are excluded rather than mixed in.",
        },
        {
          id: "model",
          label: "Video-level table",
          tech: "DuckDB · pandas",
          detail:
            "Entries collapse to one row per video and country: first and last day on the list, peak views, title traits, and publish time in UTC.",
        },
        {
          id: "overlap",
          label: "Cross-country overlap",
          tech: "11 × 11 matrix",
          detail:
            "For each country, the share of its trending videos that also trended in every other country — the view that shows trending is local.",
        },
        {
          id: "claims",
          label: "Claims tested",
          tech: "Cohen's d on log views",
          detail:
            "ALL CAPS, emoji, question marks, long titles, and a weekday \"golden hour\" each compared against videos without the trait, reported as an effect size, not a p-value that a 500K-row sample makes trivially small.",
        },
        {
          id: "web",
          label: "Live dashboard",
          tech: "static JSON · SVG",
          detail:
            "A build script exports a 13 KB summary; the dashboard renders it with no server and filters by country in the browser.",
        },
      ],
      foundation: ["pytest", "reproducible build script", "Vercel"],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Creators are told to write in ALL CAPS, add an emoji, ask a question, post in a golden hour. Advice like that is repeated far more often than it is tested, and following it changes how people write for no proven gain.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Trending lists from 11 countries made the rules testable. I report effect sizes instead of p-values, because with half a million videos every difference is \"significant\" and says nothing about whether it matters.",
        ],
      },
      {
        heading: "The value",
        body: [
          "None of the five title and timing rules helps views. ALL CAPS (d = −0.15), question marks (d = −0.20) and titles over 70 characters (d = −0.15) all come with fewer views, and the weekday \"golden hour\" yields more trending videos but 6% fewer views each: it shows when people upload, not what performs. Trending is also local: 89.7% of trending videos trend in only one country.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "The original write-up reported a real golden-hour effect, from a notebook whose outputs were never saved. Re-running it end to end overturned that claim, and the README now says so.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/dash-youtube.png",
        alt: "Live YouTube trending dashboard with a cross-country overlap heat map",
        caption: "Live dashboard — which countries share a trending list, and how far videos travel",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    slug: "floodcast-jakarta",
    title: "FloodCast Jakarta",
    category: "Machine learning",
    group: "Machine Learning & Data Science",
    discipline: "Data Science & ML",
    year: "2026",
    live: false,
    summary:
      "Jakarta's flood warnings are district-level and often too late to evacuate a neighbourhood. FloodCast gives responders a probability per neighbourhood, hours ahead, in plain Bahasa Indonesia.",
    tags: ["XGBoost", "Optuna", "SHAP", "Leaflet", "Python"],
    links: {
      github:
        "https://github.com/suryalionael/Lionael-Surya/tree/main/case-studies/flood-risk-datathon-2026",
    },
    metrics: [
      { value: "3", label: "forecast horizons — 6/12/24 h" },
      { value: "15", label: "pilot neighbourhoods" },
      { value: "≥70%", label: "recall constraint on alerts" },
    ],
    architecture: {
      nodes: [
        {
          id: "sources",
          label: "Data sources",
          tech: "BMKG · floodgates · DEM",
          detail:
            "Three real-world sources fused: BMKG rainfall, Jakarta floodgate telemetry, and digital elevation terrain data for the Ciliwung corridor.",
        },
        {
          id: "features",
          label: "Feature pipeline",
          tech: "modular Python package",
          detail:
            "A layered flood_risk package with separate modules for ingestion, feature engineering, evaluation, and explainability — competition code structured like a system.",
        },
        {
          id: "model",
          label: "Multi-horizon models",
          tech: "XGBoost · Optuna",
          detail:
            "Separate calibrated XGBoost models for 6, 12, and 24-hour horizons, tuned with 30–50 Optuna trials each and early stopping.",
        },
        {
          id: "explain",
          label: "Explainability",
          tech: "SHAP · Bahasa Indonesia",
          detail:
            "Per-prediction SHAP attributions rendered as plain-language advisories in Bahasa Indonesia — for residents and emergency responders, not data scientists.",
        },
        {
          id: "dashboard",
          label: "Map dashboard",
          tech: "Leaflet · offline",
          detail:
            "An interactive dark-mode map with horizon toggles, per-neighbourhood detail, and audience-specific advisories — deployable fully offline with one command, because disaster tooling can't assume connectivity.",
        },
      ],
      foundation: [
        "Azure Functions endpoints — predict · advisory · health",
        "threshold sweep with recall floor",
        "class imbalance handled explicitly",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Jakarta floods every rainy season, and the Ciliwung corridor is among the hardest hit. Early warning is district-level and often arrives too late for neighbourhood evacuation. Responders need probabilities per kelurahan, hours ahead.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "It began as a datathon entry, and I treated the constraints as design decisions. A missed flood costs more than a false alarm, so alerts are tuned to keep at least 70% recall: a policy choice written in code. The dashboard runs fully offline, because disaster tooling that fails during the disaster it predicts is decoration.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Calibrated flood probabilities at 6, 12 and 24 hours for 15 pilot neighbourhoods, mapped to the four alert levels responders already use (Aman to Awas) and explained in Bahasa Indonesia for residents and emergency teams, not data scientists.",
        ],
      },
      {
        heading: "Worth knowing",
        body: [
          "This is a pilot built under datathon constraints, covering 15 neighbourhoods. Flood events occur in only about 2 to 8% of hours, so imbalance is handled explicitly in training and in the alert threshold.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/floodcast-jakarta.png",
        alt: "FloodCast Jakarta GitHub repository with flood risk prediction documentation",
        caption: "GitHub repository — calibrated multi-horizon XGBoost with SHAP in Bahasa Indonesia",
        width: 1440,
        height: 900,
      },
    ],
  },

  /* ── Client Software & Websites ── */

  {
    slug: "aspen-training-centre",
    title: "Aspen Training Centre",
    category: "Client website",
    group: "Client Software & Websites",
    discipline: "Full Stack",
    year: "2025",
    live: true,
    summary:
      "For a vocational training centre, the website is the first impression and often the deciding one. A fast, clear site that takes prospective students from question to application, built without a framework.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    links: {
      demo: "https://aspentrainingcentre.ca",
    },
    metrics: [
      { value: "Live", label: "in production" },
      { value: "1", label: "responsive site" },
      { value: "2025", label: "launched" },
    ],
    architecture: {
      nodes: [
        {
          id: "site",
          label: "Static site",
          tech: "HTML · CSS · JavaScript",
          detail:
            "Hand-coded responsive marketing website with semantic HTML, modern CSS layout (flexbox and grid), and vanilla JavaScript for navigation and form handling. No framework — the right tool for a content-focused brochure site.",
        },
        {
          id: "hosting",
          label: "Hosting",
          tech: "Netlify",
          detail:
            "Deployed on Netlify with a custom domain, automated SSL, and serverless form handling for admissions inquiries.",
        },
      ],
      foundation: [
        "Semantic HTML",
        "Responsive design",
        "Mobile-first",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Prospective students compare training options, often on a phone, and need to find programs, courses and how to apply without hunting. For a training centre the website is frequently the first contact and the one that decides.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Content clarity and speed matter more than cleverness here. Plain HTML, CSS and JavaScript means fast loads and nothing extra to maintain or break, which is the right size for a content-focused site.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Live as the centre's main online presence, with positive client feedback on the improved mobile experience and the clearer way the programs and admissions information are organized.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/aspen-training-centre.png",
        alt: "Aspen Training Centre homepage showing hero section and program overview",
        caption: "Production website — responsive marketing site for a vocational training centre",
        width: 1440,
        height: 1000,
      },
    ],
  },
  {
    slug: "delta-harvest-festival",
    title: "Delta Harvest Festival",
    category: "Client website",
    group: "Client Software & Websites",
    discipline: "Full Stack",
    year: "2026",
    live: true,
    summary:
      "A heritage festival depends on people knowing what is on, where, and how to get in. One site for the Delta Mill Society's programme, venues and tickets, in the spirit of the event.",
    tags: ["HTML", "CSS", "JavaScript", "Event Website"],
    links: {
      demo: "https://deltaharvestfestival.ca",
    },
    metrics: [
      { value: "Live", label: "in production" },
      { value: "2", label: "historic venues featured" },
      { value: "2026", label: "launched" },
    ],
    architecture: {
      nodes: [
        {
          id: "site",
          label: "Static site",
          tech: "HTML · CSS · JavaScript",
          detail:
            "A multi-section festival website with scroll-based narrative layout, embedded maps, countdown timer, and performance schedule. Built with plain HTML, CSS, and JavaScript — a content-rich event site that doesn't need a framework.",
        },
        {
          id: "hosting",
          label: "Hosting",
          tech: "Netlify",
          detail:
            "Deployed on Netlify with a custom domain and automated SSL. Served statically with no backend dependencies.",
        },
      ],
      foundation: [
        "Semantic HTML",
        "Responsive design",
        "SEO optimization",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "The Delta Mill Society's Harvest Festival runs for one weekend at the Old Stone Mill and Old Town Hall. Visitors need the programme, venue details and ticket information quickly, and every question the site answers is one the organizers don't have to.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "The site had to feel like the event. Scroll-driven storytelling, large type and historical imagery carry the heritage atmosphere, while the schedule and the maps stay one tap away.",
        ],
      },
      {
        heading: "The value",
        body: [
          "The festival's primary information source and promotional tool, with downloadable schedules and integrated venue maps.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/delta-harvest-festival.png",
        alt: "Delta Harvest Festival homepage showing the weekend event and venue information",
        caption: "Production website — heritage festival site for the Delta Mill Society",
        width: 1440,
        height: 1000,
      },
    ],
  },
  {
    slug: "nel-coloma-moya-portfolio",
    title: "Nel Coloma-Moya Portfolio",
    category: "Client website",
    group: "Client Software & Websites",
    discipline: "Full Stack",
    year: "2026",
    live: true,
    summary:
      "Decades of teaching, research and community work needed one navigable home. A portfolio for a human geographer and educator that serves students, colleagues and conference organizers alike.",
    tags: ["HTML", "CSS", "JavaScript", "Academic Portfolio"],
    links: {
      demo: "https://nelcoloma-moya.ca",
    },
    metrics: [
      { value: "Live", label: "in production" },
      { value: "9", label: "content sections" },
      { value: "2026", label: "launched" },
    ],
    architecture: {
      nodes: [
        {
          id: "site",
          label: "Static site",
          tech: "HTML · CSS · JavaScript",
          detail:
            "A multi-section academic portfolio with tabbed navigation, interactive timeline, and content modules. Built with vanilla HTML, CSS, and JavaScript — a content-rich site that doesn't need a JavaScript framework.",
        },
        {
          id: "hosting",
          label: "Hosting",
          tech: "Netlify",
          detail:
            "Deployed on Netlify with a custom domain and automated SSL. All content is statically served.",
        },
      ],
      foundation: [
        "Semantic HTML",
        "Responsive design",
        "Accessible navigation",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "An academic's reputation is spread across courses, research, events and community work. Students, colleagues, conference organizers and collaborators each look for something different, and each should find it without wading through the rest.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "Content hierarchy came first. Nine sections, an interactive timeline of her educational journey, a teaching history and an events archive are structured so decades of work stay navigable instead of overwhelming.",
        ],
      },
      {
        heading: "The value",
        body: [
          "Her primary academic presence online, bringing teaching, research, community-building and publications together in one accessible, well-organized place.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/nel-coloma-moya.png",
        alt: "Nel Coloma-Moya portfolio homepage showing biography and navigation",
        caption: "Production website — academic portfolio for a human geographer and educator",
        width: 1440,
        height: 1000,
      },
    ],
  },

  /* ── Automation & Productivity ── */

  {
    slug: "cv-generator",
    title: "Employee CV Generator",
    category: "Automation",
    group: "Automation & Productivity",
    discipline: "Automation",
    year: "2025",
    live: false,
    summary:
      "Assembling employee CVs by hand is slow and error-prone. A menu button now gives the HR team at PT Magna Solusi Indonesia every CV in PDF and Word, the same way every time.",
    tags: ["Google Apps Script", "Drive API", "Docs API", "Sheets"],
    links: {
      github:
        "https://github.com/suryalionael/Lionael-Surya/tree/main/software-products/cv-generator-gas",
    },
    metrics: [
      { value: "0", label: "AI or external APIs — deterministic" },
      { value: "2", label: "formats per employee — PDF + DOCX" },
      { value: "per-field", label: "source prioritization" },
    ],
    architecture: {
      nodes: [
        {
          id: "sources",
          label: "Sources",
          tech: "Drive · Form responses",
          detail:
            "Employee documents in Drive folders and project experience in a Google Form responses sheet — the data as HR actually keeps it.",
        },
        {
          id: "repos",
          label: "Repositories",
          tech: "data access layer",
          detail:
            "Dedicated repository classes parse Drive folders, spreadsheets, and the control panel — the only code that knows where data lives.",
        },
        {
          id: "aggregate",
          label: "Aggregation",
          tech: "per-field priority",
          detail:
            "Each CV field resolves through a priority chain — form answer, then project spreadsheet, then existing CV, then default — per field, not per document, so partial sources still produce complete CVs.",
        },
        {
          id: "template",
          label: "Template engine",
          tech: "placeholder + block cloning",
          detail:
            "Populates a branded template copy with placeholder substitution and repeating-block cloning for variable-length sections like project history.",
        },
        {
          id: "export",
          label: "Export",
          tech: "PDF + DOCX",
          detail:
            "Both formats generated per employee into organized Drive folders, triggered from a Sheets menu — HR never opens the script editor.",
        },
      ],
      foundation: [
        "layered architecture — controllers · services · repositories",
        "runAllTests() per-module test suite",
        "in real use at PT Magna Solusi Indonesia",
      ],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "HR at PT Magna Solusi Indonesia was assembling employee CVs by hand from Drive documents, form responses and old CVs. That is slow, repeated for every request, and a CV is a document people rely on, so mistakes matter.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "It was my first software used by people who weren't me, and the constraints shaped it: HR can't touch code, and the output has to be deterministic and auditable. So there is no AI and no external API, only structured logic that behaves the same way every time. It is layered and tested because the next person to maintain it won't be the person who wrote it.",
        ],
      },
      {
        heading: "The value",
        body: [
          "HR runs it from a spreadsheet menu and gets a PDF and a DOCX per employee. Sources are prioritized field by field, so one missing form answer doesn't block a CV and partial data still produces a complete document. In real use at PT Magna Solusi Indonesia.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/cv-generator.png",
        alt: "Employee CV Generator GitHub repository with layered architecture documentation",
        caption: "GitHub repository — Google Apps Script with controllers, services, and repositories",
        width: 1440,
        height: 900,
      },
    ],
  },
  /* ── Research & Simulation ── */

  {
    slug: "elevator-simulation",
    title: "Elevator Simulation",
    category: "Simulation",
    group: "Research & Simulation",
    discipline: "Research & Simulation",
    year: "2026",
    live: false,
    summary:
      "Elevator capacity is a one-time capital decision with a permanent consequence. A simulation shows what each extra elevator really buys in waiting time, so the choice rests on numbers.",
    tags: ["Python", "SimPy", "NumPy", "matplotlib"],
    links: {
      github:
        "https://github.com/suryalionael/BDA450-Elevator-Simulation-Cost-vs-Waiting-Time",
    },
    metrics: [
      { value: "1–3", label: "elevator configurations compared" },
      { value: "P95", label: "waiting-time percentiles, not just means" },
      { value: "NHPP", label: "realistic time-varying demand" },
    ],
    architecture: {
      nodes: [
        {
          id: "demand",
          label: "Passenger demand",
          tech: "non-homogeneous Poisson",
          detail:
            "Arrivals follow a non-homogeneous Poisson process — morning rush, lunch spikes, evening exodus — because uniform demand would make every configuration look fine.",
        },
        {
          id: "engine",
          label: "Simulation engine",
          tech: "SimPy DES",
          detail:
            "A discrete-event simulation advancing through passenger arrivals, boarding, travel, and departure events rather than fixed time steps.",
        },
        {
          id: "policy",
          label: "Elevator policy",
          tech: "cooperative SCAN",
          detail:
            "Elevators run a cooperative SCAN algorithm — the disk-scheduling classic applied to floors — coordinating so they don't all chase the same call.",
        },
        {
          id: "metrics",
          label: "Service metrics",
          tech: "wait · trip · fairness",
          detail:
            "Queue-to-board waiting time, full trip time, extreme delays, and fairness across floors — reported as distributions and percentiles, not just averages.",
        },
        {
          id: "decision",
          label: "Cost vs service",
          tech: "the actual question",
          detail:
            "Each added elevator is capital cost; each removed one is passenger time. The simulation quantifies the trade so the decision is a judgment about numbers, not a guess.",
        },
      ],
      foundation: ["SimPy 4", "course project — BDA450, Seneca"],
    },
    sections: [
      {
        heading: "Why it matters",
        body: [
          "Undersize and tenants wait every day. Oversize and the building paid for steel it didn't need. Queueing behaviour is famously counterintuitive, so intuition is a poor guide to how many elevators a five-floor commercial building actually needs.",
        ],
      },
      {
        heading: "Why I built it",
        body: [
          "It started as a course project (BDA450 at Seneca), and I treated it as a real question: one, two or three elevators? Demand follows a morning rush, lunch spikes and an evening exodus, because uniform arrivals would make every option look fine. Results are percentiles, not just averages, because a mean wait of 40 seconds means nothing to the person who waited six minutes.",
        ],
      },
      {
        heading: "The value",
        body: [
          "A cost-versus-service frontier: how much waiting time each additional elevator buys, including its effect on worst-case delays and fairness across floors. It doesn't make the decision. It makes the trade-offs visible so the decision can be a judgment about numbers.",
        ],
      },
    ],
    images: [
      {
        src: "/projects/elevator-simulation.png",
        alt: "Elevator Simulation GitHub repository with discrete-event simulation documentation",
        caption: "GitHub repository — SimPy discrete-event simulation comparing elevator configurations",
        width: 1440,
        height: 900,
      },
    ],
  },
];

// The four strongest systems lead the Work section; everything else
// lives in the archive table.
const FEATURED_ORDER = [
  "teamwell",
  "streaming-clickstream-pipeline",
  "fraudlens",
  "nutrition-priority-index",
];

export const featuredProjects = FEATURED_ORDER.map((slug) =>
  projects.find((p) => p.slug === slug && p.featured),
).filter((p): p is Project => p !== undefined);

/** Free public tools visitors can use right away. */
export const tryItProjects = projects.filter((p) => p.tryIt);

/** Everything outside the two card grids, newest first. */
export const archiveProjects = projects
  .filter((p) => !FEATURED_ORDER.includes(p.slug) && !p.tryIt)
  .sort((a, b) => b.year.localeCompare(a.year));

/** Reading order for prev/next navigation: cards first, then archive. */
export const orderedProjects = [
  ...featuredProjects,
  ...tryItProjects,
  ...archiveProjects,
];

export function adjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const i = orderedProjects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: orderedProjects[i - 1] ?? null,
    next: orderedProjects[i + 1] ?? null,
  };
}

/** The one outbound "see it running" link: a live dashboard or a live site. */
export function liveLink(
  project: Project,
): { href: string; label: string } | null {
  if (project.links.dashboard)
    return { href: project.links.dashboard, label: "Dashboard" };
  if (project.links.demo) return { href: project.links.demo, label: "Live" };
  return null;
}
