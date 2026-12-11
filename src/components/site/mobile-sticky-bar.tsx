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
    const groups = Array.from(document.querySelectorAll("[data-primary-actions]"));
    const actions = groups[0];
    const form = document.getElementById("estimate");
    const footer = document.querySelector("footer");
    function update() {
      const passed = !actions || actions.getBoundingClientRect().bottom <= 72;
      const rect = form?.getBoundingClientRect();
      const nearForm = rect && rect.top <= window.innerHeight && rect.bottom > 72;
      const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight;
      const visibleActions = groups.slice(1).some((group) => {
        const rect = group.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 72;
      });
      const show = passed && !nearForm && !nearFooter && !visibleActions;
      setBar(show ? { page: pathname, inline: Boolean(form) } : null);
    }
    const observer = new IntersectionObserver(update, { rootMargin: "-72px 0px 0px" });
    for (const el of [...groups, form, footer]) if (el) observer.observe(el);
    update();
    return () => observer.disconnect();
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
      search={true}
      hash="estimate"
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
