import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import PortfolioEntry from "./PortfolioEntry";

export default function LeadershipSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {DATA.leadership.map((item) => (
        <PortfolioEntry
          key={item.title}
          logo={item.logoUrl}
          title={item.title}
          context={item.location}
          date={item.date}
        >
          <p className="mt-1 text-sm font-medium">{item.role}</p>
          <p className="entry-description mt-2">{item.description}</p>
          <div className="mt-1 flex flex-wrap gap-x-5">
            {item.links.map(({ label, href }) => {
              const external = href.startsWith("https://");
              const Arrow = external ? ArrowUpRight : ArrowRight;
              return (
                <a
                  key={href}
                  href={href}
                  className="research-link"
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {label} <Arrow className="size-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </PortfolioEntry>
      ))}
    </ul>
  );
}
