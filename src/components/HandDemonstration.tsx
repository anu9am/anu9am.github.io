import { ArrowUpRight, Play, Square } from "lucide-react";
import { projects } from "@/data/projects";

const hand = projects.OpenParametricHand;
const feature =
  "https://sites.google.com/view/open-parametric-hand/projects/voice-and-gesture-control";

export default function HandDemonstration({ home = false }: { home?: boolean }) {
  return (
    <figure className={home ? "mx-auto w-full max-w-[703px]" : "w-full"} data-hand-demo="">
      <div className="relative overflow-hidden rounded-xl border bg-muted">
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet={hand.image} />
          <img
            src="/Photos/CREATE_Lab/Demonstration.gif"
            width="703"
            height="450"
            loading="lazy"
            decoding="async"
            alt="The Open Parametric Hand demonstrating motor-driven finger movement"
            className="aspect-[703/450] w-full object-contain"
          />
        </picture>
        <button
          type="button"
          hidden
          className="group absolute bottom-3 left-3 size-10 cursor-pointer rounded-full border border-white/40 bg-black/75 text-white hover:bg-black focus-visible:outline-white"
        >
          <Square
            aria-hidden="true"
            className="mx-auto size-3.5 fill-current group-data-[still]:hidden"
          />
          <Play
            aria-hidden="true"
            className="mx-auto hidden size-4 fill-current group-data-[still]:block"
          />
        </button>
      </div>
      {home ? (
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-2">
          <a className="research-link" href={hand.href}>
            {hand.title} <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground">
            CREATE Lab, <img src="/Logos/EPFL-wordmark.svg" alt="EPFL" width="47" height="14" />
          </span>
        </figcaption>
      ) : (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Dr. Kieran Gilday features our work on the Open Parametric Hand website in{" "}
          <a
            className="font-medium text-foreground underline underline-offset-4"
            href={feature}
            target="_blank"
            rel="noopener noreferrer"
          >
            Voice and Gesture Control{" "}
            <ArrowUpRight className="inline size-3.5" aria-hidden="true" />
          </a>
          .
        </figcaption>
      )}
    </figure>
  );
}
