import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { CallButton } from "./call-button";
import { Brand } from "./brand";

const navLink =
  "text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary [&.active]:text-primary [&.active]:font-semibold";
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl">
      <div className="hidden border-b border-border bg-secondary/65 sm:block">
        <div className="site-container flex items-center justify-between py-2 text-[10px] font-medium tracking-wide text-muted-foreground">
          <span>
            Huntingdon, PA <span className="mx-2 text-border">/</span> Serving Central Pennsylvania
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[#73a533]" aria-hidden="true" /> 24/7
            emergency services
          </span>
        </div>
      </div>
      <div className="border-b border-border">
        <div className="site-container flex h-20 items-center justify-between gap-3">
          <Link to="/" aria-label="IGK Restoration Services home">
            <Brand />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <DropdownMenu>
              <DropdownMenuTrigger className={`${navLink} inline-flex items-center gap-1`}>
                Services <ChevronDown size={13} aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 rounded-xl p-2 shadow-xl">
                {SERVICES.map((service) => (
                  <DropdownMenuItem key={service.slug} asChild>
                    <Link to={service.path} className="flex justify-between py-3">
                      {service.name}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/about" className={navLink}>
              Our company
            </Link>
            <Link to="/service-areas" className={navLink}>
              Service areas
            </Link>
            <Link to="/contact" className={navLink}>
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <CallButton
              source="header"
              className="!hidden !min-h-10 !px-3 !py-2 !text-xs sm:!inline-flex sm:!px-4"
              label={
                <>
                  <span className="sm:hidden">Call now</span>
                  <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
                </>
              }
            />
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-primary lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-10rem)] overflow-auto border-b border-border bg-white shadow-xl lg:hidden"
        >
          <div className="site-container grid gap-1 py-5">
            <p className="eyebrow mb-2">Restoration services</p>
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={s.path}
                onClick={() => setMenuOpen(false)}
                className="flex justify-between rounded-lg px-2 py-3 text-sm font-medium text-primary hover:bg-secondary"
              >
                {s.name}
                <ArrowUpRight size={16} />
              </Link>
            ))}
            <div className="mt-3 grid border-t border-border pt-3">
              {[
                { to: "/about", label: "Our company" },
                { to: "/service-areas", label: "Service areas" },
                { to: "/contact", label: "Contact & free estimates" },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="px-2 py-3 text-sm font-semibold text-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
