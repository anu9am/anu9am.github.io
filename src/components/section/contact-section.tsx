import { Check, Copy, Mail } from "lucide-react";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl px-3 py-10 sm:px-6 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">{DATA.sections.contact.label}</span>
      </div>
      <div
        aria-hidden="true"
        className="flickering-grid absolute inset-x-0 top-0 h-1/2 rounded-xl"
      />
      <div className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          {DATA.sections.contact.heading}
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={DATA.contact.social.email.url}
            className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail aria-hidden="true" className="size-5 shrink-0 max-sm:hidden" />
            <span className="select-all">{DATA.contact.email}</span>
          </a>
          <button
            type="button"
            data-copy-email={DATA.contact.email}
            hidden
            aria-label="Copy email address"
            title="Copy email address"
            className="group size-10 rounded-full border bg-background cursor-pointer hover:bg-muted"
          >
            <Copy aria-hidden="true" className="size-4 mx-auto group-data-[copied]:hidden" />
            <Check
              aria-hidden="true"
              className="size-5 mx-auto hidden group-data-[copied]:block text-emerald-700 dark:text-emerald-400"
            />
          </button>
        </div>
        <p role="status" className="sr-only" data-copy-status="" />
      </div>
    </div>
  );
}
