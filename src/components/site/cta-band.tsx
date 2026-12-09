import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { CallButton } from "./call-button";
import { btnBase, btnOutlineOnDark } from "./button-styles";

export function CtaBand({
  title = "Let’s get your property back on track.",
  source = "cta_band",
}: {
  title?: string;
  source?: string;
}) {
  const pathname = useLocation({ select: (location) => location.pathname });
  const estimatePath =
    pathname === "/" || pathname === "/water-damage-restoration" || pathname === "/mold-remediation"
      ? pathname
      : "/contact";
  return (
    <section className="friendly-cta text-white">
      <div className="site-container grid gap-8 py-14 md:grid-cols-[1.15fr_1fr] md:items-center md:py-20">
        <div>
          <p className="eyebrow !text-sky-200">Your local restoration team</p>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/65">
            Tell us what happened. We’ll help you understand your options. For urgent damage, please
            call.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-start lg:flex-row lg:justify-end">
          <CallButton source={source} variant="onDark" label={BUSINESS.phoneDisplay} />
          <Link to={estimatePath} hash="estimate" className={`${btnBase} ${btnOutlineOnDark}`}>
            Free estimate <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
