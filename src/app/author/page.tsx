export default function AuthorPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_25px_70px_-38px_rgba(15,23,42,0.35)] md:p-12">
        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
          Author portal (optional)
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900 md:text-4xl">
          Track submissions and reviews
        </h1>
        <p className="mt-2 max-w-3xl text-base text-slate-600">
          This lightweight portal is a placeholder for authentication and status
          tracking. Hook it to your auth provider and submissions API.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:p-8">
          <div className="text-sm font-semibold text-slate-900">
            Sign in / create account
          </div>
          <form className="mt-4 space-y-3">
            <Field label="Email" name="email" type="email" required />
            <Field label="Password" name="password" type="password" required />
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" /> Keep me signed in on this device
            </label>
            <button
              type="submit"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Sign in
            </button>
            <div className="text-xs text-slate-500">
              UI only. Connect to your auth provider (Clerk/Auth0/custom) and
              submissions database.
            </div>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_18px_60px_-50px_rgba(15,23,42,0.5)] md:p-8">
          <div className="text-sm font-semibold text-slate-900">
            Submission status preview
          </div>
          <ul className="mt-3 space-y-3 text-sm text-slate-700">
            <li>• Upload manuscript and cover letter</li>
            <li>• Track reviewer assignments and due dates</li>
            <li>• Receive decision letters and invoices</li>
            <li>• Upload camera-ready and approve proofs</li>
          </ul>
          <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs text-slate-600">
            Integrate with your backend to fetch status by submission ID (e.g.,
            AJSE-2025-0412).
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block space-y-1 text-sm text-slate-700">
      <span className="font-semibold text-slate-900">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-[0_14px_32px_-28px_rgba(15,23,42,0.6)] focus:border-sky-500 focus:outline-none"
      />
    </label>
  );
}

