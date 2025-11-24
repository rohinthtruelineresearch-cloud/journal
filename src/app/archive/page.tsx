"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { archiveIssues } from "@/data/journal";

export default function ArchivePage() {
  const [query, setQuery] = useState("");

  const papers = useMemo(() => {
    return archiveIssues.flatMap((issue) =>
      issue.papers.map((paper) => ({
        ...paper,
        issue,
      }))
    );
  }, []);

  const filtered = papers.filter((paper) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      paper.title.toLowerCase().includes(q) ||
      paper.authors.toLowerCase().includes(q) ||
      paper.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-38px_rgba(15,23,42,0.35)] md:p-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Archive
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Previous volumes and issues
            </h1>
            <p className="mt-2 max-w-3xl text-base text-slate-600">
              Search by author, title, or keywords. Access PDFs and citation-ready
              metadata for every issue.
            </p>
          </div>
          <Link
            href="/current-issue"
            className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300"
          >
            Back to current issue
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900">
              Search the archive
            </div>
            <p className="text-sm text-slate-600">
              Filter by author name, title, or keyword tags.
            </p>
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. microgrids, federated, resilience"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_14px_32px_-28px_rgba(15,23,42,0.6)] focus:border-sky-500 focus:outline-none md:w-96"
          />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
          <div className="text-sm font-semibold text-slate-900">
            Volumes &amp; issues
          </div>
          <div className="space-y-3 text-sm text-slate-700">
            {archiveIssues.map((issue) => (
              <div key={`${issue.volume}-${issue.issue}`}>
                <div className="font-semibold text-slate-900">
                  Vol. {issue.volume} · Issue {issue.issue} — {issue.month}{" "}
                  {issue.year}
                </div>
                <div className="text-slate-600">Theme: {issue.theme}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-semibold text-slate-900">
            {filtered.length} result{filtered.length === 1 ? "" : "s"}
          </div>
          <div className="space-y-4">
            {filtered.map((paper) => (
              <article
                key={`${paper.doi}-${paper.issue.issue}`}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs uppercase tracking-[0.16em] text-slate-500">
                    Vol. {paper.issue.volume} · Issue {paper.issue.issue} ·{" "}
                    {paper.issue.month} {paper.issue.year}
                  </div>
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white">
                    DOI {paper.doi}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {paper.title}
                </h3>
                <p className="text-sm text-slate-600">{paper.authors}</p>
                <p className="mt-2 text-sm text-slate-700">{paper.abstract}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {paper.keywords.map((keyword) => (
                    <span
                      key={`${paper.doi}-${keyword}`}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={paper.pdfUrl}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300"
                  >
                    PDF
                  </a>
                  <a
                    href="#"
                    className="rounded-full bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-700"
                  >
                    Citation
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

