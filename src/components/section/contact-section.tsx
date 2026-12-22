import CopyButton from "@/components/CopyButton";
import CountryFlag from "@/components/CountryFlag";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { DATA } from "@/data/resume";

const { social, email } = DATA.contact;
const profileGroups = [
  { heading: "Research", links: DATA.academicProfiles },
  { heading: "Connect", links: [social.LinkedIn, social.GitHub] },
];

export default function ContactSection() {
  return (
    <footer id="contact" className="relative border-t bg-muted/30">
      <div aria-hidden="true" className="flickering-grid absolute inset-x-0 top-0 h-24" />
      <div className="site-width relative">
        <div className="grid grid-cols-[1.3fr_1fr] sm:grid-cols-2 gap-x-3 gap-y-8 pt-16 pb-10 lg:grid-cols-[2fr_1fr_1fr] lg:gap-x-12">
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {DATA.sections.contact.heading}
              <span aria-hidden="true" className="text-blue-600 dark:text-blue-400">
                .
              </span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Interested in robotics, control systems or a research collaboration? Send me an email.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={social.email.url}
                className="inline-flex items-center gap-2 text-sm sm:text-base font-medium hover:underline underline-offset-4 min-h-11"
              >
                <Mail aria-hidden="true" className="size-5 shrink-0 max-sm:hidden" />
                <span className="select-all wrap-anywhere">{email}</span>
              </a>
              <CopyButton text={email} kind="Email" label="Copy email address" />
            </div>
          </div>
          {profileGroups.map(({ heading, links }) => (
            <div key={heading} className="lg:pt-3">
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {heading}
              </h3>
              {links.map(({ name, url, icon: Icon }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex min-h-11 w-fit items-center gap-1 text-sm sm:gap-2 sm:text-base font-medium hover:underline underline-offset-4"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 sm:size-5" />
                  {name}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground"
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t py-6 pr-14 text-sm text-muted-foreground xl:pr-0">
          <p>
            &copy; {new Date().getFullYear()} {DATA.name}
          </p>
          <p className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-4" />
            {DATA.location}
            <CountryFlag country="IN" compact />
          </p>
        </div>
      </div>
    </footer>
  );
}
