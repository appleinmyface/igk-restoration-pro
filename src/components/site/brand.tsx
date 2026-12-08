import { LOGO_URL } from "@/lib/business";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <img
        src={LOGO_URL}
        alt=""
        width={48}
        height={48}
        className="size-10 shrink-0 rounded-full sm:size-12"
      />
      <span className={`flex flex-col ${inverse ? "text-white" : "text-primary"}`}>
        <span className="font-display text-xl font-extrabold leading-none tracking-[-0.04em] sm:text-2xl">
          IGK<span className="font-medium"> Restoration</span>
        </span>
        <span
          className={`mt-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] ${inverse ? "text-white/55" : "text-muted-foreground"}`}
        >
          Local expertise. Personal care.
        </span>
      </span>
    </span>
  );
}
