import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, HeartHandshake, MessageSquareText, ShieldCheck } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/about")({
  head: () =>
    seoHead({
      title: "About Isaac Khallouf & IGK Restoration Services",
      description:
        "Meet Isaac Khallouf, owner of IGK Restoration Services in Huntingdon, PA. Over five years of restoration experience and IICRC certifications.",
      path: "/about",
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
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            About IGK Restoration Services
          </p>
          <h1 className="mt-3 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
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
          <h2 className="text-3xl font-bold text-primary">Our story</h2>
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
        <aside
          aria-label="Credentials"
          className="h-fit rounded-md border border-border bg-card p-6"
        >
          <h2 className="font-display text-lg font-semibold text-primary">Credentials</h2>
          <ul className="mt-4 divide-y divide-border">
            {BUSINESS.certifications.map((item) => (
              <li key={item} className="flex gap-3 py-3 text-sm text-foreground">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold text-primary">How we work with you</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <li key={value.title} className="rounded-md border border-border bg-card p-6">
                <value.icon className="size-6 text-accent" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-primary">{value.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Have a problem now?</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/85">
              Call to describe the situation. Emergency services are available 24/7, and estimates
              are free.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CallButton
              source="about_cta"
              variant="onDark"
              label={`Call ${BUSINESS.phoneDisplay}`}
            />
            <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutline}`}>
              Request a Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
