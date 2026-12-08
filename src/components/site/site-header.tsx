import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BUSINESS, LOGO_URL } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { CallButton } from "./call-button";
import { btnAccent, btnBase } from "./button-styles";

const navLink = "text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center"
          aria-label="IGK Restoration Services home"
        >
          <img src={LOGO_URL} alt="IGK Restoration Services" className="h-11 w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          <DropdownMenu>
            <DropdownMenuTrigger className={`${navLink} inline-flex items-center gap-1`}>
              Services
              <ChevronDown className="size-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {SERVICES.map((service) => (
                <DropdownMenuItem key={service.slug} asChild>
                  <Link to={service.path}>{service.name}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link to="/about" className={navLink}>
            About
          </Link>
          <Link to="/service-areas" className={navLink}>
            Service Areas
          </Link>
          <Link to="/contact" className={navLink}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <CallButton
            source="header"
            className="px-3 py-2 text-sm sm:px-4"
            label={
              <>
                <span className="sm:hidden">Call Now</span>
                <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
              </>
            }
          />
          <Link
            to="/contact"
            hash="estimate"
            className={`${btnBase} ${btnAccent} hidden px-4 py-2 text-sm xl:inline-flex`}
          >
            Free Estimate
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-border bg-background lg:hidden"
        >
          <div className="mx-auto grid max-w-6xl gap-1 px-4 py-4 sm:px-6">
            <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </p>
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
              >
                {service.name}
              </Link>
            ))}
            <div className="mt-2 grid gap-1 border-t border-border pt-3">
              <Link
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
              >
                About
              </Link>
              <Link
                to="/service-areas"
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
              >
                Service Areas
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
              >
                Contact
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
