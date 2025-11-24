import Link from "next/link";
import { doiInfo, journalInfo, paymentInfo } from "@/data/journal";

export default function SubmitPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-38px_rgba(15,23,42,0.35)] md:p-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              Submit your manuscript
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
              Fast-track peer review
            </h1>
            <p className="mt-2 max-w-3xl text-base text-slate-600">
              Desk screening in 48 hours, double-blind review in 10–14 days, and
              DOI-minted online-first publishing. This form is wired for the
              upcoming API; today it collects all metadata required for the
              editorial team.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700">
            DOI prefix: {doiInfo.prefix} · Frequency: {journalInfo.frequency}
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.95fr]">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:p-8">
          <form className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="First name" name="firstName" required />
              <Field label="Last name" name="lastName" required />
              <Field
                label="Email"
                name="email"
                type="email"
                required
                helper="Corresponding author email."
              />
              <Field label="Affiliation" name="affiliation" required />
              <Field label="ORCID" name="orcid" placeholder="0000-0000-0000-0000" />
              <Field label="Country" name="country" />
            </div>

            <Field label="Paper title" name="title" required />
            <Textarea
              label="Abstract"
              name="abstract"
              rows={5}
              required
              helper="200–300 words. Paste plain text; LaTeX supported for math."
            />
            <Field
              label="Keywords"
              name="keywords"
              placeholder="edge computing; trustworthy AI; microgrids"
              helper="Use semicolons to separate keywords."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Funding (optional)" name="funding" />
              <Field label="Conflict of interest" name="conflict" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FileField label="Manuscript file (DOCX/PDF)" name="manuscript" />
              <FileField
                label="Cover letter / responses to reviewers"
                name="coverLetter"
              />
            </div>

            <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700">
              <input type="checkbox" className="mt-1" required />
              <span>
                I confirm the work is original, not under review elsewhere, and
                adheres to the plagiarism and ethics policy.
              </span>
            </label>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Send to editorial office
              </button>
              <Link
                href="/guidelines"
                className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-300"
              >
                Review guidelines
              </Link>
              <div className="text-xs text-slate-500">
                This demo form is UI-only; hook it to your API or FormData handler.
              </div>
            </div>
          </form>
        </section>

        <section className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_20px_55px_-40px_rgba(15,23,42,0.65)]">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-200">
              Payment gateway
            </div>
            <div className="mt-2 text-xl font-semibold">
              {paymentInfo.currency} {paymentInfo.amount} via{" "}
              {paymentInfo.gateways.join(" / ")}
            </div>
            <div className="mt-2 text-sm text-slate-100/90">{paymentInfo.note}</div>
            <ul className="mt-4 space-y-2 text-sm text-slate-100/90">
              <li>• Pro-forma invoice auto-generated on acceptance</li>
              <li>• Stripe/Razorpay receipt URLs stored for verification</li>
              <li>• Wire transfers manually reconciled with submission ID</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
            <div className="text-sm font-semibold text-slate-900">
              Publication pipeline
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>• Desk check: 48h</li>
              <li>• Double-blind review: 10–14 days</li>
              <li>• Revision window: 1–2 weeks</li>
              <li>• DOI minted at acceptance: {doiInfo.prefix}</li>
              <li>• Online-first: within 72h after payment verification</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)]">
            <div className="text-sm font-semibold text-slate-900">
              Need help?
            </div>
            <p className="mt-2 text-sm text-slate-700">
              Email editorial.office@ajse.org with your abstract and planned file
              format. We will respond with a template and checklist.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  helper,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  helper?: string;
}) {
  return (
    <label className="block space-y-1 text-sm text-slate-700">
      <span className="font-semibold text-slate-900">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_14px_32px_-28px_rgba(15,23,42,0.6)] focus:border-sky-500 focus:outline-none"
      />
      {helper && <span className="text-xs text-slate-500">{helper}</span>}
    </label>
  );
}

function Textarea({
  label,
  name,
  rows = 4,
  helper,
  required,
}: {
  label: string;
  name: string;
  rows?: number;
  helper?: string;
  required?: boolean;
}) {
  return (
    <label className="block space-y-1 text-sm text-slate-700">
      <span className="font-semibold text-slate-900">{label}</span>
      <textarea
        name={name}
        rows={rows}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_14px_32px_-28px_rgba(15,23,42,0.6)] focus:border-sky-500 focus:outline-none"
      />
      {helper && <span className="text-xs text-slate-500">{helper}</span>}
    </label>
  );
}

function FileField({ label, name }: { label: string; name: string }) {
  return (
    <label className="block space-y-2 text-sm text-slate-700">
      <span className="font-semibold text-slate-900">{label}</span>
      <input
        type="file"
        name={name}
        className="w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-none file:bg-slate-900 file:px-3 file:py-2 file:text-white"
      />
    </label>
  );
}

