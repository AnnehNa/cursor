"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";

const contactChannels = [
  {
    title: "Email",
    value: "connect@annehcapital.com",
    href: "mailto:connect@annehcapital.com",
    description: "Preferred for allocation inquiries, diligence requests, and partnership ideas.",
  },
  {
    title: "Office",
    value: "Dover, Delaware 19901",
    href: "https://maps.app.goo.gl/rnYt4h4FH3J9yFpn9",
    description: "Meetings by appointment. Virtual briefings are available across time zones.",
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/company/anneh-capital",
    href: "https://www.linkedin.com/company/anneh-capital",
    description: "Join our community of 4K+ followers for desk updates and research notes.",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("success");
  };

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
              Contact
            </p>
            <h1 className="font-heading text-4xl text-white sm:text-5xl">
              Start a conversation with ANNEH CAPITAL
            </h1>
            <p className="text-lg text-slate-300">
              Let us know about your allocation goals, mandate requirements, or collaboration ideas.
              We will respond within one business day with next steps and a tailored briefing.
            </p>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-3"
          >
            {contactChannels.map((channel) => (
              <a
                key={channel.title}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group rounded-2xl border border-white/5 bg-slate-900/40 p-4 transition-transform hover:-translate-y-1"
              >
                <h2 className="font-heading text-lg text-white">{channel.title}</h2>
                <p className="mt-2 text-sm text-cyan-300">{channel.value}</p>
                <p className="mt-3 text-sm text-slate-300">{channel.description}</p>
              </a>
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
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start"
        >
          <motion.form
            onSubmit={handleSubmit}
            variants={fadeIn}
            className="rounded-3xl border border-white/10 bg-slate-900/50 p-8"
          >
            <h2 className="font-heading text-2xl text-white">Tell us about your objective</h2>
            <p className="mt-2 text-sm text-slate-300">
              Provide a short summary of your mandate or question and we will coordinate the right
              follow-up.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Jane Smith"
                  className="rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="company" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Organization
                </label>
                <input
                  id="company"
                  name="company"
                  placeholder="Fund, family office, or institution"
                  className="rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <label htmlFor="message" className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Describe your allocation goals, timeline, and capital considerations."
                  className="rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-300 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              >
                Send message
              </button>
              <p className="text-xs text-slate-400">
                We respect confidentiality. A principal will reach out directly.
              </p>
            </div>

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-sm text-emerald-300"
              >
                Thank you. Your message has been captured. Expect a response within one business day.
              </motion.p>
            )}
          </motion.form>

          <motion.div
            variants={fadeIn}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-300"
          >
            <h2 className="font-heading text-2xl text-white">What to expect</h2>
            <ul className="mt-5 space-y-3">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                <span>Initial screening call to understand objectives, constraints, and timelines.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                <span>Customized materials: strategy overview, risk governance, and sample reporting.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-300" />
                <span>Follow-up session to map allocation sizing and integration logistics.</span>
              </li>
            </ul>
            <div className="mt-8 rounded-2xl border border-white/5 bg-slate-900/40 p-6">
              <h3 className="font-heading text-xl text-white">Weekly availability</h3>
              <p className="mt-3 text-sm text-slate-300">
                Monday to Friday, 8:30am - 6:30pm ET. Virtual briefings can be scheduled outside of
                core hours for international partners.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}

