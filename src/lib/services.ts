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

export type ServiceFaq = {
  question: string;
  answer: string;
  related?: { path: ServicePath; label: string };
};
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
    h1: "Water damage cleanup in Huntingdon, PA",
    eyebrow: "Water removal and drying",
    intro:
      "Water in the basement or a pipe burst upstairs? Call IGK any time. Tell us your town and whether water is still coming in so we can discuss the next step.",
    metaTitle: `Water Damage Restoration in Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Flooded basement or burst pipe in the Huntingdon area? Call IGK 24/7 at (855) 770-6237 for water extraction and drying. Review a free estimate before work starts.",
    heroImage: `${SITE_URL}/projects/basement-drying-1440.webp`,
    heroAlt: "Standing water across the floor of a home",
    intent: "emergency",
    estimateLabel: "Get a free estimate",
    overviewTitle: "What needs drying after a leak?",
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
      "A basement floor may look dry while the bottom of a wall is still wet. Isaac checks where the water traveled, takes moisture readings, and explains which materials can dry in place. If standing water needs to come out first, that’s part of the estimate.",
    process: [
      {
        title: "On the phone: tell us what happened",
        body: "Give us your town, when you noticed the water and which rooms are wet. If you don’t know where it came from, say so. We’ll discuss availability for a visit.",
      },
      {
        title: "At the visit: check how far it spread",
        body: "Isaac checks the affected floors, walls and nearby rooms with a moisture meter, including areas that look dry.",
      },
      {
        title: "Before work: review the estimate",
        body: "You see the proposed water removal, drying equipment and any materials that need to come out. You decide whether to go ahead.",
      },
    ],
    faqs: [
      {
        question: "What will Isaac check at a water damage assessment?",
        answer:
          "He asks when the water appeared, checks which floors and walls it reached, and takes moisture readings. Before work starts, he explains where water extraction is needed and what can dry in place.",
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
    h1: "Mold remediation in Huntingdon, PA",
    eyebrow: "Moisture assessment and cleanup",
    intro:
      "Mold on basement drywall or spots that keep coming back? Request a free estimate. Isaac checks the affected materials and explains what can be cleaned, what may need removal, and why.",
    metaTitle: `Mold Remediation Estimates in Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Request a free mold remediation estimate in Huntingdon, PA. IGK checks visible growth and recurring moisture and explains cleanup or removal before you approve work.",
    heroImage: `${SITE_URL}/moisture-inspection.webp`,
    heroAlt: "A technician measuring moisture on a discolored wall",
    intent: "estimate",
    estimateLabel: "Get my free mold estimate",
    overviewTitle: "When mold comes back in the same spot",
    cost: "A patch on an exposed basement wall and growth behind finished drywall can take different amounts of work. Your estimate accounts for access, the area involved and which materials need cleaning or removal.",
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
      "If spots reappear on the same wall after cleaning, tell Isaac when they came back and whether the area gets wet after rain or a leak. At the visit, he checks the wall and surrounding materials for moisture before recommending a cleanup plan.",
    process: [
      {
        title: "Tell us where you noticed it",
        body: "Send your town and the room involved. A description like “spots along the bottom of my basement drywall after a leak” is enough to start.",
      },
      {
        title: "Walk through the affected area",
        body: "Isaac looks at visible growth, checks for damp materials and asks about past leaks. He’ll explain what he can assess and where access is limited.",
      },
      {
        title: "Decide what work to approve",
        body: "Review which areas need to be isolated, what can be cleaned, and what may need removal. You get a free estimate before approving the work.",
      },
    ],
    faqs: [
      {
        question: "What information helps with a mold estimate?",
        answer:
          "Your town, the room and what you’ve noticed are enough. Mention any leaks or spots that returned after cleaning. You do not have to identify the type of mold before requesting a visit.",
      },
      {
        question: "Does basement mold removal mean taking out all the drywall?",
        answer:
          "Not necessarily. Isaac checks which materials are affected and explains whether they can be cleaned or need to come out. You can review the proposed removal area before approving it.",
      },
      {
        question: "Do you do mold testing?",
        answer:
          "The free estimate covers a visual and moisture assessment. It does not include laboratory sampling or a lab report.",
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
    h1: "Fire damage cleanup in Huntingdon and Central PA",
    eyebrow: "Fire damage cleanup",
    intro:
      "After officials clear the property for entry, we assess fire, smoke and water damage. Tell us which rooms were affected. We’ll help you sort out what needs cleaning, what may be salvageable and which repairs need a separate contractor.",
    metaTitle: `Fire Damage Cleanup in Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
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
        title: "Separate cleanup from rebuilding",
        body: "Go over the cleanup estimate with Isaac. Before you approve it, ask him to point out any structural repairs or rebuilding outside that estimate.",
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
          "Yes. If the main problem is soot on walls or a smoke smell in adjoining rooms, we can assess those surfaces and furnishings.",
        related: { path: "/smoke-restoration", label: "See what smoke and soot cleanup covers" },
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
    h1: "Smoke and soot cleanup in Huntingdon and Central PA",
    eyebrow: "Smoke and soot removal",
    intro:
      "Soot on the ceiling or a smoke smell in the furniture? We check where smoke traveled and explain which surfaces and fabrics can be cleaned.",
    metaTitle: `Smoke Damage & Soot Cleanup in Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Smoke restoration in Huntingdon, PA: soot removal, smoke odor treatment, and surface cleaning after fire or smoke exposure. Request a free estimate.",
    heroImage: `${MEDIA}69e6beba38381eafa8fa94d0.jpeg`,
    heroAlt: "Interior surfaces being assessed after smoke exposure",
    intent: "estimate",
    estimateLabel: "Get a smoke cleanup estimate",
    overviewTitle: "Where did the smoke settle?",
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
        body: "We look beyond the room where the smoke started, checking trim, soft furnishings and surfaces near vents for residue.",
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
        question: "What if another unit had the fire but mine smells of smoke?",
        answer:
          "Tell us which rooms smell of smoke and where you see residue. Your unit can be assessed for smoke cleanup even if nothing in it burned. If parts of your property burned too, ask about fire cleanup.",
        related: {
          path: "/fire-damage-restoration",
          label: "When the property also has fire damage",
        },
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
    h1: "Help with persistent odors in Huntingdon and Central PA",
    eyebrow: "Odor control",
    intro:
      "Pet odors, musty rooms or a smell that returns after cleaning? We look for the source and explain how to treat the materials holding the odor.",
    metaTitle: `Odor Assessment & Treatment in Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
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
      "A room can smell clean for a day and then turn musty again. Knowing whether it returns after rain or is strongest beside one wall helps Isaac decide where to look. The estimate explains which materials he recommends treating and why.",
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
        question: "What if the smell comes back after cleaning?",
        answer:
          "Tell us what you cleaned and how long the odor stayed away. Carpet padding, subfloors or damp materials may still be involved. We can explain the options once we assess the source.",
      },
      {
        question: "Do odors always mean mold?",
        answer:
          "A musty smell alone does not identify mold. Tell us if the room gets damp or if you also see spots returning on a wall. That helps us decide whether a moisture assessment is the better starting point.",
        related: { path: "/mold-remediation", label: "See how a mold assessment works" },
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
    h1: "Trauma and crime scene cleanup in Central PA",
    eyebrow: "Private restoration services",
    intro:
      "Talk privately with our Huntingdon team. Your town and a way to reach you are enough to start. You don’t need to describe the incident.",
    metaTitle: `Trauma & Crime Scene Cleanup in Huntingdon, PA | ${SITE_BRAND_SUFFIX}`,
    metaDescription:
      "Call IGK in Huntingdon at (855) 770-6237 to discuss cleanup after a traumatic event, or request a callback. No incident description is needed to get started.",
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
      "If you’re calling for a family member, a tenant or your business, you can start by asking how cleanup is arranged. Isaac will ask who can authorize access and whether the property has been released. You don’t need photos or a written account to make that first call.",
    process: [
      {
        title: "Choose a contact person",
        body: "Tell us whom to call back, the town and a convenient time. Keep incident details out of the form.",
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
        question: "What do I need to put in the callback form?",
        answer:
          "Enter your name and phone number. In the description box, your town and preferred callback time are enough. We can discuss access and any questions by phone.",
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
