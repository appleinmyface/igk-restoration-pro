import { Link } from "@tanstack/react-router";
import { BUSINESS, HOURS, LOGO_URL, SERVICE_AREAS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { CallButton } from "./call-button";

const footerLink =
  "text-primary-foreground/85 transition-colors hover:text-primary-foreground hover:underline underline-offset-4";
const columnTitle = "text-sm font-semibold uppercase tracking-wider text-primary-foreground";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <img
            src={LOGO_URL}
            alt="IGK Restoration Services"
            className="h-12 w-auto rounded-sm bg-background p-1"
          />
          <p className="text-sm leading-relaxed text-primary-foreground/80">
            Locally owned property restoration in Huntingdon, Pennsylvania. Owner: {BUSINESS.owner}.
          </p>
          <div className="space-y-2 text-sm">
            <CallButton source="footer" variant="text" className="text-primary-foreground" />
            <p>
              <a href={`mailto:${BUSINESS.email}`} className={footerLink}>
                {BUSINESS.email}
              </a>
            </p>
            <p className="text-primary-foreground/80">{BUSINESS.baseLocation}</p>
          </div>
        </div>

        <div>
          <h2 className={columnTitle}>Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link to={service.path} className={footerLink}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={columnTitle}>Hours</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {HOURS.map((row) => (
              <li key={row.days}>
                <span className="block text-primary-foreground/70">{row.days}</span>
                <span className="font-semibold">{row.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-primary-foreground/80">Estimates are free.</p>
        </div>

        <div>
          <h2 className={columnTitle}>Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/about" className={footerLink}>
                About
              </Link>
            </li>
            <li>
              <Link to="/service-areas" className={footerLink}>
                Service Areas
              </Link>
            </li>
            <li>
              <Link to="/contact" className={footerLink}>
                Contact &amp; Free Estimates
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className={footerLink}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={footerLink}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
          <h2 className={`${columnTitle} mb-3`}>Service Areas</h2>
          <p className="text-sm leading-relaxed text-primary-foreground/80">
            {SERVICE_AREAS.join(" · ")}
          </p>
        </div>
        <div className="border-t border-primary-foreground/15">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>© 2026 IGK Restoration Services. All rights reserved.</p>
            <p>
              Website by{" "}
              <a
                href={BUSINESS.marketingPioneersUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Marketing Pioneers
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
