"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { journalInfo } from "@/data/journal";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/guidelines", label: "Guidelines" },
  { href: "/submit", label: "Submit" },
  { href: "/current-issue", label: "Current Issue" },
  { href: "/archive", label: "Archive" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 md:px-10">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-900 text-white shadow-[0_10px_30px_-18px_rgba(15,23,42,0.7)]">
            <span className="text-lg font-semibold">AJ</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">
              {journalInfo.title}
            </div>
            <div className="text-[12px] text-slate-500">
              ISSN {journalInfo.issn} · DOI {journalInfo.doiPrefix}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-2 py-1 shadow-[0_10px_35px_-25px_rgba(15,23,42,0.4)] lg:flex">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  active
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/author"
            className="hidden text-sm font-medium text-slate-600 transition hover:text-slate-900 md:inline-flex"
          >
            Author portal
          </Link>
          <Link
            href="/submit"
            className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_18px_40px_-20px_rgba(3,105,161,0.7)] transition hover:-translate-y-0.5 hover:bg-sky-700"
          >
            Submit paper
          </Link>
        </div>
      </div>

      <div className="lg:hidden">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 pb-4">
          {links.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full border border-slate-200 px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}

