"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const stats = [
  { label: "Markets monitored", value: "38" },
  { label: "Average holding period", value: "2.4 days" },
  { label: "Target annualized volatility", value: "8%" },
];

const pillars = [
  {
    title: "Intelligence",
    description:
      "Multi-factor models harvest price action, order book microstructure, and macro context to isolate high-probability setups.",
    bullets: [
      "Signal architecture blends trend, mean-reversion, and volatility regimes",
      "Daily research sprints challenge models against new data and stress scenarios",
      "Proprietary dashboards stream live expectancy metrics to the desk",
    ],
  },
  {
    title: "Execution",
    description:
      "Latency-sensitive infrastructure and co-located routing enable precise order placement across CME venues without information leakage.",
    bullets: [
      "Adaptive order types balance slippage impact with fill probability",
      "Trade lifecycle automation timestamps every decision for post-trade analytics",
      "24/6 coverage ensures immediate intervention when conditions shift",
    ],
  },
  {
    title: "Governance",
    description:
      "A lean structure does not compromise oversight. Risk is measured, reported, and audited with institutional rigor.",
    bullets: [
      "Mandate-aligned drawdown thresholds and VAR controls",
      "Independent service providers for administration and accounting",
      "Quarterly strategy reviews with external advisors and allocators",
    ],
  },
];

const timeline = [
  {
    year: "2019",
    title: "Research foundation",
    detail:
      "Laid groundwork with research collaborations focused on futures market microstructure and quantitative signal discovery.",
  },
  {
    year: "2021",
    title: "Infrastructure build",
    detail:
      "Deployed automated trade execution stack, integrated risk engine, and institutional reporting workflows.",
  },
  {
    year: "2023",
    title: "Client program launch",
    detail:
      "Introduced ANNEH CAPITAL flagship program to external capital partners with a focus on low-volatility compounding.",
  },
  {
    year: "2025",
    title: "Scaled precision",
    detail:
      "Expanded coverage to 38 markets, refined adaptive hedging modules, and grew our research partner ecosystem.",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  return (
    <div className="relative isolate overflow-hidden">
      <section className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 md:pt-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="space-y-12"
        >
          <motion.div variants={fadeIn} className="max-w-3xl space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              About Us
            </p>
            <h1 className="font-heading text-4xl text-white sm:text-5xl">
              Lean, data-driven, and accountable by design
            </h1>
            <p className="text-lg text-slate-300">
              ANNEH CAPITAL LLC is an investment management firm based in Dover, Delaware. We are
              purpose-built to operate with precision: algorithmic research, disciplined execution,
              and transparent governance. Our mission is to empower investors through intelligent
              futures trading strategies and disciplined execution.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 sm:grid-cols-3"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-2 text-center sm:text-left">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
        >
          <motion.div variants={fadeIn} className="space-y-6">
            <h2 className="font-heading text-3xl text-white sm:text-4xl">
              Built for clarity from day one
            </h2>
            <p className="text-slate-300">
              We operate like a laboratory: hypotheses are tested, results are measured, and only
              the strategies that meet our thresholds for durability and clarity move into live
              deployment. Every decision feeds a feedback loop that improves the next trade.
            </p>
            <p className="text-slate-300">
              The firm?s lean structure allows direct alignment with clients. You communicate with
              the decision-makers, receive actionable reporting, and gain access to our research
              pipeline in real time.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6"
          >
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-white/5 bg-slate-900/40 p-6"
              >
                <h3 className="font-heading text-xl text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm text-slate-300">{pillar.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-400">
                  {pillar.bullets.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="rounded-3xl border border-white/10 bg-slate-900/50 p-10"
        >
          <motion.h2 variants={fadeIn} className="font-heading text-3xl text-white sm:text-4xl">
            Our timeline
          </motion.h2>
          <motion.p variants={fadeIn} className="mt-3 max-w-3xl text-slate-300">
            A deliberate progression from research to execution with a constant commitment to
            validation, transparency, and investor alignment.
          </motion.p>

          <motion.div variants={fadeIn} className="mt-8 grid gap-6 md:grid-cols-2">
            {timeline.map((item) => (
              <div key={item.year} className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{item.year}</p>
                <h3 className="mt-2 font-heading text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="rounded-3xl border border-white/10 bg-gradient-to-r from-blue-900/60 via-slate-900/60 to-blue-900/60 p-10 text-center sm:text-left"
        >
          <motion.h2
            variants={fadeIn}
            className="font-heading text-3xl text-white sm:text-4xl"
          >
            Let?s collaborate on disciplined growth
          </motion.h2>
          <motion.p variants={fadeIn} className="mt-4 text-slate-300">
            We welcome conversations with allocators, family offices, and partners seeking exposure
            to systematic futures. Request a deeper look at our risk frameworks and operations.
          </motion.p>
          <motion.div
            variants={fadeIn}
            className="mt-6 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/strategy"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
            >
              Review the strategy stack
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/40"
            >
              Schedule a call
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

