import Link from "next/link";
import { currentIssue, journalInfo } from "@/data/journal";

export default function CurrentIssuePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-38px_rgba(15,23,42,0.35)] md:p-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Current issue
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Volume {currentIssue.volume}, Issue {currentIssue.issue} —{" "}
              {currentIssue.month} {currentIssue.year}
            </h1>
            <p className="mt-2 max-w-3xl text-base text-slate-600">
              Theme: {currentIssue.theme}. {currentIssue.published}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#papers"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Jump to papers
            </a>
            <Link
              href="/archive"
              className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300"
            >
              Browse archive
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
        <div className="space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:p-8">
          <div className="text-sm font-semibold text-slate-900">Issue details</div>
          <div className="grid gap-2 text-sm text-slate-700">
            <div>Publication date: {currentIssue.published}</div>
            <div>ISSN: {journalInfo.issn}</div>
            <div>DOI prefix: {journalInfo.doiPrefix}</div>
            <div>Theme: {currentIssue.theme}</div>
          </div>
        </div>
        <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_20px_55px_-40px_rgba(15,23,42,0.65)] md:p-8">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-200">
            Citation format
          </div>
          <p className="text-sm text-slate-100/90">
            Author(s), “Paper title,” <span className="font-semibold">{journalInfo.shortTitle}</span>, vol. {currentIssue.volume}, no.{" "}
            {currentIssue.issue}, pp. xx–yy, {currentIssue.year}. doi:{journalInfo.doiPrefix}/xxxx.
          </p>
          <div className="text-xs text-slate-300">
            Replace pp. and DOI suffix with the values listed per paper.
          </div>
        </div>
      </section>

      <section id="papers" className="space-y-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            Papers in this issue
          </h2>
          <div className="flex flex-wrap gap-2 text-xs text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1">
              Open access
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1">
              DOI ready
            </span>
          </div>
        </div>
        <div className="space-y-4">
          {currentIssue.papers.map((paper, idx) => (
            <article
              key={paper.doi}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    Paper {idx + 1}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    {paper.pages} · DOI {paper.doi}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={paper.pdfUrl}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300"
                  >
                    PDF (camera-ready)
                  </a>
                  <a
                    href="#"
                    className="rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                  >
                    Download citation
                  </a>
                </div>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                {paper.title}
              </h3>
              <p className="text-sm text-slate-600">{paper.authors}</p>
              <p className="mt-3 text-sm text-slate-700">{paper.abstract}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {paper.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

