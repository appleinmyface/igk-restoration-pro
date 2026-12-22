import { campaignSearch } from "@/lib/tracking";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CallButton } from "./call-button";
import { BUSINESS } from "@/lib/business";

export function Coverage({ directory = false }: { directory?: boolean }) {
  const Heading = directory ? "h1" : "h2";
  return (
    <section className={directory ? "bg-secondary" : "bg-linear-to-b from-secondary to-[#f4f9fc]"}>
      <div className="site-container grid items-center gap-5 py-8 md:grid-cols-[1.8fr_1fr] md:py-10">
        <div>
          <p className="eyebrow">Service areas</p>
          <Heading className="section-heading mt-3">Serving Central Pennsylvania</Heading>
          <p className="mt-4">
            Based in Huntingdon, PA.{" "}
            <CallButton
              source="coverage_check"
              variant="text"
              className="text-accent align-middle"
              label={`Call ${BUSINESS.phoneDisplay}`}
            />{" "}
            to check coverage.
          </p>
          {!directory && (
            <Link
              search={campaignSearch}
              to="/service-areas"
              className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline"
            >
              See all service areas <ArrowRight size={18} />
            </Link>
          )}
        </div>
        <img
          src="/huntingdon.svg"
          className="mx-auto w-full max-w-[17rem] max-md:hidden"
          alt=""
          loading={directory ? "eager" : "lazy"}
          width={560}
          height={405}
        />
      </div>
    </section>
  );
}
