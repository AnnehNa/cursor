import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3 text-sm text-slate-400">
          <p className="text-slate-100">Copyright 2025 ANNEH CAPITAL LLC</p>
          <p>Investment Management - Dover, Delaware</p>
          <p className="italic text-slate-300">Calculated Trades. Consistent Wins.</p>
        </div>

        <div className="grid gap-1 text-sm text-slate-300">
          <span className="font-semibold uppercase tracking-wide text-slate-200">
            Contact
          </span>
          <Link
            href="mailto:connect@annehcapital.com"
            className="transition-colors hover:text-white"
          >
            connect@annehcapital.com
          </Link>
          <p className="text-slate-400">Dover, Delaware 19901 - United States</p>
        </div>

        <div className="flex flex-col items-start gap-3 text-sm text-slate-300 md:items-end">
          <Link
            href="https://www.linkedin.com/company/anneh-capital"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 px-4 py-2 transition-colors hover:border-slate-400 hover:text-white"
          >
            <span>LinkedIn</span>
            <span className="text-xs text-cyan-300">4K+ followers</span>
          </Link>
          <p className="text-xs text-slate-500">
            Mission: Empowering investors through intelligent futures trading.
          </p>
        </div>
      </div>
    </footer>
  );
}

