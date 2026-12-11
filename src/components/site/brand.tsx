import { LOGO_URL } from "@/lib/business";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-xl font-bold tracking-tight sm:text-2xl ${inverse ? "text-white" : "text-primary"}`}
    >
      <img
        src={LOGO_URL}
        alt=""
        width={48}
        height={48}
        className="size-10 shrink-0 rounded-full bg-white sm:size-12"
      />
      <span>
        IGK <span className="font-medium">Restoration</span>
      </span>
    </span>
  );
}
