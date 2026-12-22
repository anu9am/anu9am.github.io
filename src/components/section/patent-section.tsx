import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import PortfolioEntry from "./PortfolioEntry";

export default function PatentSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {DATA.patent.map((item) => (
        <PortfolioEntry
          key={item.applicationNumber}
          logo={item.logoUrl}
          title={item.title}
          context={
            <>
              {item.status} <span className="block sm:inline">No. {item.applicationNumber}</span>
            </>
          }
          date={item.date}
        >
          <a
            href={item.searchUrl}
            className="research-link mt-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            Search the Indian Patent Office
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </PortfolioEntry>
      ))}
    </ul>
  );
}
