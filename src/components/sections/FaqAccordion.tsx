"use client";

import React, { useId, useState } from "react";

export interface FaqAccordionItem {
  q: string;
  a: string;
}

/**
 * Card accordion matching the Ulaş standard: one card per question,
 * first item open, only one open at a time, rotating chevron in a
 * circle, smooth height animation. Answers always stay in the HTML
 * so the text remains crawlable. Layout uses logical alignment, so
 * Arabic RTL flips automatically with the page direction.
 */
export function FaqAccordion({
  items,
  idPrefix,
}: {
  items: FaqAccordionItem[];
  idPrefix: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const baseId = `${idPrefix}-${reactId}`;

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border bg-[#FCFAF5] shadow-[0_1px_2px_rgba(69,72,63,0.06)] transition-colors duration-300 ${
              open ? "border-[#69715F]" : "border-[#D8D3C7] hover:border-[#69715F]"
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-start text-base font-medium leading-relaxed text-[#45483F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69715F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F0E8] sm:px-6 sm:py-5 sm:text-lg"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    open
                      ? "rotate-180 border-[#45483F] bg-[#45483F] text-[#F3F0E8]"
                      : "border-[#D8D3C7] bg-[#F3F0E8] text-[#45483F]"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm font-light leading-relaxed text-[#45483F] sm:px-6 sm:pb-6 sm:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
