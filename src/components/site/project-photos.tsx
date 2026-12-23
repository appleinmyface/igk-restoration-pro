import { Link } from "@tanstack/react-router";
import { Maximize2 } from "lucide-react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { campaignSearch, trackEstimateClick } from "@/lib/tracking";
import { btnBase, btnPrimary } from "./button-styles";

const projects = {
  ceiling: {
    file: "wood-ceiling",
    title: "A vaulted wood ceiling",
    description:
      "Look above the ceiling fan. These two views show the wood boards before and after IGK’s work.",
    alts: [
      "Dark patches on the wood boards above a brass ceiling fan",
      "Wood boards above the same ceiling fan after the work",
    ],
  },
  shower: {
    file: "shower-seam",
    title: "A closer look at a shower seam",
    description:
      "The corner where the shower wall meets the base, photographed before and after cleanup.",
    alts: [
      "Dark staining along the shower seam and corner",
      "The shower seam and corner after cleanup",
    ],
  },
} as const;

export function ProjectComparison({
  project,
  home = false,
}: {
  project: keyof typeof projects;
  home?: boolean;
}) {
  const item = projects[project];
  return (
    <section className="project-band" aria-labelledby={item.file}>
      <div className="site-container project-layout">
        <div>
          <p className="eyebrow">IGK project photos</p>
          <h2 className="section-heading mt-3" id={item.file}>
            {project === "ceiling" && !home ? "Mold remediation: before and after" : item.title}
          </h2>
          <p className="my-4 max-w-md leading-relaxed">{item.description}</p>
          <Link
            to={home ? "/" : "/mold-remediation"}
            search={campaignSearch}
            hash="estimate"
            onClick={() => trackEstimateClick((home ? "home_" : "mold_") + item.file)}
            className={btnBase + " " + btnPrimary}
          >
            Request a free mold estimate
          </Link>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-4">
          {(["Before", "After"] as const).map((label, i) => {
            const stem = "/projects/" + item.file + "-" + label.toLowerCase();
            return (
              <Dialog key={label}>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="project-tile"
                    aria-label={"Enlarge " + label.toLowerCase() + " photo: " + item.title}
                  >
                    <img
                      src={stem + "-480.webp"}
                      srcSet={stem + "-480.webp 480w, " + stem + "-960.webp 960w"}
                      sizes="(max-width: 850px) 46vw, 320px"
                      alt={item.alts[i]}
                      width={480}
                      height={640}
                      loading="lazy"
                    />
                    <span>
                      {label}
                      <Maximize2 size={15} aria-hidden="true" />
                    </span>
                  </button>
                </DialogTrigger>
                <DialogContent
                  aria-describedby={undefined}
                  className="z-[110] max-w-[min(94vw,42rem)] p-4"
                >
                  <DialogTitle>
                    {item.title} · {label}
                  </DialogTitle>
                  <img
                    src={stem + "-960.webp"}
                    className="mx-auto max-h-[72dvh] w-auto object-contain"
                    width={960}
                    height={1280}
                    alt={item.alts[i]}
                  />
                </DialogContent>
              </Dialog>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FieldPhoto({
  photo,
  alt,
  caption,
}: {
  photo: "crawlspace-drying" | "crew-kitchen" | "crew-wall";
  alt: string;
  caption: string;
}) {
  const stem = "/projects/" + photo;
  return (
    <figure className="min-w-0">
      <img
        src={stem + "-480.webp"}
        srcSet={stem + "-480.webp 480w, " + stem + "-900.webp 900w"}
        sizes="(max-width: 700px) 90vw, 520px"
        loading="lazy"
        width={480}
        height={640}
        className="aspect-[4/3] w-full rounded-lg object-cover object-center"
        alt={alt}
      />
      <figcaption className="mt-2 text-sm leading-relaxed">{caption}</figcaption>
    </figure>
  );
}
