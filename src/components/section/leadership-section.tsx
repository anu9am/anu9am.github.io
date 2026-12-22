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
        </PortfolioEntry>
      ))}
    </ul>
  );
}
