import { campaignSearch, trackEstimateClick } from "@/lib/tracking";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import type { Service } from "@/lib/services";
import { CallButton } from "./call-button";
import { btnBase, btnOutline, btnOutlineOnDark, btnPrimary } from "./button-styles";

type Placement = "hero" | "mobile" | "closing" | "reviews";

export function ServiceActions({ service, placement }: { service: Service; placement: Placement }) {
  const mobile = placement === "mobile";
  const first = service.intent === "estimate";
  const discreet = service.intent === "private";
  const source = `${service.slug}_${placement}`;
  const outline = mobile ? btnOutline : btnOutlineOnDark;
  const size = mobile ? "!px-2 !text-sm" : "";
  const call = (
    <CallButton
      source={source}
      variant={first ? "outline" : "primary"}
      className={`${size} ${first && !mobile ? "border-white/75 bg-transparent text-white hover:bg-white hover:text-primary" : ""}`}
      label={
        mobile
          ? discreet
            ? "Call privately"
            : first
              ? "Call IGK"
              : "Call 24/7"
          : discreet
            ? "Speak privately with IGK"
            : service.intent === "emergency"
              ? `Call 24/7 · ${BUSINESS.phoneDisplay}`
              : `Call ${BUSINESS.phoneDisplay}`
      }
    />
  );
  const estimate = (
    <Link
      to={service.path}
      search={campaignSearch}
      hash="estimate"
      onClick={() => trackEstimateClick(source)}
      className={`${btnBase} ${first ? btnPrimary : outline} ${size}`}
    >
      {mobile ? (discreet ? "Request callback" : "Free estimate") : service.estimateLabel}
      {!mobile && <ArrowRight size={17} aria-hidden="true" />}
    </Link>
  );
  return (
    <div
      data-primary-actions={mobile ? undefined : placement}
      className={
        mobile
          ? "grid grid-cols-2 gap-2"
          : "flex flex-col gap-3 min-[560px]:flex-row min-[560px]:flex-wrap"
      }
    >
      {first ? estimate : call}
      {first ? call : estimate}
    </div>
  );
}
