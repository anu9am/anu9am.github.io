import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import CopyButton from "@/components/CopyButton";
import PortfolioEntry from "./PortfolioEntry";

export default function PatentSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {DATA.patent.map((item) => (
        <PortfolioEntry
          key={item.applicationNumber}
          logo={item.logoUrl}
          title={item.title}
          context={item.status + " · India"}
          date={"Published " + item.published}
        >
          <p className="entry-description mt-2">
            The application describes two ways to analyse skin images. A handheld device runs a
            model offline, while a smartphone app can use cloud processing.
          </p>
          <p className="mt-2 text-sm">
            Co-inventor · Filed {item.filed} by {item.applicant}
          </p>
          <div className="paper-actions mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="font-mono text-sm select-all">No. {item.applicationNumber}</span>
            <CopyButton
              text={item.applicationNumber}
              label="Copy number for this patent application"
              kind="Application number"
            />
            <a
              href={item.journalUrl}
              className="research-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Patent Office Journal · PDF <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href={item.searchUrl}
              className="research-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Search the Indian Patent Office
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            Use the application number to check the current status in the Indian Patent Office
            register.
          </p>
        </PortfolioEntry>
      ))}
    </ul>
  );
}
