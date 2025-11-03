"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Strategy", href: "/strategy" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400">
            <span className="text-lg font-semibold text-slate-900">AC</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-semibold text-slate-100">
              ANNEH CAPITAL LLC
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Futures Management
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative flex flex-col items-center"
              >
                <span className="transition-colors hover:text-white">
                  {item.name}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="mt-1 h-[2px] w-full rounded-full bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/insights"
            className="rounded-full border border-slate-700/80 px-4 py-2 text-sm text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Market Insights
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-5 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 text-slate-100 transition-colors hover:border-white/30 lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <motion.span
            className="block h-0.5 w-6 rounded-full bg-white"
            animate={
              isOpen
                ? { rotate: 45, y: 6 }
                : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.2, ease: "easeInOut" }}
          />
          <motion.span
            className="block h-0.5 w-6 rounded-full bg-white"
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          />
          <motion.span
            className="block h-0.5 w-6 rounded-full bg-white"
            animate={
              isOpen
                ? { rotate: -45, y: -6 }
                : { rotate: 0, y: 0 }
            }
            transition={{ duration: 0.2, ease: "easeInOut" }}
          />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border-t border-white/5 bg-slate-950/95 lg:hidden"
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-slate-200">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center justify-between rounded-xl border border-white/5 px-4 py-3 transition-colors hover:border-white/20 hover:text-white ${isActive ? "bg-white/5" : ""}`}
                    onClick={closeMenu}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="text-xs uppercase tracking-widest text-cyan-300">
                        Active
                      </span>
                    )}
                  </Link>
                );
              })}
              <div className="grid gap-3 pt-2">
                <Link
                  href="/insights"
                  className="flex items-center justify-center rounded-full border border-slate-700/60 px-5 py-3 font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                  onClick={closeMenu}
                >
                  Market Insights
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 px-5 py-3 font-semibold text-slate-950 shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5"
                  onClick={closeMenu}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

