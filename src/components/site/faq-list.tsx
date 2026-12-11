import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = { question: string; answer: ReactNode };

/** Native details/summary FAQ: crawlable, keyboard accessible, no client JS needed. */
export function FaqList({ items, idPrefix }: { items: FaqItem[]; idPrefix: string }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <details key={item.question} name={idPrefix} className="group py-5 sm:py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-semibold text-primary [&::-webkit-details-marker]:hidden">
            {item.question}
            <ChevronDown
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-4 max-w-2xl pr-6 text-base leading-[1.8] text-muted-foreground">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
