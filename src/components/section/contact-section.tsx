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

        {/* Responsive Contact Links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-5 w-full mt-2">
          {/* Email Link */}
          <a
            href={DATA.contact.social.email.url}
            className="max-w-full flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            {/* Mail Icon */}
            <svg
              aria-hidden="true"
              className="shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            <span className="text-sm sm:text-base font-medium">{DATA.contact.email}</span>
          </a>

          {/* WhatsApp Link */}
          <a
            href={`https://wa.me/${DATA.contact.tel.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="max-w-full flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            {/* Phone/WhatsApp Icon */}
            <svg
              aria-hidden="true"
              className="shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span className="text-sm sm:text-base font-medium">{DATA.contact.tel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
