"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ServiceText } from "@/app/_components/ServiceLink";
import type { ServiceCopy } from "@/app/services/_lib/catalog";

type Question = { question: string; answer: ServiceCopy };

function FaqItem({
  item,
  open,
  onToggle,
}: {
  item: Question;
  open: boolean;
  onToggle: () => void;
}) {
  const answerId = useId();
  const answer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = answer.current;
    if (!element || !open) return;

    function resize() {
      if (element) element.style.maxHeight = `${element.scrollHeight}px`;
    }

    resize();
    const observer = new ResizeObserver(resize);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div className={open ? "faq-item open" : "faq-item"}>
      <button
        type="button"
        className="faq-q"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={onToggle}
      >
        <span>{item.question}</span>
        <svg
          className="icon-chevron"
          width="24"
          height="24"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        id={answerId}
        className="faq-a"
        ref={answer}
        aria-hidden={!open}
        inert={!open}
        style={{
          maxHeight: open ? undefined : 0,
          overflow: "hidden",
          transition: "max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="faq-a-inner">
          <p><ServiceText text={item.answer} /></p>
        </div>
      </div>
    </div>
  );
}

export default function FaqAccordion({ items }: { items: Question[] }) {
  const [active, setActive] = useState<string | null>(null);

  return items.map((item) => (
    <FaqItem
      item={item}
      key={item.question}
      open={item.question === active}
      onToggle={() => setActive((current) => (current === item.question ? null : item.question))}
    />
  ));
}
