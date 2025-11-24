import Link from "next/link";
import {
  editorialBoard,
  journalInfo,
  reviewerPool,
} from "@/data/journal";

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-38px_rgba(15,23,42,0.35)] md:p-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              About the journal
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              {journalInfo.title}
            </h1>
            <p className="mt-3 max-w-3xl text-base text-slate-600">
              {journalInfo.description} We champion reproducibility, rapid review
              cycles, and practical impact for systems engineers, computer
              scientists, and practitioners.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1">
              ISSN {journalInfo.issn}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1">
              DOI {journalInfo.doiPrefix}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1">
              {journalInfo.frequency}
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:p-8">
          <h2 className="text-xl font-semibold text-slate-900">Focus areas</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {journalInfo.focusAreas.map((area) => (
              <div
                key={area}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="text-sm font-semibold text-slate-900">{area}</div>
                <p className="mt-1 text-sm text-slate-600">
                  Seeking original research, surveys, and high-quality datasets.
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_20px_55px_-40px_rgba(15,23,42,0.65)] md:p-8">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-200">
            Review process
          </div>
          <div className="text-lg font-semibold">
            Transparent, time-boxed editorial decisions.
          </div>
          <ul className="space-y-3 text-sm text-slate-100/90">
            <li>• Desk screening in 48 hours with format feedback</li>
            <li>• Double-blind peer review with 2–3 reviewers</li>
            <li>• Single revision cycle unless major redesign is needed</li>
            <li>• Decision memo sent with actionable feedback</li>
            <li>• DOI minted after acceptance and payment verification</li>
          </ul>
          <div className="pt-2 text-xs text-slate-300">
            We avoid review drift: timelines are monitored and escalations are
            automated.
          </div>
        </div>
      </section>

      <section id="board" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Editorial board
          </h2>
          <Link
            href="/contact"
            className="text-sm font-semibold text-sky-700 transition hover:text-sky-900"
          >
            Contact the office →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {editorialBoard.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-900">
                  {member.name}
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                  {member.role}
                </span>
              </div>
              <div className="mt-2 text-sm text-slate-600">
                {member.affiliation}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Focus: {member.focus}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:grid-cols-[1fr_1.1fr] md:p-10">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-900">
            Peer reviewers
          </h3>
          <p className="text-sm text-slate-600">
            Active, diverse reviewer pool with time-boxed assignments.
          </p>
          <div className="mt-3 grid gap-2">
            {reviewerPool.map((reviewer) => (
              <div
                key={reviewer}
                className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-700"
              >
                {reviewer}
              </div>
            ))}
          </div>
        </div>
        <div id="policies" className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">
            Policies &amp; ethics
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {journalInfo.policies.ethics.map((item) => (
              <PolicyCard key={item} title="Ethics" text={item} />
            ))}
            {journalInfo.policies.plagiarism.map((item) => (
              <PolicyCard key={item} title="Plagiarism" text={item} />
            ))}
            <PolicyCard title="Open access" text={journalInfo.policies.openAccess} />
          </div>
        </div>
      </section>
    </div>
  );
}

function PolicyCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
        {title}
      </div>
      <div className="mt-2 text-sm text-slate-700">{text}</div>
    </div>
  );
}

