"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Button,
} from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  BarChart3,
  ShieldCheck,
  Zap,
  Sparkles,
  Menu,
  Check,
  Minus,
  ArrowRight,
} from "lucide-react";

// --- Simple in-file components ---
function Logo() {
  return (
    <div className="flex items-center gap-2 font-semibold">
      <div className="h-6 w-6 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-500 to-fuchsia-500" />
      <span className="tracking-tight">Acme<span className="text-indigo-600">SaaS</span></span>
    </div>
  );
}

function ThemeToggle() {
  const [isDark, setIsDark] = React.useState(false);
  React.useEffect(() => {
    const root = document.documentElement;
    const initial = localStorage.getItem("theme") || "light";
    if (initial === "dark") {
      root.classList.add("dark");
      setIsDark(true);
    }
  }, []);
  function toggle() {
    const root = document.documentElement;
    const next = !isDark;
    setIsDark(next);
    root.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }
  return (
    <Button variant="ghost" size="sm" className="px-2" aria-label="Toggle theme" onClick={toggle}>
      {isDark ? "🌙" : "☀️"}
    </Button>
  );
}

const features = [
  {
    title: "Lightning-fast setup",
    desc: "Spin up your workspace in minutes with opinionated defaults.",
    icon: Zap,
  },
  {
    title: "Enterprise-grade security",
    desc: "SSO, audit logs, and field-level permissions baked in.",
    icon: ShieldCheck,
  },
  {
    title: "AI-assisted workflows",
    desc: "Automate the busywork with smart suggestions and templates.",
    icon: Sparkles,
  },
  {
    title: "Actionable analytics",
    desc: "Dashboards that reveal what actually moves the needle.",
    icon: BarChart3,
  },
];

const testimonials = [
  {
    name: "Devon Patel",
    role: "Head of Ops, Northwind",
    quote:
      "Switched in a day, saved us weeks every quarter. The onboarding is chef's kiss.",
    initials: "DP",
  },
  {
    name: "Maya Chen",
    role: "CTO, Aurora",
    quote:
      "The analytics helped us find a 14% conversion lift we were blind to before.",
    initials: "MC",
  },
  {
    name: "Luis Romero",
    role: "Founder, Alto",
    quote:
      "Finally, a tool that looks great and gets out of the way. Our team loves it.",
    initials: "LR",
  },
];

const plans = [
  {
    name: "Starter",
    price: 0,
    period: "forever",
    highlight: false,
    cta: "Start free",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "Email summaries",
    ],
    missing: ["SSO & Roles", "Custom reports"],
  },
  {
    name: "Growth",
    price: 29,
    period: "/mo",
    highlight: true,
    cta: "Get Growth",
    features: [
      "Unlimited projects",
      "AI workflows",
      "Advanced analytics",
      "Priority support",
      "API access",
    ],
    missing: ["SLA & Audit logs"],
  },
  {
    name: "Scale",
    price: 99,
    period: "/mo",
    highlight: false,
    cta: "Talk to sales",
    features: [
      "Everything in Growth",
      "SSO, Roles & SCIM",
      "SLA, Audit logs",
      "Custom reports",
      "Dedicated CSM",
    ],
    missing: [],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Decorative grid background */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),transparent_60%)]" />

      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="#" className="flex items-center gap-3" aria-label="Go home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Features</a>
            <a href="#testimonials" className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Testimonials</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">Pricing</a>
            <a href="#faq" className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">FAQ</a>
            <ThemeToggle />
            <Button className="group" asChild>
              <a href="#pricing">
                Get Started <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
          </nav>

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="mt-8 flex flex-col gap-4">
                  <a href="#features" className="text-sm">Features</a>
                  <a href="#testimonials" className="text-sm">Testimonials</a>
                  <a href="#pricing" className="text-sm">Pricing</a>
                  <a href="#faq" className="text-sm">FAQ</a>
                  <Separator />
                  <Button asChild>
                    <a href="#pricing">Get Started</a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2 md:gap-12">
          <div>
            <Badge className="mb-4" variant="secondary">New: AI Workflows</Badge>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              Ship faster. Operate smarter.
            </motion.h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">
              AcmeSaaS is the modern operating system for product teams—bring planning, execution, and analytics into one beautifully simple place.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button size="lg" asChild>
                <a href="#pricing">Start free</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#features">See features</a>
              </Button>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">No credit card required.</p>

            {/* Trust logos (placeholder) */}
            <div className="mt-10 grid max-w-lg grid-cols-3 items-center gap-6 opacity-80">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-6 rounded bg-slate-200 dark:bg-slate-800" />
              ))}
            </div>
          </div>

          {/* Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 bg-gradient-to-tr from-indigo-200/40 via-fuchsia-200/40 to-rose-200/40 blur-2xl dark:from-indigo-500/10 dark:via-fuchsia-500/10 dark:to-rose-500/10" />
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle>Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[16/10] rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  {/* Simple mock chart */}
                  <div className="grid h-full grid-rows-6 gap-2">
                    <div className="row-span-1 flex items-center gap-2">
                      <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
                      <div className="h-3 w-14 rounded bg-slate-200 dark:bg-slate-800" />
                    </div>
                    <div className="row-span-5 flex items-end gap-2">
                      {[20, 45, 35, 65, 50, 80, 72].map((h, i) => (
                        <div
                          key={i}
                          className="w-full rounded-t bg-gradient-to-t from-indigo-500 to-fuchsia-500"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to move faster</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Opinionated defaults, delightful details, and power when you need it.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="h-full">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <CardTitle className="text-base">{f.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-300">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Loved by modern teams</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Teams use AcmeSaaS to plan, ship, and learn—together.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name}>
              <CardContent className="pt-6">
                <p className="text-slate-700 dark:text-slate-200">“{t.quote}”</p>
                <div className="mt-4 flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{t.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-medium">{t.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, transparent pricing</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">Start free. Upgrade when you’re ready.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <Card key={p.name} className={`relative ${p.highlight ? "border-indigo-500 shadow-lg" : ""}`}>
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-indigo-600">Most popular</Badge>
                </div>
              )}
              <CardHeader>
                <CardTitle className="flex items-baseline justify-between">
                  <span>{p.name}</span>
                  <span className="text-3xl font-extrabold tracking-tight">
                    {p.price === 0 ? "$0" : `$${p.price}`}<span className="text-sm font-medium text-slate-500 dark:text-slate-400">{p.period}</span>
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-green-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                  {p.missing.map((m) => (
                    <li key={m} className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
                      <Minus className="mt-0.5 h-4 w-4" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
                <Button className="mt-6 w-full" variant={p.highlight ? "default" : "outline"}>{p.cta}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ (optional bonus) */}
      <section id="faq" className="mx-auto max-w-6xl px-4 pb-8">
        <div className="mx-auto mb-6 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Common questions</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[{
            q: "Is the free plan really free?",
            a: "Yes. No credit card required, no trial. Upgrade any time.",
          }, {
            q: "Can I cancel anytime?",
            a: "Absolutely. Your subscription ends at the current billing period.",
          }, {
            q: "Do you offer discounts?",
            a: "We offer 20% off for annual plans and startups under 2 years old.",
          }, {
            q: "Do you have an API?",
            a: "Yes—fully documented REST API with keys per environment.",
          }].map((item) => (
            <Card key={item.q}>
              <CardHeader>
                <CardTitle className="text-base">{item.q}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 dark:text-slate-300">{item.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 py-12 dark:border-slate-800">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">The modern OS for product teams.</p>
          </div>
          <div>
            <div className="text-sm font-semibold">Product</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#">Changelog</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Company</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><a href="#">About</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold">Legal</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-6xl px-4 text-xs text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} AcmeSaaS. All rights reserved.</div>
      </footer>
    </div>
  );
}
