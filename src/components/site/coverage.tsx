import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CallButton } from "./call-button";
import { BUSINESS } from "@/lib/business";

export function Coverage({ directory = false }: { directory?: boolean }) {
  const Heading = directory ? "h1" : "h2";
  return (
    <section className="bg-secondary">
      <div className="site-container grid items-center gap-6 py-10 md:grid-cols-[1.6fr_1fr] md:py-14">
        <div>
          <p className="eyebrow">Service areas</p>
          <Heading className="section-heading mt-3">
            Based in Huntingdon.
            <br />
            Serving Central Pennsylvania.
          </Heading>
          <p className="mt-4">
            Don’t see your town?{" "}
            <CallButton
              source="coverage_check"
              variant="text"
              className="text-accent"
              label={`Call ${BUSINESS.phoneDisplay}`}
            />{" "}
            to check coverage.
          </p>
          {!directory && (
            <Link
              to="/service-areas"
              className="mt-6 inline-flex items-center gap-2 font-bold text-primary hover:underline"
            >
              See all service areas <ArrowRight size={18} />
            </Link>
          )}
        </div>
        <img
          src="/huntingdon.svg"
          className="mx-auto w-full max-w-[22rem] max-md:max-w-[14rem]"
          alt=""
          loading={directory ? "eager" : "lazy"}
          width={560}
          height={405}
        />
      </div>
    </section>
  );
}
