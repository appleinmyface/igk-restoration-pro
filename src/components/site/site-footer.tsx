import { campaignSearch } from "@/lib/tracking";
import { Link } from "@tanstack/react-router";
import { BUSINESS, HOURS } from "@/lib/business";
import { CallButton } from "./call-button";
import { Brand } from "./brand";
export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="site-container grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.2fr_1fr]">
        <div>
          <Link search={campaignSearch} to="/" aria-label="IGK Restoration Services home">
            <Brand inverse />
          </Link>
          <div className="mt-4">
            <CallButton
              source="footer"
              variant="text"
              className="text-lg"
              label={BUSINESS.phoneDisplay}
            />
          </div>
          <a className="mt-2 inline-block hover:underline" href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-bold">Hours in Huntingdon, PA</h2>
          {HOURS.map((row) => (
            <p className="mt-1 text-white/85" key={row.days}>
              {row.days}: {row.time}
            </p>
          ))}
        </div>
        <nav aria-label="Footer" className="grid content-start gap-3 font-semibold lg:justify-end">
          <Link search={campaignSearch} to="/service-areas">
            Service areas
          </Link>
          <Link search={campaignSearch} to="/about">
            About IGK
          </Link>
          <Link search={campaignSearch} to="/contact">
            Contact
          </Link>
        </nav>
      </div>
      <div className="site-container flex flex-wrap gap-x-6 gap-y-3 border-t border-white/20 py-6 text-sm text-white/85">
        <p className="mr-auto">© {new Date().getFullYear()} IGK Restoration Services</p>
        <Link search={campaignSearch} to="/privacy-policy">
          Privacy policy
        </Link>
        <Link search={campaignSearch} to="/terms">
          Terms
        </Link>
        <a href={BUSINESS.marketingPioneersUrl} target="_blank" rel="noopener noreferrer">
          Website by Marketing Pioneers ↗
        </a>
      </div>
    </footer>
  );
}
