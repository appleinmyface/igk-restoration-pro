import { SITE_BRAND_SUFFIX, SITE_URL } from "./business";

const MEDIA = "https://assets.cdn.filesafe.space/BMHjQ7CGtQe3MT4DLHuT/media/";

export type ServicePath =
  | "/water-damage-restoration"
  | "/mold-remediation"
  | "/fire-damage-restoration"
  | "/smoke-restoration"
  | "/odor-control"
  | "/crime-scene-restoration";

export type ServiceIconKey = "droplets" | "biohazard" | "flame" | "cloud" | "wind" | "shield";

export type ServiceFaq = { question: string; answer: string };
export type ServiceStep = { title: string; body: string };

export type Service = {
  slug: string;
  path: ServicePath;
  name: string;
  icon: ServiceIconKey;
  cardSummary: string;
  h1: string;
  eyebrow: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  intent: "emergency" | "estimate" | "private";
  estimateLabel: string;
  overviewTitle: string;
  cost: string;
  training: string;
  review?: "water" | "mold";
  situations: string[];
  overview: string;
  process: [ServiceStep, ServiceStep, ServiceStep];
  faqs: ServiceFaq[];
  areaNote: string;
};

export const SERVICES: Service[] = [
  {
    slug: "water-damage-restoration",
    path: "/water-damage-restoration",
    name: "Water Damage Restoration",
    icon: "droplets",
    cardSummary: "Burst pipes, leaks, flooded basements, water extraction, and structural drying.",
    h1: "Water Damage Restoration in Central PA",
    eyebrow: "Water removal and drying",
    intro:
      "Burst pipe or flooded basement? Call our Huntingdon team. We remove standing water and check floors and walls for moisture you can’t see. Tell us your town and whether water is still coming in.",
    metaTitle: `Water Damage Restoration Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Water damage restoration in Huntingdon, PA: extraction, moisture detection, and structural drying. Call (855) 770-6237 for emergencies or request a free estimate.",
    heroImage: `${MEDIA}69e6be4e92b8c1ad7119ca16.jpeg`,
    heroAlt: "Standing water across the floor of a home",
    intent: "emergency",
    estimateLabel: "Get a free estimate",
    overviewTitle: "Water can travel beyond the puddle.",
    cost: "How far the water spread, the materials it reached and how long they need to dry all affect the cost.",
    training: "IICRC Water Damage Restoration Technician",
    review: "water",
    situations: [
      "Burst or frozen pipes",
      "Leaking water heaters, washers, or dishwashers",
      "Flooded basements after heavy rain",
      "Roof or window leaks that soaked ceilings and walls",
      "Sewage backups that need cleaning and disinfecting",
      "Standing water left behind after a storm",
    ],
    overview:
      "We check floors, walls and insulation for trapped moisture. After removing standing water, we set up drying equipment and track moisture readings so you know when materials are dry.",
    process: [
      {
        title: "Tell us where the water is",
        body: "Call with your town, the rooms affected and when the leak or flooding started.",
      },
      {
        title: "Trace the moisture",
        body: "We check the visible damage and use a meter to find moisture below the surface.",
      },
      {
        title: "Review the drying plan",
        body: "We explain what can dry in place, what needs removal and what the work will cost.",
      },
    ],
    faqs: [
      {
        question: "Should I call right away for water damage?",
        answer:
          "Yes. Water spreads quickly, and the first hours matter. Call (855) 770-6237. Emergency services are available 24/7.",
      },
      {
        question: "Is it safe to stay in a home with standing water?",
        answer:
          "Keep away from standing water, especially near outlets, electrical panels, and appliances. If you're unsure whether power is safe, stay out of the area and contact a licensed electrician before entering.",
      },
      {
        question: "How do you know when everything is dry?",
        answer:
          "We take moisture readings across affected materials and monitor them during drying. We don't rely only on how a surface looks or feels.",
      },
      {
        question: "Do you handle commercial properties too?",
        answer:
          "Yes. IGK serves residential and commercial property owners. Tell us the type of property when you call.",
      },
      {
        question: "Is the estimate free?",
        answer:
          "Yes. Estimates are free, and we'll explain the recommended work before you approve anything.",
      },
    ],
    areaNote:
      "We respond to water damage across Huntingdon and surrounding communities, including State College, Altoona, Johnstown, and Lewistown. Not sure we serve your area? Call us.",
  },
  {
    slug: "mold-remediation",
    path: "/mold-remediation",
    name: "Mold Remediation",
    icon: "biohazard",
    cardSummary: "Moisture assessment, containment, removal, and cleanup for visible mold growth.",
    h1: "Mold Remediation in Central PA",
    eyebrow: "Moisture assessment and cleanup",
    intro:
      "Spots on the wall or a musty basement? We’ll check for moisture and explain what can be cleaned and what may need removal.",
    metaTitle: `Mold Remediation Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Mold remediation in Huntingdon, PA: moisture assessment, containment, removal, and cleanup. Call (855) 770-6237 or request a free estimate today.",
    heroImage: `${SITE_URL}/moisture-inspection.webp`,
    heroAlt: "A technician measuring moisture on a discolored wall",
    intent: "estimate",
    estimateLabel: "Get my free mold estimate",
    overviewTitle: "What’s behind the mold?",
    cost: "The size of the area, access behind walls and the amount of material to contain or remove affect cost. Ask separately about lab testing if you need it.",
    training: "IICRC Water Damage Restoration Technician",
    review: "mold",
    situations: [
      "Visible growth on walls, ceilings, or around windows",
      "A musty smell that doesn't go away",
      "Mold after a water leak or flooding",
      "Condensation, humidity, or ventilation problems",
      "Growth in basements, crawlspaces, attics, or bathrooms",
      "Mold that returned after a previous cleanup",
    ],
    overview:
      "A wall can look clean while the source of moisture remains. We look for leaks or humidity, explain how to isolate the work area and identify materials that need cleaning, drying or removal.",
    process: [
      {
        title: "Describe what you noticed",
        body: "Include your town, where the spots or smell appeared and any recent leaks.",
      },
      {
        title: "Find the moisture source",
        body: "We inspect visible growth and check nearby materials for moisture.",
      },
      {
        title: "Review the cleanup plan",
        body: "We explain containment, cleaning and removal options before you decide.",
      },
    ],
    faqs: [
      {
        question: "Can you tell me if mold is affecting my health?",
        answer:
          "We are not medical professionals and can't diagnose health conditions. If you have health concerns, please talk with a doctor. We can describe the conditions we find and the work we recommend.",
      },
      {
        question: "Do you hold a mold-specific certification?",
        answer:
          "No. Isaac holds IICRC certifications in water damage, fire and smoke, odor control, and trauma and crime scene restoration. IGK does not claim a mold-specific certification.",
      },
      {
        question: "Do you do mold testing?",
        answer:
          "Our assessment focuses on moisture, visible growth, and conditions in the building. If you want lab sampling, we can talk through whether it makes sense for your situation. You may also arrange independent testing.",
      },
      {
        question: "Will the mold come back?",
        answer:
          "Mold is often linked to moisture that stays in a building. We address the moisture problems we find, but we cannot guarantee mold will never return. Managing humidity and water problems is the best long-term protection.",
      },
      {
        question: "Do you work on commercial properties?",
        answer: "Yes. We serve both residential and commercial property owners.",
      },
    ],
    areaNote:
      "We provide mold assessment and remediation across Huntingdon and central Pennsylvania, including Altoona, Bellefonte, State College, and Tyrone.",
  },
  {
    slug: "fire-damage-restoration",
    path: "/fire-damage-restoration",
    name: "Fire Damage Restoration",
    icon: "flame",
    cardSummary: "Soot and residue cleanup, debris removal, and repair planning after a fire.",
    h1: "Fire Damage Restoration in Central PA",
    eyebrow: "Fire damage cleanup",
    intro:
      "After officials clear the property for entry, we assess fire, smoke and water damage. Call to discuss cleanup and what can be saved.",
    metaTitle: `Fire Damage Restoration Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Fire damage restoration in Huntingdon, PA: soot and residue cleanup, odor treatment, and repair planning. Call (855) 770-6237 or request a free estimate.",
    heroImage: `${MEDIA}69e6bebac56ad279084d0d0e.jpeg`,
    heroAlt: "Restoration crew cleaning a fire-affected area",
    intent: "emergency",
    estimateLabel: "Request a free estimate",
    overviewTitle: "What can be saved after a fire?",
    cost: "Debris volume, smoke spread and water damage affect the cleanup estimate. Ask which repairs need a separate quote.",
    training: "IICRC Fire and Smoke Restoration Technician",
    situations: [
      "Kitchen and cooking fires",
      "Electrical fires in walls, attics, or panels",
      "Smoke and soot in rooms far from the fire",
      "Water damage from firefighting efforts",
      "Structural damage that needs assessment before rebuilding",
      "Belongings that need cleaning or disposal decisions",
    ],
    overview:
      "Soot can travel beyond the burned room. We check nearby surfaces and belongings, look for water from firefighting and separate cleanup from repairs that may need another contractor.",
    process: [
      {
        title: "Call after clearance",
        body: "Let us know your town, which rooms were affected and whether officials cleared the property.",
      },
      {
        title: "Assess the damage",
        body: "We check for soot, heat damage and water left after firefighting.",
      },
      {
        title: "Plan the cleanup",
        body: "Review what can be cleaned, what needs removal and where repairs may be necessary.",
      },
    ],
    faqs: [
      {
        question: "When should I call after a fire?",
        answer:
          "Call as soon as the property is cleared for re-entry. Call (855) 770-6237 and we'll help you understand the next steps. Emergency services are available 24/7.",
      },
      {
        question: "Do you clean smoke and soot too?",
        answer:
          "Yes. Smoke and soot are part of most fire jobs. See our smoke restoration page for more detail.",
      },
      {
        question: "Can you save my belongings?",
        answer:
          "Some items can be cleaned, and others may not be salvageable. We assess each item by material and explain what we recommend.",
      },
      {
        question: "Do you handle rebuilding?",
        answer:
          "Our focus is cleanup and restoration. We'll review the recommended repairs with you and let you know what we can handle directly and what may need another contractor.",
      },
      {
        question: "Is the estimate free?",
        answer: "Yes. Estimates are free, and we'll walk you through the recommended work.",
      },
    ],
    areaNote:
      "We serve fire-damaged properties across Huntingdon, Hollidaysburg, Tyrone, and other communities in our service area. Call to confirm we cover your location.",
  },
  {
    slug: "smoke-restoration",
    path: "/smoke-restoration",
    name: "Smoke Restoration",
    icon: "cloud",
    cardSummary: "Soot removal, smoke odor treatment, and surface cleaning after smoke exposure.",
    h1: "Smoke & Soot Cleanup in Central PA",
    eyebrow: "Smoke and soot removal",
    intro:
      "Soot on the ceiling or a smoke smell in the furniture? We check where smoke traveled and explain which surfaces and fabrics can be cleaned.",
    metaTitle: `Smoke Restoration Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Smoke restoration in Huntingdon, PA: soot removal, smoke odor treatment, and surface cleaning after fire or smoke exposure. Request a free estimate.",
    heroImage: `${MEDIA}69e6beba38381eafa8fa94d0.jpeg`,
    heroAlt: "Interior surfaces being assessed after smoke exposure",
    intent: "estimate",
    estimateLabel: "Get a smoke cleanup estimate",
    overviewTitle: "Why does the smell linger?",
    cost: "The number of affected rooms, type of residue and amount of fabric or furniture to treat determine the scope.",
    training: "IICRC Fire and Smoke Restoration Technician",
    situations: [
      "Soot on walls, ceilings, and trim",
      "Yellowing or film on painted surfaces",
      "Lingering smoke smell in carpet, drapes, or upholstery",
      "Smoke exposure from a nearby fire or wildfire",
      "Smoke carried through the HVAC system",
      "Smoke odor after a fire elsewhere in a multi-unit building",
    ],
    overview:
      "Smoke residue can settle in curtains, upholstery and carpet, even when nearby walls look clean. We check for residue, select cleaning methods for each surface and flag any ventilation issues.",
    process: [
      {
        title: "Describe the smoke",
        body: "Tell us your town, the source of the smoke and where you still notice it.",
      },
      {
        title: "Check the spread",
        body: "We inspect hard surfaces, furnishings and areas near air vents.",
      },
      {
        title: "Compare your options",
        body: "We explain where soot cleaning is enough and what may need odor treatment or replacement.",
      },
    ],
    faqs: [
      {
        question: "Why does the smoke smell linger?",
        answer:
          "Smoke residue settles into porous materials such as drywall, insulation, carpet, and fabric. Those materials keep releasing odor until they are cleaned or removed. Air fresheners usually only cover it.",
      },
      {
        question: "Can you clean soot from my furniture?",
        answer:
          "It depends on the material and how the soot has set. We'll assess each item and explain what can be cleaned and what may need to be replaced.",
      },
      {
        question: "Do you check the HVAC system?",
        answer:
          "We look at whether smoke has reached the HVAC system and recommend next steps if it has.",
      },
      {
        question: "Do you work on smoke damage without a fire at the property?",
        answer:
          "Yes. Smoke from cooking, nearby fires, or other sources can leave residue and odor. Call us to talk through your situation.",
      },
      {
        question: "Is the estimate free?",
        answer:
          "Yes. Estimates are free, and we explain our recommendations before any work is approved.",
      },
    ],
    areaNote:
      "We clean smoke-affected properties across Huntingdon and central Pennsylvania. Call (855) 770-6237 to confirm service in your community.",
  },
  {
    slug: "odor-control",
    path: "/odor-control",
    name: "Odor Control",
    icon: "wind",
    cardSummary: "Source-based treatment for musty, water, smoke, pet, and persistent odors.",
    h1: "Odor Removal in Central PA",
    eyebrow: "Odor control",
    intro:
      "Pet odors, musty rooms or a smell that returns after cleaning? We look for the source and explain how to treat the materials holding the odor.",
    metaTitle: `Odor Control Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Odor control in Huntingdon, PA: finding and treating the source of musty, smoke, water, and pet odors. Call (855) 770-6237 or request a free estimate.",
    heroImage: `${MEDIA}69d2dfee84c045c2747453ff.jpg`,
    heroAlt: "Interior room inspected for the source of a persistent odor",
    intent: "estimate",
    estimateLabel: "Get a free odor estimate",
    overviewTitle: "Where is the odor coming from?",
    cost: "Cost depends on where the odor has settled, how easy it is to reach and whether cleaning alone can address it.",
    training: "IICRC Odor Control Technician",
    situations: [
      "Musty smell in a basement, crawlspace, or closet",
      "Odor after water damage or flooding",
      "Smoke odor that remains after cleaning",
      "Pet odors in carpet, subfloor, or walls",
      "Stale odor in a vacant or closed-up property",
      "Odor from a sewage backup or drain problem",
    ],
    overview:
      "A smell in the carpet can come from the padding or subfloor beneath it. We check where odors are strongest and look for moisture or trapped residue before recommending treatment.",
    process: [
      {
        title: "Tell us where you notice it",
        body: "Share your town, when the smell started and which room is worst.",
      },
      {
        title: "Locate the source",
        body: "We check flooring, cabinets and nearby materials for trapped odor or moisture.",
      },
      {
        title: "Choose a treatment",
        body: "We explain what can be cleaned or deodorized and what may need to come out.",
      },
    ],
    faqs: [
      {
        question: "Can an air freshener or ozone fix the odor?",
        answer:
          "Air fresheners usually mask odor rather than remove it. We focus on the source, which gives a more reliable result.",
      },
      {
        question: "Do odors always mean mold?",
        answer:
          "No. Odors can come from water, sewage, smoke, pets, or stored materials. We inspect to find the cause rather than guessing.",
      },
      {
        question: "Can you help with a vacant property?",
        answer:
          "Yes. Odors can build up in closed spaces. Call us to talk through what you're noticing.",
      },
      {
        question: "Do you handle pet odors?",
        answer:
          "Yes. Pet odors can soak into carpet, padding, and subfloors. We assess how far they have reached.",
      },
      {
        question: "Is the estimate free?",
        answer:
          "Yes. We'll explain what we find and what we recommend before you approve any work.",
      },
    ],
    areaNote:
      "We provide odor control across Huntingdon, Altoona, Johnstown, and surrounding communities. Call to confirm service in your area.",
  },
  {
    slug: "crime-scene-restoration",
    path: "/crime-scene-restoration",
    name: "Crime Scene Restoration",
    icon: "shield",
    cardSummary: "Discreet, respectful cleanup and restoration after traumatic incidents.",
    h1: "Discreet Trauma & Crime Scene Cleanup",
    eyebrow: "Private restoration services",
    intro:
      "Talk privately with our Huntingdon team. Your town and a way to reach you are enough to start. You don’t need to describe the incident.",
    metaTitle: `Crime Scene Restoration Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Discreet crime scene and trauma restoration in Huntingdon, PA. Respectful cleanup, disinfection, and restoration. Call (855) 770-6237 to talk privately.",
    heroImage: `${SITE_URL}/huntingdon.svg`,
    heroAlt: "Illustration of a home in the hills of central Pennsylvania",
    intent: "private",
    estimateLabel: "Request a callback",
    overviewTitle: "What happens when you reach out?",
    cost: "The area involved, materials affected and work required determine the cost. We’ll discuss the estimate with you privately.",
    training: "IICRC Trauma and Crime Scene Restoration Technician",
    situations: [
      "A death or injury at a home or business",
      "Biohazard cleanup after an incident",
      "Bodily fluids and materials that need safe removal",
      "Cleanup after the scene has been released by authorities",
      "Properties that need restoration before they can be used again",
    ],
    overview:
      "We’ll ask how you prefer to be contacted and whether authorities have released the property. We can explain cleanup and restoration options to families, landlords and business owners.",
    process: [
      {
        title: "Choose how to reach us",
        body: "Call when you’re ready or leave your town and a preferred callback time.",
      },
      {
        title: "Confirm access",
        body: "We confirm that authorities have released the property before arranging an assessment.",
      },
      {
        title: "Review the work privately",
        body: "We’ll explain the scope, cost and timing and give you time to ask questions.",
      },
    ],
    faqs: [
      {
        question: "Is the work discreet?",
        answer:
          "Yes. We keep communication private and respectful, and we'll discuss how you would like to be contacted.",
      },
      {
        question: "Can you start right away?",
        answer:
          "We'll work with you to understand the situation and the release status of the scene. Call (855) 770-6237 to talk through timing.",
      },
      {
        question: "Are your technicians trained for biohazard cleanup?",
        answer:
          "Isaac holds an IICRC certification as a Trauma and Crime Scene Restoration Technician and a Bloodborne Pathogen license with the Commonwealth of Pennsylvania.",
      },
      {
        question: "Do you work with commercial property owners?",
        answer:
          "Yes. We serve residential and commercial property owners, including landlords and businesses.",
      },
      {
        question: "Is the estimate free?",
        answer:
          "Yes. We'll talk through the scope and recommended work before any decisions are made.",
      },
    ],
    areaNote:
      "We provide crime scene restoration across Huntingdon and central Pennsylvania. Call to confirm service in your community.",
  },
];

export function getService(slug: string): Service {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Unknown service: ${slug}`);
  }
  return service;
}
