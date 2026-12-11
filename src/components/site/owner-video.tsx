import { useRef, useState } from "react";
import { Play } from "lucide-react";

const movie = "/media/isaac-introduction.mp4";
const poster = "/media/isaac-poster.webp";

export function OwnerVideo({ priority = false }: { priority?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  function start() {
    const player = video.current;
    if (!player) return;
    setStarted(true);
    player.hidden = false;
    player.src = movie;
    player.focus();
    void player.play().catch(() => {
      if (player.error) setFailed(true);
    });
  }
  return (
    <figure className="mx-auto w-full max-w-xl">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-950">
        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label="Play: Why Isaac started IGK Restoration, 2 minutes 35 seconds"
            className="group absolute inset-0 h-full w-full cursor-pointer text-left focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={poster}
              width={800}
              height={600}
              alt=""
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/90 to-transparent px-5 pb-4 pt-12 text-white">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-slate-900">
                <Play size={20} fill="currentColor" aria-hidden="true" />
              </span>
              <span className="font-bold group-hover:underline">Watch Isaac’s story</span>
              <span className="ml-auto text-sm font-semibold tabular-nums">2:35</span>
            </span>
          </button>
        )}
        <video
          ref={video}
          hidden={!started}
          controls
          playsInline
          preload="none"
          tabIndex={0}
          aria-label="Why Isaac started IGK Restoration"
          onError={() => setFailed(true)}
          className="h-full w-full"
        >
          <track kind="captions" src="/media/isaac-en.vtt" srcLang="en" label="English" />
        </video>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed">
        Isaac Khallouf on why he started IGK, the work he does, and why helping people matters to
        him.
      </figcaption>
      {failed && (
        <p role="status" className="mt-2 text-sm">
          Trouble playing the video?{" "}
          <a className="underline" href={movie}>
            Open the video directly
          </a>
          .
        </p>
      )}
    </figure>
  );
}
