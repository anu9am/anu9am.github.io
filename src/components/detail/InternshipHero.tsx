import SignalHero from "@/components/SignalHero";
import CountryFlag from "@/components/CountryFlag";
import { internshipDates, type Internship } from "@/data/internships";

export default function InternshipHero({
  work,
  title = work.company,
}: {
  work: Internship;
  title?: string;
}) {
  return (
    <SignalHero label="Internship" title={title} image={work.logoUrl} institution>
      <p className="text-xl font-bold flex items-center gap-2">
        {work.location}
        <CountryFlag country={work.country} />
      </p>
      <p className="portfolio-date mt-2">{internshipDates(work)}</p>
    </SignalHero>
  );
}
