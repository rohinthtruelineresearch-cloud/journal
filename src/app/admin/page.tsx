import Link from "next/link";
import {
  acceptanceEmailTemplate,
  doiInfo,
  mockSubmissions,
  paymentInfo,
  reviewerPool,
} from "@/data/journal";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-38px_rgba(15,23,42,0.35)] md:p-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Admin panel (UI)
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Editorial workflows at a glance
            </h1>
            <p className="mt-2 max-w-3xl text-base text-slate-600">
              Manage submissions, assign reviewers, verify payments, and mint DOIs.
              Wire these widgets to your API or admin backend.
            </p>
          </div>
          <Link
            href="/submit"
            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300"
          >
            Back to submissions
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">
              Manage submissions
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
              {mockSubmissions.length} active
            </span>
          </div>
          <div className="space-y-3">
            {mockSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-slate-900">
                    {submission.title}
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                    {submission.status}
                  </span>
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-slate-500">
                  {submission.id} · {submission.received}
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Authors: {submission.authors}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <ActionButton label="Approve" />
                  <ActionButton label="Request revision" />
                  <ActionButton label="Reject" />
                  <ActionButton label="Assign reviewer" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
            <div className="text-sm font-semibold text-slate-900">
              Reviewer assignments
            </div>
            <div className="mt-3 grid gap-2 text-sm text-slate-700">
              {reviewerPool.map((reviewer) => (
                <div
                  key={reviewer}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3"
                >
                  {reviewer}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_20px_55px_-40px_rgba(15,23,42,0.65)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-200">
              DOI &amp; publication
            </div>
            <div className="mt-2 text-lg font-semibold">
              Prefix {doiInfo.prefix}
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-100/90">
              <li>• Generate DOI after acceptance and final PDF upload</li>
              <li>• Push metadata to Crossref within 48 hours</li>
              <li>• Publish online-first and add to archive index</li>
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              <ActionButton label="Generate DOI" dark />
              <ActionButton label="Upload final PDF" dark />
              <ActionButton label="Publish issue" dark />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900">
              Payment verification
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
              {paymentInfo.gateways.join(" · ")}
            </span>
          </div>
          <div className="mt-3 grid gap-2 text-sm text-slate-700">
            <div>Amount: {paymentInfo.currency} {paymentInfo.amount}</div>
            {paymentInfo.verification.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3"
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <ActionButton label="Mark as paid" />
            <ActionButton label="Request receipt" />
            <ActionButton label="Flag for finance" />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
          <div className="text-sm font-semibold text-slate-900">
            Acceptance email template
          </div>
          <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
            <div className="text-xs uppercase tracking-[0.16em] text-slate-500">
              Subject
            </div>
            <div className="text-sm font-semibold text-slate-900">
              {acceptanceEmailTemplate.subject}
            </div>
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              {acceptanceEmailTemplate.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <ActionButton label="Send acceptance" />
            <ActionButton label="Send revisions" />
            <ActionButton label="Send rejection" />
          </div>
        </div>
      </section>
    </div>
  );
}

function ActionButton({ label, dark }: { label: string; dark?: boolean }) {
  return (
    <button
      type="button"
      className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
        dark
          ? "border border-white/30 bg-white/10 text-white hover:bg-white/20"
          : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300"
      }`}
    >
      {label}
    </button>
  );
}

