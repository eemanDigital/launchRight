"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Caveat, Instrument_Serif } from "next/font/google";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  XMarkIcon,
  PlusIcon,
  MinusIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon,
  RocketLaunchIcon,
  ScaleIcon,
  LightBulbIcon,
  ChartBarIcon,
  BriefcaseIcon,
  CommandLineIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  ServerIcon,
  EnvelopeIcon,
  ClockIcon,
  CheckCircleIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  LifebuoyIcon,
} from "@heroicons/react/24/outline";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQSchema from "@/components/FAQSchema";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { DotGrid, StripeCircle } from "@/components/ui/Decor";
import { site } from "@/lib/homeData";
import { trackWhatsAppClick } from "@/lib/analytics";

const WHATSAPP = site.whatsapp;

/** Adds a pre-filled message to the WhatsApp link so every CTA says what the visitor wants. */
function wa(message) {
  try {
    const url = new URL(WHATSAPP);
    url.searchParams.set("text", message);
    return url.toString();
  } catch {
    return WHATSAPP;
  }
}

const MSG_GENERAL =
  "Hello JurisTech, I'd like to start a Business Launch. Please help me choose the right package.";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
});
const script = Caveat({ subsets: ["latin"], weight: ["500"] });

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const packages = [
  {
    id: "business-name",
    name: "Business Name Launch",
    short: "For sole proprietors and small service businesses",
    tagline:
      "Register your business name and open with a professional presence from day one.",
    price: "₦199,000",
    image: "/image/website2.png",
    cta: "Launch my business name",
    message:
      "Hello JurisTech, I'd like to start the Business Name Launch (₦199,000). Please send me the onboarding details.",
    features: [
      "Business Name registration, with CAC registration fees included",
      "Registration documents",
      "Four-page professional website",
      "One foundational business/service agreement",
      "One professional email setup, subject to eligibility",
      "Domain and hosting setup",
      "WhatsApp integration and basic SEO",
      "60-day technical support",
    ],
    note: "Additional pages, advanced functionality and customised contracts are separately quoted.",
    popular: false,
  },
  {
    id: "limited-company",
    name: "Private Limited Company Launch",
    short: "For founders who need a separate legal entity",
    tagline:
      "Incorporate properly, with the legal and digital foundation to trade and grow.",
    price: "₦249,000",
    image: "/image/website_laptop_mockup.png",
    cta: "Launch my company",
    message:
      "Hello JurisTech, I'd like to start the Private Limited Company Launch (₦249,000). Please send me the onboarding details.",
    features: [
      "Private limited company registration (₦1m share capital), with CAC registration fees included",
      "Certificate of Incorporation and MEMART",
      "One foundational shareholders/founders agreement",
      "One basic service agreement",
      "Four-page professional website",
      "One professional email setup, subject to eligibility",
      "Domain and hosting setup",
      "WhatsApp integration and basic SEO",
      "60-day technical support",
    ],
    note: "Complex shareholder arrangements, extensive negotiations and customised contracts are separately quoted.",
    popular: true,
  },
];

const included = [
  {
    icon: BuildingOfficeIcon,
    title: "CAC registration",
    desc: "We file and follow through. CAC registration fees are included in your package price.",
  },
  {
    icon: DocumentTextIcon,
    title: "Legal documents",
    desc: "Lawyer-drafted agreement(s) and registration documents so your business is on solid ground.",
  },
  {
    icon: GlobeAltIcon,
    title: "Four-page website",
    desc: "A professional, mobile-friendly website that shows customers you are the real deal.",
  },
  {
    icon: EnvelopeIcon,
    title: "Business email",
    desc: "A professional email address that looks right on every quote, invoice and proposal. Subject to eligibility.",
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: "WhatsApp and SEO",
    desc: "Customers can reach you in one tap, and your site is set up so people can find you.",
  },
  {
    icon: LifebuoyIcon,
    title: "60-day support",
    desc: "Questions after launch? You have a team to ask for two full months.",
  },
];

const faqs = [
  {
    q: "What do the two Business Launch packages cost?",
    a: "Business Name Launch is ₦199,000 and Private Limited Company Launch is ₦249,000. The prices differ because the legal requirements and deliverables differ. CAC registration fees are included in both. Payment is 60% to commence and 40% before final delivery.",
  },
  {
    q: "What is the difference between the two packages?",
    a: "Business Name Launch registers a business name and includes one foundational business or service agreement. Private Limited Company Launch incorporates a separate legal entity with ₦1 million share capital, and includes the Certificate of Incorporation, MEMART, one foundational shareholders/founders agreement and one basic service agreement. The website, email setup, WhatsApp, SEO and 60-day support are the same in both.",
  },
  {
    q: "Are the domain and hosting included?",
    a: "Yes. A standard domain and hosting setup is included in both packages, and you own the accounts directly. If you want a premium or high-priced domain name, the additional cost is paid separately and we tell you the amount before you commit.",
  },
  {
    q: "Which legal documents are included?",
    a: "Business Name Launch includes one foundational business or service agreement. Private Limited Company Launch includes one foundational shareholders/founders agreement and one basic service agreement. Complex shareholder arrangements, extensive negotiations, customised contracts and additional agreements are separately quoted.",
  },
  {
    q: "How long does the process take?",
    a: "Typical delivery is 7–15 working days, subject to complete information from you, CAC processing times and third-party turnaround. We send a clear checklist at onboarding and keep you updated at each stage.",
  },
  {
    q: "What information do I need to provide?",
    a: "A short onboarding form with your business details, valid identification (NIN, passport or driver's licence), proof of address, and any specific requirements for your website. We send you the exact checklist before work begins.",
  },
  {
    q: "Can I request additional website pages or features?",
    a: "Yes. Both packages include a professional four-page website. Additional pages, e-commerce functionality, custom design work and advanced functionality are quoted separately based on your requirements.",
  },
  {
    q: "Can I upgrade or add automation later?",
    a: "Yes. As you grow you can expand your website or move on to business automation and custom software such as a CRM, inventory system, admin dashboard or custom database. These are quoted as separate projects.",
  },
  {
    q: "Do you guarantee sales, rankings or approvals?",
    a: "No, and we do not make those promises. Business Launch delivers legal establishment and professional presentation. Outcomes such as sales and Google rankings depend on your product, market and how you run the business.",
  },
  {
    q: "What happens after the 60-day support period?",
    a: "You can continue with an ongoing support and maintenance plan or manage things yourself. The website, domain and hosting accounts remain yours.",
  },
  {
    q: "How does the 60/40 payment structure work?",
    a: "You pay 60% to commence work and the remaining 40% before final delivery. This applies to both packages.",
  },
];

/* ------------------------------------------------------------------ */
/* SHARED HELPERS                                                      */
/* ------------------------------------------------------------------ */

function Wave({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block w-full ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden="true">
      <path
        d="M0 70C180 118 360 112 560 70S960 0 1180 28 1380 84 1440 62V120H0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Trail({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 40"
      fill="none"
      className={className}
      aria-hidden="true">
      <path
        d="M2 32C28 36 44 8 76 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <path
        d="M118 4 80 18l12 4 4 12 22-30Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccentHeading({
  eyebrow,
  before,
  accent,
  after = "",
  description,
  light = false,
  center = false,
  className = "",
}) {
  return (
    <div
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`text-[11px] font-extrabold uppercase tracking-[0.22em] ${
            light ? "text-green-2" : "text-green-dark"
          }`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.6rem] ${
          light ? "text-white" : "text-navy"
        }`}>
        {before}{" "}
        <span
          className={`${serif.className} font-normal ${light ? "text-green-2" : "text-green-dark"}`}>
          {accent}
        </span>
        {after}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${light ? "text-white/65" : "text-ink-soft"}`}>
          {description}
        </p>
      )}
    </div>
  );
}

function CircleArrow({ className = "" }) {
  return (
    <span
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-navy shadow-card transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`}>
      <ArrowUpRightIcon className="h-4 w-4" strokeWidth={2.2} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* HERO                                                                */
/* ------------------------------------------------------------------ */

function LaunchHero() {
  const circles = [ScaleIcon, GlobeAltIcon, ChatBubbleLeftRightIcon];

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/image/building.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy via-navy/90 to-navy-lighter/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-green-2/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full border-[70px] border-white/[0.035]"
        aria-hidden="true"
      />

      <div className="container-wide relative z-10 grid gap-12 pb-40 pt-32 sm:pt-36 lg:min-h-[760px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-48 lg:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-green-2">
            Business Launch by JurisTech
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Don&apos;t just register your business.{" "}
            <span className={`${serif.className} font-normal text-green-2`}>
              Get it ready to do business.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            CAC registration, lawyer-drafted agreement, a professional website
            and business email, all handled by one team. Typical delivery in
            7–15 working days.
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white/80">
            {[
              "CAC registration fees included",
              "Lawyer-led",
              "One team, one process",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckIcon className="h-4 w-4 text-green-2" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={wa(MSG_GENERAL)}
              external
              onClick={() => trackWhatsAppClick("Business Launch Hero CTA")}>
              Start My Business Launch
              <ArrowRightIcon className="h-4 w-4" />
            </Button>
            <Button
              href="#packages"
              variant="outline"
              onClick={() =>
                trackWhatsAppClick("Business Launch Hero Packages")
              }>
              Compare packages
            </Button>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {circles.map((Icon, i) => (
                <span
                  key={i}
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-navy bg-white text-navy">
                  <Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
            <p className="text-xs font-semibold leading-snug text-white/70">
              Law + technology
              <br />
              60% to commence · 40% before final delivery
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
          <span
            className={`${script.className} pointer-events-none absolute -top-9 right-4 hidden items-center gap-2 text-xl text-white/80 sm:flex`}>
            <Trail className="h-6 w-16 text-white/70" />
            Pick yours
          </span>

          <div className="space-y-4">
            {packages.map((plan) => (
              <a
                key={plan.id}
                href="#packages"
                className="group block overflow-hidden rounded-3xl bg-white text-navy shadow-cover transition-transform duration-300 hover:-translate-y-1">
                <div
                  className="relative h-32 bg-cover bg-top"
                  style={{ backgroundImage: `url('${plan.image}')` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                  {plan.popular && (
                    <span className="absolute left-4 top-4 rounded-full bg-green-2 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-navy">
                      Most popular
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-[11px] font-bold text-green-dark">
                      <MapPinIcon className="h-3.5 w-3.5" />
                      {plan.id === "business-name"
                        ? "Business Name"
                        : "Private Limited Company"}
                    </p>
                    <h3 className="mt-1 text-base font-extrabold tracking-tight">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-muted">
                      {plan.short}
                    </p>
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-ink-soft">
                      <ClockIcon className="h-4 w-4 text-green-dark" />
                      7–15 working days · {plan.price}
                    </p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green-2 text-navy">
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <p
            className={`${script.className} absolute -bottom-12 right-2 -rotate-6 text-2xl leading-none text-white/85`}>
            Better
            <br />
            Together
          </p>
        </motion.div>
      </div>

      <Wave className="absolute -bottom-px left-0 h-20 text-white sm:h-28" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PROBLEM (before / after)                                            */
/* ------------------------------------------------------------------ */

function ProblemSection() {
  const before = [
    "Running between a CAC agent, a lawyer and a web developer",
    "Business documents scattered across different people",
    "Customers unsure whether you are a legitimate business",
    "No professional website or business email",
    "Contracts handled casually, with no legal protection",
  ];
  const after = [
    "Legally ready: registered, with the right documents in place",
    "Credibility ready: a website and business email customers trust",
    "Customer ready: they can find you and reach you on WhatsApp in one tap",
    "Professionally presented from your very first client conversation",
    "Ready to grow: a foundation you can build on as you scale",
  ];

  return (
    <section className="section-pad bg-white">
      <div className="container-wide">
        <Reveal>
          <AccentHeading
            center
            eyebrow="The problem"
            before="Stop piecing your business"
            accent="together."
            description="Most founders lose weeks coordinating a CAC agent, a lawyer, a web developer and an IT provider. Business Launch puts it all under one team, one process, one price."
          />
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
          <Reveal delay={0.05}>
            <div className="h-full rounded-[2rem] border border-line bg-surface p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-rose/10 text-rose">
                  <XMarkIcon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-extrabold tracking-tight text-navy">
                  Without Business Launch
                </h3>
              </div>
              <ul className="mt-8 space-y-4">
                {before.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                    <XMarkIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-navy p-7 text-white shadow-cover sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-green-2/15 blur-3xl" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-green-2/15 text-green-2">
                  <CheckIcon className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-extrabold tracking-tight">
                  With Business Launch
                </h3>
              </div>
              <ul className="relative mt-8 space-y-4">
                {after.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
                    <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="mt-10 text-center">
          <Button
            href={wa(MSG_GENERAL)}
            external
            onClick={() => trackWhatsAppClick("Business Launch Problem CTA")}>
            Get it all done in one launch
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* OUTCOMES                                                            */
/* ------------------------------------------------------------------ */

function OutcomesSection() {
  const stages = [
    {
      icon: ScaleIcon,
      title: "Legally ready",
      desc: "Properly registered, with the essential legal documents signed and in place.",
    },
    {
      icon: GlobeAltIcon,
      title: "Credibility ready",
      desc: "A professional website and business email that make clients take you seriously.",
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: "Customer ready",
      desc: "Customers can find you, learn what you offer and message you on WhatsApp.",
    },
    {
      icon: RocketLaunchIcon,
      title: "Ready to grow",
      desc: "A practical foundation you can expand with more pages and custom software.",
    },
  ];

  return (
    <section className="relative bg-surface">
      <Wave className="h-12 text-white sm:h-16" flip />
      <div className="container-wide section-pad !pt-10">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto h-[420px] w-full max-w-xl sm:h-[480px]">
              <div
                className="absolute left-0 top-0 h-[58%] w-[58%] overflow-hidden rounded-[2.5rem] rounded-bl-[4rem] bg-cover bg-center shadow-card"
                style={{ backgroundImage: "url('/image/website2.png')" }}
              />
              <div
                className="absolute right-0 top-4 h-[44%] w-[38%] overflow-hidden rounded-[2.5rem] rounded-tr-[4rem] bg-cover bg-center shadow-card"
                style={{ backgroundImage: "url('/image/building.jpg')" }}
              />
              <div
                className="absolute bottom-0 left-6 h-[44%] w-[88%] overflow-hidden rounded-[3rem] rounded-br-[5rem] bg-cover bg-center shadow-pop"
                style={{
                  backgroundImage: "url('/image/website_laptop_mockup.png')",
                }}
              />
              <span
                className="absolute -bottom-3 left-0 h-24 w-24 rounded-full bg-green-2/25 blur-xl"
                aria-hidden="true"
              />
              <span
                className="absolute -right-2 bottom-24 hidden h-16 w-16 rounded-full border-2 border-dashed border-green-2/60 sm:block"
                aria-hidden="true"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <AccentHeading
              eyebrow="What you get out of it"
              before="Walk away with a business that is"
              accent="ready to do business."
              description="This is more than a certificate. You finish with a business that is legally established, professionally presented and easy for customers to trust."
            />
            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {stages.map((stage) => (
                <div key={stage.title} className="flex items-start gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-white text-green-dark shadow-card">
                    <stage.icon className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold tracking-tight text-navy">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* PACKAGES                                                            */
/* ------------------------------------------------------------------ */

function PackageCard({ plan, index }) {
  const dark = plan.popular;
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border transition-transform duration-300 hover:-translate-y-1 ${
          dark
            ? "border-navy bg-navy text-white shadow-cover"
            : "border-line bg-white shadow-card"
        }`}>
        <div
          className="relative h-52 bg-cover bg-top"
          style={{ backgroundImage: `url('${plan.image}')` }}>
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              dark ? "from-navy via-navy/30" : "from-navy/80 via-navy/20"
            } to-transparent`}
          />
          {plan.popular && (
            <span className="absolute right-5 top-5 rounded-full bg-green-2 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-navy">
              Most popular
            </span>
          )}
          <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold text-green-2">
                <MapPinIcon className="h-3.5 w-3.5" />
                Package 0{index + 1}
              </p>
              <h3 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {plan.name}
              </h3>
            </div>
            <CircleArrow />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <p
            className={`text-sm leading-relaxed ${dark ? "text-white/65" : "text-muted"}`}>
            {plan.tagline}
          </p>
          <div
            className={`mt-5 border-b pb-5 ${dark ? "border-white/10" : "border-line-soft"}`}>
            <span
              className={`text-4xl font-black tracking-tight sm:text-5xl ${
                dark ? "text-green-2" : "text-navy"
              }`}>
              {plan.price}
            </span>
            <p
              className={`mt-2 text-xs ${dark ? "text-white/50" : "text-muted"}`}>
              CAC registration fees included · 60% to commence · 40% before
              final delivery
            </p>
          </div>
          <ul className="mt-5 flex-1 space-y-3">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                  dark ? "text-white/75" : "text-ink-soft"
                }`}>
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-green-2/15">
                  <CheckIcon
                    className={`h-3.5 w-3.5 ${dark ? "text-green-2" : "text-green-dark"}`}
                  />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <p
            className={`mt-6 rounded-2xl p-3 text-xs leading-relaxed ${
              dark ? "bg-white/5 text-white/55" : "bg-surface text-muted"
            }`}>
            {plan.note}
          </p>
          <Button
            href={wa(plan.message)}
            external
            variant={dark ? "volt" : "dark"}
            className="mt-6 w-full"
            onClick={() =>
              trackWhatsAppClick(`Business Launch ${plan.id} CTA`)
            }>
            {plan.cta}
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </div>
      </article>
    </Reveal>
  );
}

function PackagesSection() {
  const guides = [
    {
      title: "Choose Business Name Launch if…",
      points: [
        "You are a sole proprietor, freelancer or small service business",
        "You want to start lean and get trading quickly",
      ],
    },
    {
      title: "Choose Private Limited Company Launch if…",
      points: [
        "You want a separate legal entity for your business",
        "You have co-founders or plan to bring in partners or investors",
        "You want to look established to larger clients",
      ],
    },
  ];

  return (
    <section id="packages" className="section-pad scroll-mt-20 bg-white">
      <div className="container-wide">
        <Reveal>
          <AccentHeading
            center
            eyebrow="Packages and pricing"
            before="Two packages. One price. One"
            accent="coordinated launch."
            description="Pick the structure that fits your business. Registration fees are included, and the legal and digital foundation comes with it."
          />
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          {packages.map((plan, index) => (
            <PackageCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr_0.9fr]">
          {guides.map((g, i) => (
            <Reveal key={g.title} delay={0.05 * i}>
              <div className="h-full rounded-3xl border border-line bg-surface p-6">
                <h3 className="text-sm font-extrabold tracking-tight text-navy">
                  {g.title}
                </h3>
                <ul className="mt-3 space-y-2">
                  {g.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-dark" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-navy p-6 text-white">
              <div>
                <h3 className="text-sm font-extrabold tracking-tight">
                  Not sure which to pick?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  Tell us about your business on WhatsApp and we will point you
                  to the right package.
                </p>
              </div>
              <Button
                href={wa(MSG_GENERAL)}
                external
                variant="volt"
                className="mt-5 w-full"
                onClick={() =>
                  trackWhatsAppClick("Business Launch Packages Help")
                }>
                Ask us
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-8 text-center">
          <p className="mx-auto max-w-3xl text-xs leading-relaxed text-muted">
            Additional pages, advanced functionality and complex legal work are
            separately quoted. Scope and timelines are subject to complete
            information, CAC processing and third-party turnaround.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* WHAT'S INCLUDED + DOMAIN NOTE                                       */
/* ------------------------------------------------------------------ */

function IncludedSection() {
  return (
    <section className="relative bg-surface">
      <Wave className="h-12 text-white sm:h-16" flip />
      <div className="container-wide section-pad !pt-10">
        <Reveal>
          <AccentHeading
            center
            eyebrow="Included in both packages"
            before="Everything you need to start"
            accent="trading."
            description="No chasing five different providers. Here is what is handled for you."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <article className="h-full rounded-[2rem] border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-navy text-green-2">
                  <item.icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-base font-extrabold tracking-tight text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-green-2 px-6 py-8 sm:px-10">
            <StripeCircle className="absolute -right-10 -top-10 h-40 w-40 opacity-60" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-green-dark shadow-card">
                <ServerIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-extrabold tracking-tight text-navy">
                  Domain and hosting included
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-navy/85">
                  A standard domain and hosting setup comes with your package,
                  and you own the accounts. If you prefer a premium or
                  high-priced domain name, we will tell you the extra cost
                  upfront so there are no surprises.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* WEBSITE SHOWCASE                                                    */
/* ------------------------------------------------------------------ */

function WebsiteShowcaseSection() {
  const features = [
    { icon: DevicePhoneMobileIcon, label: "Mobile Responsive" },
    { icon: ServerIcon, label: "Domain Setup" },
    { icon: ChatBubbleLeftRightIcon, label: "WhatsApp Integration" },
    { icon: CommandLineIcon, label: "Basic SEO Setup" },
  ];

  return (
    <section className="section-pad bg-white">
      <div className="container-wide">
        <Reveal>
          <AccentHeading
            center
            eyebrow="Your website"
            before="A website that makes customers"
            accent="trust you."
            description="A responsive four-page website built around your business, so customers can learn about you and contact you straight away."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              src: "/image/website2.png",
              alt: "Professional business website built by JurisTech",
            },
            {
              src: "/image/website_laptop_mockup.png",
              alt: "Responsive website mockup shown on a laptop",
            },
          ].map((image, i) => (
            <Reveal key={image.src} delay={0.06 * i}>
              <div
                className={`overflow-hidden border border-line bg-white shadow-card ${
                  i === 0
                    ? "rounded-[2.5rem] rounded-bl-[4rem]"
                    : "rounded-[2.5rem] rounded-tr-[4rem]"
                }`}>
                <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose/60" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/60" />
                    <span className="h-3 w-3 rounded-full bg-green-2/70" />
                  </div>
                  <div className="mx-4 flex-1 rounded-full border border-line bg-white px-4 py-1.5 text-xs text-muted">
                    yourbusiness.com
                  </div>
                </div>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-auto w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.label} delay={0.05 * i}>
              <div className="flex flex-col items-center gap-2 rounded-3xl border border-line bg-surface px-4 py-5 text-center">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-green-dark shadow-card">
                  <feature.icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold text-navy">
                  {feature.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* WHO IT'S FOR                                                        */
/* ------------------------------------------------------------------ */

function WhoItsForSection() {
  const audiences = [
    {
      icon: LightBulbIcon,
      title: "New Founders",
      desc: "Turn your idea into a properly established business, without the runaround.",
    },
    {
      icon: ChartBarIcon,
      title: "Growing Businesses",
      desc: "Move from informal operations to a structure clients and partners respect.",
    },
    {
      icon: BriefcaseIcon,
      title: "Consultants & Professionals",
      desc: "Build credibility with proper registration and a digital presence.",
    },
    {
      icon: ScaleIcon,
      title: "Product & Service Businesses",
      desc: "Get the foundation you need to attract and serve customers professionally.",
    },
  ];

  return (
    <section className="relative bg-surface">
      <Wave className="h-12 text-white sm:h-16" flip />
      <div className="container-wide section-pad !pt-10">
        <Reveal>
          <AccentHeading
            center
            eyebrow="Who it's for"
            before="Built for entrepreneurs ready to take the"
            accent="next step."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, i) => (
            <Reveal key={audience.title} delay={0.06 * i}>
              <article className="h-full rounded-[2rem] border border-line bg-white p-6 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-navy text-green-2">
                  <audience.icon className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-base font-extrabold tracking-tight text-navy">
                  {audience.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {audience.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* HOW IT WORKS                                                        */
/* ------------------------------------------------------------------ */

function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Message us and choose your package",
      desc: "Tell us about your business. We confirm the right package and send your onboarding checklist.",
      tags: ["Package choice", "Name check"],
    },
    {
      num: "02",
      title: "We handle the setup",
      desc: "Registration, document preparation and website development begin. You do not chase anyone.",
      tags: ["CAC filing", "Website", "Legal docs"],
    },
    {
      num: "03",
      title: "Review and refine",
      desc: "Review the website and the agreed deliverables within the project scope.",
      tags: ["Your feedback", "Final checks"],
    },
    {
      num: "04",
      title: "Launch",
      desc: "Receive your completed business setup and start operating professionally.",
      tags: ["Handover", "60-day support"],
    },
  ];

  return (
    <section className="section-pad bg-white">
      <div className="container-wide">
        <Reveal>
          <AccentHeading
            center
            eyebrow="How it works"
            before="Four simple steps from payment to"
            accent="launch."
          />
        </Reveal>
        <div className="relative mx-auto mt-12 max-w-4xl space-y-4">
          <span
            className="pointer-events-none absolute bottom-8 left-[2.15rem] top-8 hidden border-l-2 border-dashed border-green-2/50 sm:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <Reveal key={step.num} delay={0.06 * i}>
              <div className="relative flex flex-col gap-4 rounded-[2rem] border border-line bg-white p-5 shadow-card sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy font-mono text-lg font-bold text-green-2">
                  {step.num}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-extrabold tracking-tight text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {step.desc}
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2 sm:justify-end">
                  {step.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-navy">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal
          delay={0.25}
          className="mt-8 flex flex-col items-center gap-5 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 text-sm font-bold text-navy">
            <ClockIcon className="h-5 w-5 text-green-dark" />
            Typical delivery: 7–15 working days, subject to complete information
            and third-party processing
          </span>
          <Button
            href={wa(MSG_GENERAL)}
            external
            onClick={() =>
              trackWhatsAppClick("Business Launch HowItWorks CTA")
            }>
            Start step one on WhatsApp
            <ArrowRightIcon className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* WHY JURISTECH                                                       */
/* ------------------------------------------------------------------ */

function WhyJurisTechSection() {
  const differentiators = [
    {
      icon: ScaleIcon,
      title: "LEGAL",
      desc: "Lawyer-led documentation and the right business structure from the start.",
    },
    {
      icon: CpuChipIcon,
      title: "TECHNOLOGY",
      desc: "Professional websites and practical digital infrastructure.",
    },
    {
      icon: CommandLineIcon,
      title: "ONE PROCESS",
      desc: "Registration, documents and digital presence handled in one coordinated launch.",
    },
  ];

  return (
    <section className="bg-white pb-16 sm:pb-24">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-12 text-white shadow-cover sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-2/15 blur-3xl" />
            <DotGrid className="absolute right-8 top-8 hidden h-20 w-20 opacity-25 sm:block" />
            <div className="relative">
              <AccentHeading
                light
                eyebrow="Why JurisTech"
                before="A law firm and a tech team,"
                accent="working as one."
                description="Most providers do either the legal side or the website. We do both, so your business gets a foundation that holds together."
              />
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {differentiators.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.06 * i }}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-green-2/15 text-green-2">
                      <item.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-sm font-extrabold tracking-widest">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-8 flex items-start gap-3 rounded-3xl border border-white/10 bg-white/5 p-5">
                <LightBulbIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-2" />
                <p className="text-sm leading-relaxed text-white/60">
                  Need more than the essentials? Custom CRM, inventory
                  management, customer accounts, admin dashboards and custom
                  databases are available as separate Business Automation /
                  Custom Software projects.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm font-bold">
                <span className="text-green-2">LAW</span>
                <span className="text-white/40">+</span>
                <span className="text-green-2">TECHNOLOGY</span>
                <span className="text-white/40">→</span>
                <span>BUSINESS LAUNCH</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

function FaqItem({ faq, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div
      className={`rounded-3xl border transition-colors duration-300 ${
        open ? "border-green-2/60 bg-white shadow-card" : "border-line bg-white"
      }`}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left">
        <span className="text-sm font-bold text-navy sm:text-base">
          {faq.q}
        </span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
            open ? "bg-green-2 text-navy" : "bg-surface text-navy"
          }`}>
          {open ? (
            <MinusIcon className="h-4 w-4" strokeWidth={3} />
          ) : (
            <PlusIcon className="h-4 w-4" strokeWidth={3} />
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden">
            <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQSection() {
  return (
    <section className="relative bg-surface">
      <Wave className="h-12 text-white sm:h-16" flip />
      <div className="container-wide section-pad max-w-4xl !pt-10">
        <Reveal>
          <AccentHeading
            center
            eyebrow="Get answers"
            before="Questions before you"
            accent="get started?"
            description="The essentials on pricing, scope and delivery."
          />
        </Reveal>
        <div className="mt-10 space-y-3 sm:mt-12">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={0.03 * i}>
              <FaqItem faq={faq} defaultOpen={i === 0} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="text-sm font-semibold text-ink-soft">
            Still have a question? Ask us directly.
          </p>
          <Button
            href={wa(
              "Hello JurisTech, I have a question about Business Launch.",
            )}
            external
            className="mt-4"
            onClick={() => trackWhatsAppClick("Business Launch FAQ WhatsApp")}>
            Chat With Us
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FINAL CTA                                                           */
/* ------------------------------------------------------------------ */

function FinalCTASection() {
  return (
    <section className="bg-surface pb-16 sm:pb-20 lg:pb-24">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-12 text-center text-white shadow-cover sm:px-12 sm:py-16 lg:py-20">
            <div
              className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15"
              style={{ backgroundImage: "url('/image/building.jpg')" }}
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-2/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 opacity-70">
              <StripeCircle className="h-full w-full" />
            </div>
            <Trail className="pointer-events-none absolute bottom-8 left-8 hidden h-10 w-28 text-white/30 sm:block" />

            <div className="relative mx-auto max-w-3xl">
              <p className={`${script.className} text-2xl text-green-2`}>
                Two packages. One coordinated launch.
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                Your business deserves more than a certificate.{" "}
                <span className={`${serif.className} font-normal text-green-2`}>
                  Launch it properly.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70">
                Message us on WhatsApp. We will confirm the right package and
                send your onboarding checklist, so you can start moving today.
              </p>
              <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
                {packages.map((plan) => (
                  <a
                    key={plan.id}
                    href={wa(plan.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(`Business Launch Final ${plan.id}`)
                    }
                    className="group rounded-3xl border border-white/15 bg-white/5 px-5 py-4 text-left backdrop-blur-sm transition-colors hover:border-green-2/60 hover:bg-white/10">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-green-2">
                      {plan.name}
                    </p>
                    <p className="mt-2 flex items-center justify-between text-2xl font-black tracking-tight">
                      {plan.price}
                      <ArrowRightIcon className="h-5 w-5 text-green-2 transition-transform group-hover:translate-x-1" />
                    </p>
                  </a>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Button
                  href={wa(MSG_GENERAL)}
                  external
                  onClick={() =>
                    trackWhatsAppClick("Business Launch Final CTA")
                  }>
                  Start My Business Launch
                  <ArrowRightIcon className="h-4 w-4" />
                </Button>
              </div>
              <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-7 text-xs text-white/70 sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-2" />
                  CAC registration fees included
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="h-5 w-5 text-green-2" />
                  60% to commence · 40% before final delivery
                </li>
                <li className="flex items-center gap-2">
                  <EnvelopeIcon className="h-5 w-5 text-green-2" />
                  {site.email}
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* STICKY MOBILE CTA                                                   */
/* ------------------------------------------------------------------ */

function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy/95 p-3 backdrop-blur md:hidden">
      <Button
        href={wa(MSG_GENERAL)}
        external
        className="w-full"
        onClick={() => trackWhatsAppClick("Business Launch Sticky Mobile CTA")}>
        Start My Business Launch
        <ArrowRightIcon className="h-4 w-4" />
      </Button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function BusinessLaunchPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white pb-20 md:pb-0">
      <Navbar />
      <LaunchHero />
      <ProblemSection />
      <OutcomesSection />
      <PackagesSection />
      <IncludedSection />
      <WebsiteShowcaseSection />
      <WhoItsForSection />
      <HowItWorksSection />
      <WhyJurisTechSection />
      <FAQSection />
      <FAQSchema items={faqs} />
      <FinalCTASection />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
