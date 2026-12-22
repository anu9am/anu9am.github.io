import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";

const team = [
  {
    name: DATA.name,
    photo: "/Photos/Team_Members/Anupam.png",
    linkedin: "https://www.linkedin.com/in/anu9am/",
  },
  {
    name: "Arpita Kumari",
    photo: "/Photos/Team_Members/Arpita.jpg",
    linkedin: "https://www.linkedin.com/in/OkayArpita/",
  },
];

export default function EYantraTeam() {
  return (
    <section id="team">
      <SectionBadge label="Team" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 sm:gap-y-6 w-full max-w-xl mx-auto mt-6">
        {team.map((member) => (
          <BlurFade key={member.name}>
            <div className="flex items-center gap-4 w-full text-left py-2">
              <img
                src={member.photo}
                alt=""
                className="size-16 md:size-20 border rounded-full shadow-lg ring-4 ring-muted overflow-hidden object-cover flex-none"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">{member.name}</div>
                <a
                  href={member.linkedin}
                  aria-label={member.name + " on LinkedIn"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-medium text-primary hover:underline flex items-center gap-1.5 mt-1.5 w-fit"
                >
                  <Icons.linkedin aria-hidden="true" className="size-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
