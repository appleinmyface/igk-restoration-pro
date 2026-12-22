import { campaignSearch, trackEstimateClick } from "@/lib/tracking";
import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { SERVICES } from "@/lib/services";
import { ServiceActions } from "./service-actions";
import { CallButton } from "./call-button";
import { btnOutline, btnBase } from "./button-styles";

export function MobileStickyBar() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [bar, setBar] = useState<{ page: string; inline: boolean } | null>(null);
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;
    let pending = 0;
    const mobile = window.matchMedia("(max-width: 767px)");
    const footer = document.querySelector("footer");
    function update() {
      pending = 0;
      if (!mobile.matches || !main) {
        setBar(null);
        return;
      }
      const groups = Array.from(main.querySelectorAll("[data-primary-actions]"));
      const form = main.querySelector("#estimate");
      const passed = !groups[0] || groups[0].getBoundingClientRect().bottom < 72;
      const rect = form?.getBoundingClientRect();
      const nearForm = rect && rect.top <= window.innerHeight && rect.bottom > 72;
      const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight;
      const visibleActions = groups.slice(1).some((group) => {
        const rect = group.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 72;
      });
      const show = passed && !nearForm && !nearFooter && !visibleActions;
      const inline = Boolean(form);
      setBar((prev) =>
        !show
          ? null
          : prev?.page === pathname && prev.inline === inline
            ? prev
            : { page: pathname, inline },
      );
    }
    // Measure the current outlet after navigation, scroll restoration and iframe resize.
    // Only measuring intersection changes can miss a jump across the whole hero.
    function schedule() {
      if (!pending) pending = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(main);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
    };
  }, [pathname]);
  if (bar?.page !== pathname) return null;
  const landing = SERVICES.find((service) => service.path === pathname);
  if (landing) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <ServiceActions service={landing} placement="mobile" />
      </div>
    );
  }
  const estimate = (
    <Link
      to={bar.inline ? pathname : "/contact"}
      search={campaignSearch}
      hash="estimate"
      onClick={() => trackEstimateClick("mobile_sticky_bar")}
      className={`${btnBase} ${btnOutline} !px-2 text-sm`}
    >
      Free estimate
    </Link>
  );
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <CallButton source="mobile_sticky_bar" className="px-2 text-sm" label="Call IGK" />
      {estimate}
    </div>
  );
}
