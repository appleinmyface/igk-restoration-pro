import type { ReactNode } from "react";
import { CallButton } from "./call-button";

export function CtaBand({
  title,
  source,
  children,
}: {
  title: string;
  source: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-secondary">
      <div className="site-container flex flex-wrap items-center justify-between gap-6 py-10">
        <h2 className="text-2xl font-bold text-primary">{title}</h2>
        <div data-primary-actions className="flex flex-wrap gap-3">
          <CallButton source={source} />
          {children}
        </div>
      </div>
    </div>
  );
}
