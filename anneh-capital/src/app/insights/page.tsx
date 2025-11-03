"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const posts = [
  {
    title: "Navigating volatility clusters in equity index futures",
    category: "Market Structure",
    date: "October 2025",
    excerpt:
      "Our latest desk note reviews how volatility clustering in the E-mini complex impacts position sizing and hedging discipline.",
    href: "/contact",
  },
  {
    title: "Why disciplined risk budgets outperform discretionary throttles",
    category: "Risk",
    date: "September 2025",
    excerpt:
      "A look at the quantitative guardrails we employ to keep risk aligned with mandate while still capturing directional edge.",
    href: "/strategy",
  },
  {
    title: "The case for lean futures teams in 2025",
    category: "Operations",
    date: "August 2025",
    excerpt:
      "Automation, data partnerships, and clear accountability structures enable compact teams to compete with legacy CTA platforms.",
    href: "/about",
  },
];

const deskHighlights = [
  "E-mini S&P desk reduced gross exposure by 12% ahead of CPI volatility event",
  "Added relative value spread between 2-year and 10-year Treasury futures",
  "Launched rolling research collaboration on energy futures microstructure",
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function InsightsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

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
              Insights
            </p>
            <h1 className="font-heading text-4xl text-white sm:text-5xl">
              Desk intelligence and research signals from ANNEH CAPITAL
            </h1>
            <p className="text-lg text-slate-300">
              Explore how we read futures markets, manage risk, and iterate on strategy design. Our
              insights highlight the disciplined routines that support consistent performance.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2"
          >
            <div className="space-y-4">
              <h2 className="font-heading text-2xl text-white">This week on the desk</h2>
              <ul className="space-y-3 text-sm text-slate-300">
                {deskHighlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-6">
              <h3 className="font-heading text-xl text-white">Quarterly call</h3>
              <p className="mt-3 text-sm text-slate-300">
                Join our next allocator briefing for a live walkthrough of performance, risk, and
                pipeline research.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-5 py-3 text-xs font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
              >
                Request an invite
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="grid gap-6 md:grid-cols-3"
        >
          {posts.map((post) => (
            <motion.article
              key={post.title}
              variants={fadeIn}
              className="flex h-full flex-col rounded-3xl border border-white/5 bg-slate-900/40 p-6"
            >
              <div className="text-xs uppercase tracking-[0.35em] text-cyan-300">
                {post.category}
              </div>
              <h2 className="mt-3 font-heading text-xl text-white">{post.title}</h2>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">{post.date}</p>
              <p className="mt-4 text-sm text-slate-300">{post.excerpt}</p>
              <div className="mt-auto pt-6">
                <Link
                  href={post.href}
                  className="text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                >
                  Continue the conversation ?
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="rounded-3xl border border-white/10 bg-gradient-to-r from-blue-900/60 via-slate-900/60 to-blue-900/60 p-10"
        >
          <motion.div variants={fadeIn} className="space-y-4">
            <h2 className="font-heading text-3xl text-white sm:text-4xl">Stay in the signal</h2>
            <p className="text-slate-300">
              Subscribe to receive desk notes, research outputs, and invitations to private
              briefings. We send one email per month focused on actionable insights.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubscribe}
            variants={fadeIn}
            className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]"
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@company.com"
              className="w-full rounded-full border border-white/20 bg-black/40 px-6 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              {submitted ? "Subscribed" : "Subscribe"}
            </button>
          </motion.form>

          {submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-sm text-emerald-300"
            >
              Thank you. You will receive the next ANNEH CAPITAL insights brief in your inbox.
            </motion.p>
          )}
        </motion.div>
      </section>
    </div>
  );
}

