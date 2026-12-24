import { SplitHeading } from "@/components/split-heading";
import { Timeline } from "@/components/timeline";
// Source of truth: the role-specific resumes in /public/resumes.
// Most recent first.
const roles = [
  {
    years: "Dec 2026 — present",
    org: "Seneca Works, Seneca Polytechnic",
    place: "Toronto, Canada",
    role: "HELIX Peer",
    summary:
      "A HELIX Peer role at Seneca Works, delivering student-centred drop-in services for students and alumni.",
    points: [
      "Support events, workshops, and student engagement activities.",
      "Assist with administrative and operational tasks.",
      "Promote HELIX opportunities and encourage student participation.",
    ],
    stack: [],
  },
  {
    years: "Oct 2026 — present",
    org: "Aspen Training Centre",
    place: "Remote",
    role: "Software Developer",
    points: [
      "Develop an internal work platform independently, built with Next.js and Supabase and used by staff daily, across 131 commits and 40+ migrations.",
      "Redesigned its AI assistant with an intent classifier that answers the 10 most common questions in 1–2 SQL queries without an LLM call, while grounding the rest in pgvector retrieval. Verified through 25 unit tests and Playwright E2E tests.",
    ],
    stack: [],
  },
  {
    years: "Sep 2026 — present",
    org: "Seneca Works, Seneca Polytechnic",
    place: "Toronto, Canada",
    role: "Career Peer",
    summary:
      "A part-time role in Seneca's career centre, helping students and alumni get their applications ready.",
    points: [
      "Review resumes and cover letters and give written feedback on clarity and accuracy.",
      "Direct students and alumni to job-board access and career resources; support Career Threads workshops and events.",
      "Keep student-support records up to date in SharePoint.",
    ],
    stack: [],
  },
  {
    years: "Apr — Aug 2026",
    org: "Themas Consulting",
    place: "Jakarta, Indonesia",
    role: "Software Development Intern",
    points: [
      "Built a hotel management system during a 5-month internship, translating hotel operations requirements into working features.",
      "Tested and debugged features throughout development, collaborating with the team to resolve defects before delivery.",
    ],
    stack: [],
  },
  {
    years: "Jul 2025 — Oct 2026",
    org: "QuickRN Canada",
    place: "Remote",
    role: "Web Development and Data Operations",
    summary:
      "QuickRN is a nursing-education company. I started on exam-prep content data and website support, then moved into building the team's software.",
    points: [
      "Built the team's internal work platform solo — tasks, kanban, and documentation, used daily — with Supabase row-level security, versioned migrations, and Playwright end-to-end tests.",
      "Delivered three production websites from concept to deployment, turning non-technical stakeholders' needs into requirements and maintaining each site after launch.",
      "Maintain WordPress content, troubleshoot website and online-course access issues, and document each fix for customer inquiries.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Playwright", "Vercel", "WordPress"],
    learned:
      "Building for real users meant working with non-technical stakeholders, figuring out what they actually need, and maintaining things after launch. That full cycle was valuable.",
  },
  {
    years: "Aug 2025 — Sep 2026",
    org: "PERMIKA Toronto",
    place: "Toronto, Canada",
    role: "IT & Media Strategy Associate",
    summary:
      "IT and media work for PERMIKA Toronto, a volunteer-run Indonesian student organization.",
    points: [
      "Built and maintained internal tools for event management and member engagement.",
      "Led the social media campaign for League of Toronto 2026, the organization's annual event, coordinating a team of ten from planning through delivery.",
    ],
    stack: [],
    learned:
      "Working with volunteers taught me that leading without authority requires earning trust rather than relying on hierarchy.",
  },
  {
    years: "Jun — Aug 2025",
    org: "CV. Veda Sakti Dharma",
    place: "Jakarta, Indonesia",
    role: "Software Engineering Intern",
    summary: "My first internship: internal payroll software at a small firm.",
    points: [
      "Developed and tested a Python application that automates PPh 21 (Indonesian income tax) calculations and payslip generation.",
      "Validated outputs against payroll records and debugged calculation issues before reporting; organized payroll data to make reporting more efficient.",
    ],
    stack: ["Python"],
    learned:
      "Payroll software needs to be correct every time. That was a good standard to learn early.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1120px] px-6 py-28 md:py-36">
        <p data-reveal data-scramble className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
          Experience
        </p>
        <SplitHeading
          className="mt-4 text-5xl font-medium tracking-[-0.03em] md:text-6xl"
          text="The journey so far."
        />
        <p data-reveal className="mt-5 max-w-[36rem] text-lg leading-relaxed text-neutral-400">
          Seven roles, most recent first.
        </p>

        <Timeline className="mt-16">
        <ol className="border-t border-white/[0.06]">
          {roles.map((r) => (
            <li
              key={`${r.org}-${r.role}`}
              data-reveal
              className="grid gap-5 border-b border-white/[0.06] py-12 md:grid-cols-[200px_1fr] md:gap-12"
            >
              <div className="font-mono text-xs leading-6 text-muted md:sticky md:top-28 md:self-start">
                <span className="block text-neutral-300">{r.years}</span>
                <span className="block">{r.place}</span>
              </div>
              <div>
                <h3 className="text-2xl font-medium tracking-tight md:text-[1.75rem]">
                  {r.role}
                </h3>
                <p className="mt-1 text-base text-neutral-300">{r.org}</p>
                {r.summary && (
                  <p className="mt-5 max-w-[40rem] text-lg leading-8 text-neutral-400">
                    {r.summary}
                  </p>
                )}
                <ul className="mt-4 max-w-[40rem] space-y-2.5">
                  {r.points.map((point) => (
                    <li
                      key={point.slice(0, 24)}
                      className="relative pl-5 text-base leading-7 text-neutral-300 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2.5 before:bg-neutral-600"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
                {r.learned && (
                  <p className="mt-6 max-w-[40rem] border-l border-white/10 pl-4 text-base leading-7 text-neutral-400 italic">
                    {r.learned}
                  </p>
                )}
                {r.stack.length > 0 && (
                  <p className="mt-6 font-mono text-[11px] text-neutral-400">
                    {r.stack.join(" · ")}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        </Timeline>
      </div>
    </section>
  );
}
