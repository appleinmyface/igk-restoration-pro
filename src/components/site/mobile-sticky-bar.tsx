import { Link } from "@tanstack/react-router";
import { CallButton } from "./call-button";
import { btnOutline, btnBase } from "./button-styles";

/** Mobile-only action bar: Call Now and Free Estimate are always one tap away. */
export function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_24px_#15335d0a] backdrop-blur-xl md:hidden">
      <CallButton source="mobile_sticky_bar" className="w-full px-3 py-3" label="Call Now" />
      <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutline} w-full px-3 py-3`}>
        Free Estimate
      </Link>
    </div>
  );
}
