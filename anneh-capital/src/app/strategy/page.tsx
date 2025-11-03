"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const lifecycle = [
  {
    phase: "Discover",
    headline: "Signal generation & regime detection",
    description:
      "Quantitative research funnels real-time futures data, macro signals, and alternative data into modular models that score directional and volatility opportunities.",
    items: [
      "Market classification engine tags sessions by volatility, liquidity, and participation",
      "Factor weighting adapts based on historical expectancy and current dispersion",
      "Risk budget set per instrument before trades enter the queue",
    ],
  },
  {
    phase: "Execute",
    headline: "Automated trade structuring & routing",
    description:
      "Orders are engineered with latency-sensitive logic, balancing slippage against fill probability while respecting mandate-level stop structures.",
    items: [
      "Smart order router evaluates venue depth, queue position, and spread dynamics",
      "Dynamic sizing reflects current conviction, volatility, and portfolio correlation",
      "Circuit breakers monitor variance, halting flow when anomalies surface",
    ],
  },
  {
    phase: "Validate",
    headline: "Risk analytics & continuous improvement",
    description:
      "Post-trade analysis benchmarks realized performance versus model expectations, feeding a refinement loop that strengthens edge.",
    items: [
      "Trade forensics capture slippage, latency, and order book reaction",
      "Scenario testing measures sensitivity to macro events and liquidity shocks",
      "Weekly reviews adjust factor weights and retire underperforming signals",
    ],
  },
];

const safeguards = [
  {
    title: "Multi-layer risk",
    detail:
      "Portfolio-level VAR, product-specific drawdown triggers, and session-based loss limits ensure risk is always defined.",
  },
  {
    title: "Transparency",
    detail:
      "Live dashboards share exposure, attribution, and performance metrics with allocators every trading day.",
  },
  {
    title: "Redundancy",
    detail:
      "Primary and secondary colo environments with automatic failover keep execution resilient in volatile sessions.",
  },
];

const stack = [
  {
    category: "Market Intelligence",
    tools: ["CME data feeds", "Alternative data partnerships", "Proprietary regime detectors"],
  },
  {
    category: "Execution Layer",
    tools: ["Co-located trade servers", "Smart order router", "Adaptive position sizing"],
  },
  {
    category: "Risk & Reporting",
    tools: ["Real-time VAR monitors", "Allocator portals", "Automated compliance logs"],
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function StrategyPage() {
  return (
    <div className="relative isolate overflow-hidden">
      <section className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 md:pt-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="space-y-10"
        >
          <motion.div variants={fadeIn} className="max-w-3xl space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Strategy
            </p>
            <h1 className="font-heading text-4xl text-white sm:text-5xl">
              Systematic precision from signal discovery to trade audit
            </h1>
            <p className="text-lg text-slate-300">
              The ANNEH CAPITAL program is engineered to convert structured futures data into
              disciplined returns. Every trade follows a documented lifecycle?from signal creation
              and risk budgeting to execution and review?ensuring accountability at each step.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-3"
          >
            {safeguards.map((item) => (
              <div key={item.title} className="space-y-2">
                <h3 className="font-heading text-lg text-white">{item.title}</h3>
                <p className="text-sm text-slate-300">{item.detail}</p>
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
          className="grid gap-8 md:grid-cols-3"
        >
          {lifecycle.map((stage) => (
            <motion.div
              key={stage.phase}
              variants={fadeIn}
              className="rounded-3xl border border-white/5 bg-slate-900/40 p-6"
            >
              <span className="text-xs uppercase tracking-[0.35em] text-cyan-300">
                {stage.phase}
              </span>
              <h2 className="mt-3 font-heading text-xl text-white">{stage.headline}</h2>
              <p className="mt-3 text-sm text-slate-300">{stage.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {stage.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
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
          <motion.div variants={fadeIn} className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Technology Stack
            </p>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">
              Infrastructure that keeps pace with futures velocity
            </h2>
            <p className="text-slate-300">
              From data ingress to reporting, our systems are architected to minimize latency,
              maximize reliability, and provide clear visibility for allocators. Modular design allows
              us to evolve quickly as market conditions shift.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="mt-8 grid gap-6 md:grid-cols-3"
          >
            {stack.map((layer) => (
              <div key={layer.category} className="rounded-2xl border border-white/5 bg-white/5 p-6">
                <h3 className="font-heading text-lg text-white">{layer.category}</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {layer.tools.map((tool) => (
                    <li key={tool} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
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
          className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/60 via-blue-900/60 to-slate-900/60 p-10 text-center sm:text-left"
        >
          <motion.h2
            variants={fadeIn}
            className="font-heading text-3xl text-white sm:text-4xl"
          >
            Explore how the program fits into your allocation
          </motion.h2>
          <motion.p variants={fadeIn} className="mt-4 text-slate-300">
            We tailor mandate discussions to your risk appetite, liquidity preferences, and target
            outcomes. Share your objectives and we will map the integration path.
          </motion.p>
          <motion.div variants={fadeIn} className="mt-6 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
            >
              Start a strategy session
            </Link>
            <Link
              href="mailto:connect@annehcapital.com"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/40"
            >
              Request performance deck
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

