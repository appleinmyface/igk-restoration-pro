import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS, HOURS } from "@/lib/business";
import { LOCATIONS } from "@/lib/locations";
import { SERVICES } from "@/lib/services";
import { CallButton } from "./call-button";
import { Brand } from "./brand";
const footerLink = "text-white/60 transition-colors hover:text-white";
export function SiteFooter() {
  return (
    <footer className="bg-navy-deep pb-6 text-white md:pb-0">
      <div className="site-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12 lg:py-20">
        <div>
          <Link to="/" aria-label="IGK Restoration Services home">
            <Brand inverse />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
            Local property restoration, led by Isaac Khallouf. Based in Huntingdon. Here for Central
            Pennsylvania.
          </p>
          <div className="mt-6">
            <CallButton
              source="footer"
              variant="text"
              className="text-lg text-white"
              label={BUSINESS.phoneDisplay}
            />
          </div>
          <a
            href={`mailto:${BUSINESS.email}`}
            className={`mt-3 inline-block text-xs ${footerLink}`}
          >
            {BUSINESS.email}
          </a>
          <div className="brand-line mt-7" />
        </div>
        <div>
          <h2 className="eyebrow !text-white/90">Our services</h2>
          <ul className="mt-6 space-y-3 text-xs leading-relaxed">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={s.path} className={footerLink}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow !text-white/90">Explore IGK</h2>
          <ul className="mt-6 space-y-3 text-xs">
            <li>
              <Link to="/about" className={footerLink}>
                Our company
              </Link>
            </li>
            <li>
              <Link to="/service-areas" className={footerLink}>
                Service areas
              </Link>
            </li>
            <li>
              <Link to="/contact" className={footerLink}>
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                hash="estimate"
                className={`inline-flex items-center gap-2 ${footerLink}`}
              >
                Free estimate <ArrowUpRight size={13} />
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow !text-white/90">Here to help</h2>
          <ul className="mt-6 space-y-4 text-xs">
            {HOURS.map((row) => (
              <li key={row.days}>
                <span className="block text-white/45">{row.days}</span>
                <span className="mt-1 block text-white/85">{row.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="site-container border-t border-white/10 py-7">
        <p className="eyebrow !text-white/50">Communities we serve</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-[11px]">
          {LOCATIONS.map((area) => (
            <li key={area.slug}>
              <Link to="/$area" params={{ area: area.slug }} className={footerLink}>
                {area.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col gap-4 py-6 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} IGK Restoration Services.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms
            </Link>
            <a
              href={BUSINESS.marketingPioneersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Website by Marketing Pioneers ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
