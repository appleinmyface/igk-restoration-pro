const MEDIA = "https://assets.cdn.filesafe.space/BMHjQ7CGtQe3MT4DLHuT/media/";

export const ISAAC_PHOTO_URL =
  "https://vibe.filesafe.space/1796748716171425753/attachments/0652c106-21e3-4c8e-8cf8-43f2ca4a7a81.png";

export const HOME_HERO_IMAGE = ISAAC_PHOTO_URL;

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
  emergency: boolean;
  situations: string[];
  overview: string[];
  process: ServiceStep[];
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
    h1: "Water Damage Restoration in Huntingdon, PA",
    eyebrow: "Water Damage Restoration",
    intro:
      "Water moves fast and reaches places you can't see. IGK responds to leaks, burst pipes, and flooded basements across central Pennsylvania, starting with a phone call so you know what to do first.",
    metaTitle: "Water Damage Restoration Huntingdon, PA | IGK",
    metaDescription:
      "Water damage restoration in Huntingdon, PA: extraction, moisture detection, and structural drying. Call (855) 770-6237 for emergencies or request a free estimate.",
    heroImage: `${MEDIA}69e6be4e92b8c1ad7119ca16.jpeg`,
    heroAlt: "Standing water inside a residential property",
    emergency: true,
    situations: [
      "Burst or frozen pipes",
      "Leaking water heaters, washers, or dishwashers",
      "Flooded basements after heavy rain",
      "Roof or window leaks that soaked ceilings and walls",
      "Sewage backups that need cleaning and disinfecting",
      "Standing water left behind after a storm",
    ],
    overview: [
      "Effective water damage restoration starts with removing standing water, then measuring moisture in floors, walls, subfloors, and insulation. Materials that stay wet can swell, warp, or grow mold, so the goal is to dry the structure as well as the visible surfaces.",
      "We use moisture detection to find where water has traveled, then set drying equipment and check readings over time until materials reach dry standards. We'll explain what can be dried, what must be removed, and what repairs come next.",
    ],
    process: [
      {
        title: "Call and describe the damage",
        body: "Tell us what happened, where the water came from, and whether water is still coming in. We can guide you on immediate steps by phone.",
      },
      {
        title: "Stop the source if it is safe",
        body: "If you can safely shut off the water supply, do so. Stay clear of standing water near outlets, panels, or appliances.",
      },
      {
        title: "Inspect and map moisture",
        body: "We assess affected areas and use moisture readings to find how far water has traveled, including behind walls and under flooring.",
      },
      {
        title: "Extract and dry",
        body: "We remove standing water, set drying equipment, and monitor the property until materials are dry.",
      },
      {
        title: "Review the recommended work",
        body: "We explain what can be saved, what needs removal, and which repairs we recommend, before you approve any further work.",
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
    h1: "Mold Remediation in Huntingdon, PA",
    eyebrow: "Mold Remediation",
    intro:
      "Mold grows where moisture lingers. IGK inspects the moisture source and the affected materials, then recommends a plan to remove mold carefully and address the conditions that let it return.",
    metaTitle: "Mold Remediation Huntingdon, PA | IGK Restoration",
    metaDescription:
      "Mold remediation in Huntingdon, PA: moisture assessment, containment, removal, and cleanup. Call (855) 770-6237 or request a free estimate today.",
    heroImage: `${MEDIA}69e6be4ecc4d90735e032b35.jpeg`,
    heroAlt: "Mold growth and damaged ceiling materials inside a property",
    emergency: false,
    situations: [
      "Visible growth on walls, ceilings, or around windows",
      "A musty smell that doesn't go away",
      "Mold after a water leak or flooding",
      "Condensation, humidity, or ventilation problems",
      "Growth in basements, crawlspaces, attics, or bathrooms",
      "Mold that returned after a previous cleanup",
    ],
    overview: [
      "Mold is a moisture problem first. Before removal, we look for the water or humidity source, because cleaning mold without fixing the cause usually leads to regrowth.",
      "Our approach focuses on containment to limit spread, careful removal of affected materials, cleaning of surfaces, and drying. We explain what we find and what we recommend in plain language. We can't promise mold will never return; controlling moisture is what helps keep it from coming back.",
    ],
    process: [
      {
        title: "Call and describe what you see or smell",
        body: "Tell us where you've noticed growth or odor, and whether there has been a leak or water event.",
      },
      {
        title: "Assess the moisture source",
        body: "We inspect the area and take moisture readings to find the water or humidity problem behind the growth.",
      },
      {
        title: "Contain the work area",
        body: "We limit the work area with containment measures so debris and spores don't travel into clean parts of the property.",
      },
      {
        title: "Remove, clean, and dry",
        body: "Affected materials are removed or cleaned based on what the inspection shows, and the area is dried before repairs.",
      },
      {
        title: "Review the recommended work",
        body: "We go over our findings, the work performed, and any moisture fixes or repairs we recommend for the long term.",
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
    h1: "Fire Damage Restoration in Huntingdon, PA",
    eyebrow: "Fire Damage Restoration",
    intro:
      "After a fire, the damage often reaches well beyond the burned room. IGK helps property owners clean, assess, and plan repairs, with clear explanations at every step.",
    metaTitle: "Fire Damage Restoration Huntingdon, PA | IGK",
    metaDescription:
      "Fire damage restoration in Huntingdon, PA: soot and residue cleanup, odor treatment, and repair planning. Call (855) 770-6237 or request a free estimate.",
    heroImage: `${MEDIA}69e6bebac56ad279084d0d0e.jpeg`,
    heroAlt: "Restoration crew cleaning a fire-affected area",
    emergency: true,
    situations: [
      "Kitchen and cooking fires",
      "Electrical fires in walls, attics, or panels",
      "Smoke and soot in rooms far from the fire",
      "Water damage from firefighting efforts",
      "Structural damage that needs assessment before rebuilding",
      "Belongings that need cleaning or disposal decisions",
    ],
    overview: [
      "Fire damage is more than the burned material. Soot, heat, and water used to put out the fire can damage surfaces, contaminate porous materials, and leave lingering odor. Cleaning has to match the material and the type of residue.",
      "We start with an assessment of what can be cleaned, what must be removed, and what requires repair. Then we explain the recommended restoration plan so you know what to expect before work begins.",
    ],
    process: [
      {
        title: "Call once it's safe to be involved",
        body: "Please wait until fire officials have cleared the building before we enter. Call us to talk through next steps, even if you're still sorting things out.",
      },
      {
        title: "Assess the damage",
        body: "We inspect fire, smoke, and water damage and document conditions to inform the plan.",
      },
      {
        title: "Remove damaged materials",
        body: "We remove materials that cannot be saved and protect areas that can be cleaned.",
      },
      {
        title: "Clean soot and residue",
        body: "We clean surfaces using methods chosen for each material, including walls, hard surfaces, and contents.",
      },
      {
        title: "Treat odor and review repairs",
        body: "We address lingering smoke odor and walk you through the recommended repairs and next steps.",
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
    h1: "Smoke Restoration in Huntingdon, PA",
    eyebrow: "Smoke Restoration",
    intro:
      "Smoke can travel through a home or business and leave residue on surfaces you can't easily see. IGK cleans soot, treats smoke odor, and explains which materials can be restored.",
    metaTitle: "Smoke Restoration Huntingdon, PA | IGK Restoration",
    metaDescription:
      "Smoke restoration in Huntingdon, PA: soot removal, smoke odor treatment, and surface cleaning after fire or smoke exposure. Request a free estimate.",
    heroImage: `${MEDIA}69e6beba38381eafa8fa94d0.jpeg`,
    heroAlt: "Interior surfaces being assessed after smoke exposure",
    emergency: false,
    situations: [
      "Soot on walls, ceilings, and trim",
      "Yellowing or film on painted surfaces",
      "Lingering smoke smell in carpet, drapes, or upholstery",
      "Smoke exposure from a nearby fire or wildfire",
      "Smoke carried through the HVAC system",
      "Smoke odor after a fire elsewhere in a multi-unit building",
    ],
    overview: [
      "Smoke residue can be oily and acidic, and it bonds to porous materials like drywall, insulation, and fabric. Left in place, it can keep odors active and stain surfaces. The right cleaning method depends on the residue and the surface.",
      "Our team assesses each area, cleans or removes affected materials, and recommends whether ventilation or HVAC cleaning should be part of the plan. We'll tell you which items can be restored and which may need replacement.",
    ],
    process: [
      {
        title: "Call and describe the smoke exposure",
        body: "Tell us what caused the smoke, how long the property was exposed, and which rooms are affected.",
      },
      {
        title: "Assess surfaces and residue",
        body: "We check walls, ceilings, contents, and HVAC areas to identify the residue type and the best cleaning approach.",
      },
      {
        title: "Clean soot from surfaces",
        body: "We clean with methods selected for each material to limit staining and further damage.",
      },
      {
        title: "Treat smoke odor at the source",
        body: "We address odor where it is held in materials, rather than covering it with fragrance.",
      },
      {
        title: "Review results and next steps",
        body: "We explain what was cleaned, what was removed, and what repairs or follow-up work we recommend.",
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
    h1: "Odor Control in Huntingdon, PA",
    eyebrow: "Odor Control",
    intro:
      "Persistent odors usually mean something behind the surface needs attention. IGK finds the source, removes what is holding the odor, and treats the area so the air stays clean.",
    metaTitle: "Odor Control Huntingdon, PA | IGK Restoration",
    metaDescription:
      "Odor control in Huntingdon, PA: finding and treating the source of musty, smoke, water, and pet odors. Call (855) 770-6237 or request a free estimate.",
    heroImage: `${MEDIA}69d2dfee84c045c2747453ff.jpg`,
    heroAlt: "Interior room inspected for the source of a persistent odor",
    emergency: false,
    situations: [
      "Musty smell in a basement, crawlspace, or closet",
      "Odor after water damage or flooding",
      "Smoke odor that remains after cleaning",
      "Pet odors in carpet, subfloor, or walls",
      "Stale odor in a vacant or closed-up property",
      "Odor from a sewage backup or drain problem",
    ],
    overview: [
      "Odor control starts with finding the source. Odors often come from materials that absorbed moisture, smoke, or biological matter. Covering the smell with fragrance alone doesn't remove what caused it.",
      "Our approach is inspection first, then removal of contaminated materials where needed, cleaning, and deodorizing treatment matched to the source. We explain what we find and whether a moisture problem could bring the odor back.",
    ],
    process: [
      {
        title: "Call and describe the smell",
        body: "Tell us where the odor is strongest, when it started, and whether there has been water, smoke, or sewage in the property.",
      },
      {
        title: "Inspect to locate the source",
        body: "We check areas where odor is held, such as subfloors, under cabinets, HVAC components, and wall cavities.",
      },
      {
        title: "Remove contaminated materials",
        body: "Materials that hold odor and cannot be cleaned are removed, and we discuss that step with you before continuing.",
      },
      {
        title: "Clean and treat the area",
        body: "We clean affected surfaces and apply deodorizing treatment matched to the odor source.",
      },
      {
        title: "Verify and recommend follow-up",
        body: "We review the results with you and recommend any moisture or ventilation fixes that would help keep the odor from returning.",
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
    h1: "Crime Scene Restoration in Huntingdon, PA",
    eyebrow: "Crime Scene & Trauma Restoration",
    intro:
      "A traumatic event can deeply affect a property and the people in it. IGK provides discreet, respectful cleanup and restoration once the scene has been released, and we take the time to explain each step.",
    metaTitle: "Crime Scene Restoration Huntingdon, PA | IGK",
    metaDescription:
      "Discreet crime scene and trauma restoration in Huntingdon, PA. Respectful cleanup, disinfection, and restoration. Call (855) 770-6237 to talk privately.",
    heroImage: `${MEDIA}69e6bfadcc4d90735e037573.jpeg`,
    heroAlt: "Restoration technician in protective equipment preparing a room for cleaning",
    emergency: false,
    situations: [
      "A death or injury at a home or business",
      "Biohazard cleanup after an incident",
      "Bodily fluids and materials that need safe removal",
      "Cleanup after the scene has been released by authorities",
      "Properties that need restoration before they can be used again",
    ],
    overview: [
      "We clean, disinfect, and restore affected areas after the scene has been released by law enforcement or other authorities. Work follows established safety protocols for biohazard materials, with care for the people who will use the space afterward.",
      "Communication is private and respectful. We explain what we will remove, clean, and restore, and we answer your questions at a pace that works for you.",
    ],
    process: [
      {
        title: "Call when you're ready",
        body: "You don't need every answer. Tell us what you can, and we'll explain what happens next, plainly and respectfully.",
      },
      {
        title: "Confirm the scene is released",
        body: "We need confirmation that the scene has been released before work begins.",
      },
      {
        title: "Assess the area",
        body: "We identify which materials are affected and what must be removed for a safe cleanup.",
      },
      {
        title: "Clean, disinfect, and remove",
        body: "We remove affected materials and clean and disinfect surfaces following biohazard safety protocols.",
      },
      {
        title: "Review restoration steps",
        body: "We review what was done and what restoration work remains, so you know what to expect.",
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
