import { DATA } from "@/data/resume";
import PortfolioEntry from "./PortfolioEntry";

export default function EducationSection() {
  return (
    <ul className="mt-5 divide-y border-t">
      {DATA.education.map((item) => (
        <PortfolioEntry
          key={item.school}
          href={item.href}
          logo={item.logoUrl}
          title={item.college}
          context={"Affiliated with " + item.school}
          date={item.start + " – " + item.end + " (expected)"}
        >
          <p className="entry-description mt-2">
            <span className="font-medium text-foreground">{item.degree}</span> in {item.department}
          </p>
        </PortfolioEntry>
      ))}
    </ul>
  );
}
