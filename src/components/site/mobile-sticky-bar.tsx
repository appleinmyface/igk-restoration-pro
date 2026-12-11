import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { CallButton } from "./call-button";
import { btnOutline, btnBase } from "./button-styles";

export function MobileStickyBar() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [bar, setBar] = useState<{ page: string; inline: boolean } | null>(null);
  useEffect(() => {
    const actions = document.querySelector("[data-primary-actions]");
    const form = document.getElementById("estimate");
    const footer = document.querySelector("footer");
    function update() {
      const passed = !actions || actions.getBoundingClientRect().bottom <= 72;
      const rect = form?.getBoundingClientRect();
      const nearForm = rect && rect.top <= window.innerHeight && rect.bottom > 72;
      const nearFooter = footer && footer.getBoundingClientRect().top < window.innerHeight;
      const show = passed && !nearForm && !nearFooter;
      setBar(show ? { page: pathname, inline: Boolean(form) } : null);
    }
    const observer = new IntersectionObserver(update, { rootMargin: "-72px 0px 0px" });
    for (const el of [actions, form, footer]) if (el) observer.observe(el);
    update();
    return () => observer.disconnect();
  }, [pathname]);
  if (bar?.page !== pathname) return null;
  const estimate = (
    <Link
      to={bar.inline ? pathname : "/contact"}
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
