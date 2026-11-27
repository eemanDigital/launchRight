"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import Button from "@/components/ui/Button";
import { trackWhatsAppClick } from "@/lib/analytics";

export function LaunchButton({ source, children, ...props }) {
  return (
    <Button
      {...props}
      onClick={() => trackWhatsAppClick(source, "/business-launch")}>
      {children}
    </Button>
  );
}

export function LaunchLink({ source, children, ...props }) {
  return (
    <a
      {...props}
      onClick={() => trackWhatsAppClick(source, "/business-launch")}>
      {children}
    </a>
  );
}

function FaqItem({ faq, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      className={`rounded-2xl border transition-colors duration-300 ${
        open ? "border-green-2/60 bg-surface" : "border-line bg-white"
      }`}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left">
        <span className="text-sm font-bold text-navy sm:text-base">{faq.q}</span>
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
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-relaxed text-ink-soft">{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export function LaunchFAQ({ faqs }) {
  return (
    <div className="mt-10 space-y-3 sm:mt-12">
      {faqs.map((faq, i) => (
        <FaqItem key={faq.q} faq={faq} defaultOpen={i === 0} />
      ))}
    </div>
  );
}
