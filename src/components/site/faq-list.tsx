import { campaignSearch } from "@/lib/tracking";
import { Link } from "@tanstack/react-router";
import type { ServicePath } from "@/lib/services";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: ReactNode;
  related?: { path: ServicePath; label: string };
};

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
            {item.related && (
              <p className="mt-3">
                <Link
                  to={item.related.path}
                  search={campaignSearch}
                  className="inline-flex min-h-11 items-center font-semibold text-accent underline"
                >
                  {item.related.label}
                </Link>
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
