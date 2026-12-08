import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { trackPhoneClick } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import { btnBase, btnOnDark, btnOutline, btnPrimary } from "./button-styles";

type CallButtonProps = {
  /** Where the click happened, e.g. "header" or "mobile_sticky_bar". Used for tracking only. */
  source: string;
  variant?: "primary" | "onDark" | "outline" | "text";
  label?: ReactNode;
  className?: string;
};

const variantClass = {
  primary: `${btnBase} ${btnPrimary}`,
  onDark: `${btnBase} ${btnOnDark}`,
  outline: `${btnBase} ${btnOutline}`,
  text: "inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline",
};

export function CallButton({ source, variant = "primary", label, className }: CallButtonProps) {
  return (
    <a
      href={`tel:${BUSINESS.phoneTel}`}
      onClick={() => trackPhoneClick(source)}
      className={cn(variantClass[variant], className)}
    >
      <Phone className="size-5 shrink-0" aria-hidden="true" />
      {label ?? `Call ${BUSINESS.phoneDisplay}`}
    </a>
  );
}
