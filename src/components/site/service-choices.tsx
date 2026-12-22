import { campaignSearch } from "@/lib/tracking";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services";
import { ICONS } from "./service-icons";

export function ServiceChoices() {
  return (
    <section className="site-container section-space" aria-labelledby="services-heading">
      <h2 id="services-heading" className="section-heading">
        What happened?
      </h2>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {SERVICES.filter((s) => s.icon === "droplets" || s.icon === "biohazard").map((s) => {
          const water = s.icon === "droplets";
          const Icon = ICONS[s.icon];
          return (
            <Link
              key={s.slug}
              to={s.path}
              search={campaignSearch}
              className={`group flex items-center gap-4 rounded-xl p-5 transition-colors sm:gap-6 sm:p-8 ${water ? "bg-secondary text-primary hover:bg-[#d9eef9]" : "bg-[#eff6e6] text-primary hover:bg-[#e4f1d6]"}`}
            >
              <Icon
                size={36}
                className={water ? "shrink-0 text-accent" : "shrink-0 text-[#48751f]"}
                aria-hidden="true"
              />
              <span>
                <span className="block text-xl font-bold tracking-tight sm:text-2xl">
                  {water ? "Water is spreading" : "I noticed mold"}
                </span>
                <span className="mt-1 block text-foreground">
                  {water ? "Water removal and drying" : "Mold assessment and cleanup"}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="ml-auto shrink-0 transition-transform group-hover:translate-x-1"
              />
            </Link>
          );
        })}
      </div>
      <div className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.filter((s) => s.icon !== "droplets" && s.icon !== "biohazard").map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <Link
              key={s.slug}
              to={s.path}
              search={campaignSearch}
              className="flex items-center gap-3 border-b border-border py-4 font-semibold text-primary hover:text-accent"
            >
              <Icon size={20} className="shrink-0 text-accent" aria-hidden="true" />
              {s.icon === "shield" ? "Trauma & crime scene cleanup" : s.name}
              <ArrowRight className="ml-auto shrink-0" size={16} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
