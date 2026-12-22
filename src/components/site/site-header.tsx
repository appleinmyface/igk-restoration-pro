import { campaignSearch } from "@/lib/tracking";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, MapPin, Menu, X } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { LOCATIONS } from "@/lib/locations";
import { SERVICES } from "@/lib/services";
import { ICONS } from "./service-icons";
import { Brand } from "./brand";
import { CallButton } from "./call-button";

const groups = ["Services", "Service areas"] as const;
type Group = (typeof groups)[number];

function HomeLink({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      search={campaignSearch}
      activeOptions={{ exact: true, includeSearch: false }}
      className={`flex min-h-12 min-w-11 shrink-0 items-center justify-center text-sm font-semibold underline-offset-4 hover:text-accent hover:underline aria-[current=page]:text-accent aria-[current=page]:underline ${className}`}
    >
      Home
    </Link>
  );
}

export function SiteHeader() {
  const path = useLocation({ select: (location) => location.pathname });
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState<Group | null>(null);

  function close() {
    setGroup(null);
    setMobile(false);
  }
  useEffect(close, [path]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  const landing = SERVICES.find((item) => item.path === path);
  if (landing) {
    return (
      <header className="sticky top-0 z-50 border-b bg-white text-primary">
        <div className="site-container flex min-h-[72px] items-center justify-between gap-3 lg:min-h-[84px]">
          <Link
            search={campaignSearch}
            to="/"
            aria-label="IGK Restoration Services home"
            className="flex min-w-0 max-[420px]:[&>span]:text-base"
          >
            <Brand />
          </Link>
          <nav
            aria-label="Service information"
            className="ml-auto flex items-center gap-7 text-sm font-semibold lg:ml-0"
          >
            <HomeLink />
            <a href="#process" className="hidden hover:underline lg:block">
              How it works
            </a>
            <a href="#coverage" className="hidden hover:underline lg:block">
              Service area
            </a>
            <a href="#questions" className="hidden hover:underline lg:block">
              FAQs
            </a>
          </nav>
          <CallButton
            source={`${landing.slug}_header`}
            variant="text"
            className="min-h-12 shrink-0 text-sm sm:text-base"
            label={
              <>
                <span className="sm:hidden">Call IGK</span>
                <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
              </>
            }
          />
        </div>
      </header>
    );
  }
  return (
    <header
      ref={header}
      className="sticky top-0 z-50 border-b border-border bg-white/95 text-primary backdrop-blur-xl"
      onClick={(event) => {
        if ((event.target as Element).closest("a")) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (group) {
          header.current
            ?.querySelector<HTMLButtonElement>('button[data-group][aria-expanded="true"]')
            ?.focus();
          setGroup(null);
        } else if (mobile) {
          toggle.current?.focus();
          close();
        }
      }}
    >
      <div className="site-container flex min-h-[72px] items-center justify-between gap-3 lg:min-h-[84px]">
        <Link
          search={campaignSearch}
          to="/"
          aria-label="IGK Restoration Services home"
          className="flex min-w-0 max-[420px]:[&>span]:text-base"
        >
          <Brand />
        </Link>
        <HomeLink className="ml-auto lg:hidden" />
        <button
          ref={toggle}
          type="button"
          className="order-last flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#102f4533] text-sm font-semibold min-[360px]:px-2.5 lg:hidden"
          aria-expanded={mobile}
          aria-controls="primary-menu"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => {
            setGroup(null);
            setMobile(!mobile);
          }}
        >
          {mobile ? <X size={21} /> : <Menu size={21} />}
          <span className="hidden min-[360px]:inline">{mobile ? "Close" : "Menu"}</span>
        </button>
        <nav
          id="primary-menu"
          aria-label="Primary"
          className={`${mobile ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-11rem)] overflow-y-auto border-b border-border bg-white px-5 py-3 text-sm font-semibold shadow-xl lg:static lg:flex lg:max-h-none lg:items-center lg:gap-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          <HomeLink className="hidden px-3 lg:flex" />
          {groups.map((name, index) => (
            <div
              key={name}
              className="relative"
              onBlur={(event) => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                  setGroup((current) => (current === name ? null : current));
                }
              }}
            >
              <button
                type="button"
                data-group={name}
                aria-expanded={group === name}
                aria-controls={`navigation-${index}`}
                onClick={() => setGroup(group === name ? null : name)}
                className="group flex min-h-12 w-full items-center justify-between gap-1.5 rounded-xl px-3 hover:text-accent aria-expanded:bg-secondary aria-expanded:text-accent"
              >
                {name}
                <ChevronDown
                  size={15}
                  className="transition-transform group-aria-expanded:rotate-180"
                />
              </button>
              <div
                hidden={group !== name}
                id={`navigation-${index}`}
                className="rounded-2xl bg-white p-2 lg:absolute lg:left-1/2 lg:top-full lg:mt-3 lg:max-h-[calc(100dvh-7rem)] lg:overflow-auto lg:w-[32rem] lg:-translate-x-1/2 lg:border lg:border-border lg:p-4 lg:shadow-[0_18px_48px_-16px_#102f4545]"
              >
                {name === "Services" ? (
                  <div className="grid sm:grid-cols-2">
                    {SERVICES.map((service) => {
                      const Icon = ICONS[service.icon];
                      return (
                        <Link
                          search={campaignSearch}
                          key={service.slug}
                          to={service.path}
                          className="flex min-h-12 items-center gap-3 rounded-xl p-2 hover:bg-secondary aria-[current=page]:bg-secondary"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-accent">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          {service.name}
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    <Link
                      search={campaignSearch}
                      to="/service-areas"
                      className="flex min-h-12 items-center gap-2 rounded-lg bg-secondary px-3 text-accent hover:underline"
                    >
                      <MapPin size={17} />
                      All service areas
                      <ArrowUpRight className="ml-auto" size={16} />
                    </Link>
                    <div className="mt-2 grid min-[380px]:grid-cols-2 sm:grid-cols-3">
                      {LOCATIONS.map((area) => (
                        <Link
                          search={campaignSearch}
                          key={area.slug}
                          to="/$area"
                          params={{ area: area.slug }}
                          className="flex min-h-11 items-center rounded-lg px-2 text-[13px] font-medium hover:bg-secondary aria-[current=page]:bg-secondary"
                        >
                          {area.name}
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
          <Link
            search={campaignSearch}
            to="/about"
            className="flex min-h-12 items-center px-3 hover:text-accent aria-[current=page]:text-accent"
          >
            About IGK
          </Link>
          <Link
            search={campaignSearch}
            to="/contact"
            className="flex min-h-12 items-center px-3 hover:text-accent aria-[current=page]:text-accent"
          >
            Contact
          </Link>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <span className="hidden text-xs font-semibold text-accent xl:block">
            24/7 emergency help
          </span>
          <CallButton source="header" className="rounded-xl px-4 py-3" />
        </div>
      </div>
    </header>
  );
}
