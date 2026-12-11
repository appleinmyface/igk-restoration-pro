const reviews = {
  basement: {
    name: "Sharon Benson",
    job: "Basement cleanup",
    quote: "He showed up when he said he would, explained everything that needed to be done",
  },
  water: {
    name: "Kathryn Blake",
    job: "Water cleanup",
    quote: "They were very professional, communicating promptly",
  },
  mold: {
    name: "Sandy Newfield",
    job: "Mold remediation",
    quote: "explained the entire mold remediation process to me.",
  },
};
export function Review({ type }: { type: keyof typeof reviews }) {
  const { name, job, quote } = reviews[type];
  return (
    <figure className="border-l-4 border-[#46afd4] pl-5 sm:pl-8">
      <blockquote className="text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 text-base">
        <strong>{name}</strong> · {job}
        <a
          href="https://backend.leadconnectorhq.com/appengine/reviews/get_widget/BMHjQ7CGtQe3MT4DLHuT"
          className="mt-2 block w-fit text-sm underline underline-offset-4 hover:no-underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read customer reviews
        </a>
      </figcaption>
    </figure>
  );
}
