import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, HeartHandshake, MessageSquareText, ShieldCheck } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { BUSINESS, ISAAC_PHOTO_URL } from "@/lib/business";
import { CtaBand } from "@/components/site/cta-band";

export const Route = createFileRoute("/about")({
  head: () =>
    seoHead({
      title: "About Isaac Khallouf & IGK Restoration Services",
      description:
        "Meet Isaac Khallouf, owner of IGK Restoration Services in Huntingdon, PA. Over five years of restoration experience and IICRC certifications.",
      path: "/about",
      image: { url: ISAAC_PHOTO_URL },
    }),
  component: AboutPage,
});

const values = [
  {
    icon: MessageSquareText,
    title: "Clear communication",
    body: "We explain what we see, what your options are, and why we recommend a particular approach.",
  },
  {
    icon: ShieldCheck,
    title: "Honest recommendations",
    body: "We recommend the work a property needs, and we tell you when something is not necessary.",
  },
  {
    icon: HeartHandshake,
    title: "Care for your property and household",
    body: "Restoration is stressful. We take the time to answer questions and keep you informed.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <p className="eyebrow">About IGK Restoration Services</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold leading-tight text-primary sm:text-5xl">
            Honest restoration help from a local owner
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            IGK Restoration Services is locally owned and based in Huntingdon, Pennsylvania. We help
            residential and commercial property owners through water damage, mold, fire, smoke,
            odor, and crime scene restoration.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <h2 className="text-3xl font-semibold text-primary">Our story</h2>
          <p>
            IGK Restoration Services was built on years of hands-on experience and a real commitment
            to helping people through difficult situations. Isaac Khallouf has over five years of
            restoration experience, and he leads with honest communication, dependable service, and
            quality workmanship from start to finish.
          </p>
          <p>
            Isaac is certified through the IICRC as a Water Damage Restoration Technician, Fire and
            Smoke Restoration Technician, Odor Control Technician, and Trauma and Crime Scene
            Restoration Technician. He also holds a Bloodborne Pathogen license with the
            Commonwealth of Pennsylvania. That training shapes how we approach every project: with
            knowledge, professionalism, and care.
          </p>
        </div>
        <aside aria-label="Credentials" className="h-fit space-y-6">
          <div className="overflow-hidden rounded-2xl border border-border shadow-md">
            <img
              src={ISAAC_PHOTO_URL}
              alt="Isaac Khallouf, owner of IGK Restoration Services"
              width={600}
              height={400}
              className="aspect-[4/3] w-full object-cover object-[center_18%]"
            />
          </div>
          <div className="surface-panel p-6">
            <h2 className="font-display text-lg font-semibold text-primary">Credentials</h2>
            <ul className="mt-4 divide-y divide-border">
              {BUSINESS.certifications.map((item) => (
                <li key={item} className="flex gap-3 py-3 text-sm text-foreground">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold text-primary">How we work with you</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <li key={value.title} className="surface-panel p-6">
                <value.icon className="size-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-primary">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand source="about_cta" title="Local expertise. A conversation away." />
    </>
  );
}
