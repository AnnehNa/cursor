"use client";

import Link from "next/link";
import { ArrowRightIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { BackgroundMotion } from "@/components/background-motion";

const edgePillars = [
  {
    title: "Data",
    description:
      "Realtime futures data, quantitative signals, and machine intelligence align every trade with market structure.",
  },
  {
    title: "Discipline",
    description:
      "Clear rules of engagement, capital preservation safeguards, and risk-weighted execution keep drawdowns contained.",
  },
  {
    title: "Consistency",
    description:
      "Iterative optimization and feedback loops refine strategies to deliver high-conviction, repeatable outcomes.",
  },
];

const focusAreas = [
  {
    label: "Futures Trading",
    headline: "Systematic exposure to global futures markets",
    copy:
      "We focus on the liquidity and transparency of CME-listed futures, targeting opportunities across equity index, rates, and commodities with institutional-grade infrastructure.",
  },
  {
    label: "Risk Management",
    headline: "Capital protection as a first principle",
    copy:
      "Position sizing, dynamic hedging, and hard stop disciplines ensure that risk stays defined and drawdowns remain within mandate.",
  },
  {
    label: "Performance",
    headline: "Compounding edge through measured gains",
    copy:
      "Our models seek asymmetric payoffs with focus on Sharpe ratio expansion and low correlation to traditional assets.",
  },
];

const testimonials = [
  {
    quote:
      "ANNEH CAPITAL has transformed short-term futures volatility into a stable performance stream with remarkable consistency.",
    name: "Institutional Research Partner",
    role: "Chicago Futures Desk",
  },
  {
    quote:
      "Tight execution, transparent reporting, and risk controls that rival multi-billion dollar funds.",
    name: "Capital Introduction Team",
    role: "Global Prime Broker",
  },
];

const chartPoints = [
  { x: 0, y: 120 },
  { x: 40, y: 105 },
  { x: 80, y: 98 },
  { x: 120, y: 90 },
  { x: 160, y: 82 },
  { x: 200, y: 70 },
  { x: 240, y: 62 },
  { x: 280, y: 48 },
  { x: 320, y: 40 },
  { x: 360, y: 28 },
  { x: 400, y: 18 },
];

const chartPath = chartPoints
  .map((point, index) =>
    index === 0 ? `M ${point.x} ${point.y}` : `L ${point.x} ${point.y}`
  )
  .join(" ");

const chartAreaPath = `${chartPath} L 400 140 L 0 140 Z`;

const aboutHighlights = [
  "Proprietary signals mapped to liquidity windows and microstructure shifts",
  "Institutional-grade OMS, co-located execution, and latency-sensitive routing",
  "Risk governance aligned with global CTA standards and audited oversight",
];

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <BackgroundMotion />

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 md:pt-24">
        <motion.div
          className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          <motion.div variants={fadeIn} className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 font-heading text-base font-semibold text-slate-950">
                AC
              </span>
              <span className="font-heading text-sm uppercase tracking-[0.35em] text-slate-300">
                Calculated Trades
              </span>
            </div>

            <motion.h1
              className="font-heading text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
              variants={fadeIn}
            >
              Calculated Trades.<br className="hidden sm:block" /> Consistent Wins.
            </motion.h1>

            <motion.p
              className="max-w-xl text-lg text-slate-300"
              variants={fadeIn}
            >
              ANNEH CAPITAL LLC is a Delaware-based investment manager specializing in
              systematic futures trading. We combine signal-driven precision, rigorous risk
              discipline, and automation to unlock repeatable performance in global markets.
            </motion.p>

            <motion.div className="flex flex-col gap-4 sm:flex-row" variants={fadeIn}>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
              >
                Get Started
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/strategy"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/40"
              >
                Explore Our Strategy
              </Link>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-6 text-sm text-slate-300"
              variants={fadeIn}
            >
              <div>
                <span className="text-2xl font-semibold text-white">4K+</span>
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  LinkedIn followers
                </p>
              </div>
              <div>
                <span className="text-2xl font-semibold text-white">0-1</span>
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Lean algorithmic team
                </p>
              </div>
              <div>
                <span className="text-2xl font-semibold text-white">24/6</span>
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Market surveillance
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-8 shadow-2xl shadow-blue-900/40"
            variants={fadeIn}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-widest text-slate-400">
                  Futures Performance Index
                </p>
                <p className="mt-1 text-3xl font-semibold text-white">+18.7%</p>
                <p className="text-xs text-emerald-300">YTD Net of Fees</p>
              </div>
              <div className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                Sharpe 1.9
              </div>
            </div>

            <div className="relative mt-8 h-48 w-full">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 140">
                <defs>
                  <linearGradient id="chartGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(56,189,248,0.55)" />
                    <stop offset="100%" stopColor="rgba(8,47,73,0)" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={chartAreaPath}
                  fill="url(#chartGlow)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                  stroke="none"
                />
                <motion.path
                  d={chartPath}
                  fill="none"
                  stroke="url(#chartGlow)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.6, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 flex justify-between text-[10px] uppercase tracking-widest text-slate-500">
                <span>Jan</span>
                <span>Apr</span>
                <span>Jul</span>
                <span>Oct</span>
              </div>
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-white/5 bg-white/5 px-5 py-4 text-sm text-slate-200">
              <p className="flex items-center gap-2">
                <ShieldCheckIcon className="h-4 w-4 text-cyan-300" />
                Daily VAR monitored with automated circuit breakers.
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheckIcon className="h-4 w-4 text-cyan-300" />
                Institutional reporting delivered every Monday.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <motion.div
          className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          <motion.div variants={fadeIn} className="space-y-5">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              About ANNEH Capital
            </p>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">
              Precision-led futures trading rooted in accountability
            </h2>
            <p className="text-slate-300">
              Founded in Dover, Delaware, ANNEH CAPITAL LLC operates as a lean, technology-first
              manager. Our mission is to empower investors through intelligent futures trading
              strategies and disciplined execution. Every model is stress-tested across regimes to
              ensure resilience and consistency.
            </p>
            <div className="grid gap-3 text-sm text-slate-300">
              {aboutHighlights.map((item) => (
                <p key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6 rounded-3xl border border-white/5 bg-white/5 p-8 md:grid-cols-3"
          >
            {edgePillars.map((pillar) => (
              <div key={pillar.title} className="space-y-3">
                <div className="inline-flex items-center rounded-full bg-slate-900/60 px-4 py-1 text-xs uppercase tracking-[0.2em] text-cyan-300">
                  {pillar.title}
                </div>
                <p className="text-sm text-slate-300">{pillar.description}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <motion.div
          className="space-y-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeIn} className="max-w-2xl space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Our Focus
            </p>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">
              Designed to deliver resilient futures exposure across market cycles
            </h2>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6 md:grid-cols-3"
          >
            {focusAreas.map((area) => (
              <div
                key={area.label}
                className="group flex flex-col gap-4 rounded-3xl border border-white/5 bg-slate-900/40 p-6 transition-colors hover:border-cyan-400/50"
              >
                <span className="text-xs uppercase tracking-[0.3em] text-cyan-300">
                  {area.label}
                </span>
                <h3 className="font-heading text-xl text-white">{area.headline}</h3>
                <p className="text-sm text-slate-300">{area.copy}</p>
                <div className="mt-auto h-px w-16 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all group-hover:w-24" />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
        >
          <motion.div variants={fadeIn} className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
              Testimonials
            </p>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">
              Confidence from partners who trade at institutional scale
            </h2>
            <p className="text-slate-300">
              We collaborate with allocators, prime brokers, and research partners who value
              transparency and consistent delivery. Quotes sourced from due diligence reviews and
              partner feedback.
            </p>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Read our latest insights
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6"
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-3xl border border-white/5 bg-white/5 p-6 text-sm text-slate-200"
              >
                <p className="text-lg text-white">
                  <span aria-hidden="true">&quot;</span>
                  {testimonial.quote}
                  <span aria-hidden="true">&quot;</span>
                </p>
                <div className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-400">
                  {testimonial.name} - {testimonial.role}
                </div>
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
          className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/80 via-blue-900/60 to-slate-900/80 p-10 text-center sm:text-left"
        >
          <motion.h2
            variants={fadeIn}
            className="font-heading text-3xl text-white sm:text-4xl"
          >
            Ready to align your capital with disciplined futures expertise?
          </motion.h2>
          <motion.p variants={fadeIn} className="mt-4 text-slate-300">
            Tell us about your allocation objectives and we will share a tailored view of how the
            ANNEH CAPITAL program integrates with your portfolio construction.
          </motion.p>
          <motion.div
            variants={fadeIn}
            className="mt-6 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
            >
              Speak with the desk
            </Link>
            <Link
              href="mailto:connect@annehcapital.com"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/40"
            >
              Email our team
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
