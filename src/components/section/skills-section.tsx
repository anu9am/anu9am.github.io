import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

export default function SkillsSection() {
  return (
    <section id="skills">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.skills.heading}</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-2">
          {DATA.skills.map((skill) => (
            <BlurFade key={skill.name}>
              <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                {skill.icon &&
                  (typeof skill.icon === "string" ? (
                    <img
                      src={skill.icon}
                      alt=""
                      className="size-4 rounded overflow-hidden object-contain"
                    />
                  ) : (
                    <skill.icon
                      aria-hidden="true"
                      className="size-4 rounded overflow-hidden object-contain"
                    />
                  ))}
                <span className="text-foreground text-sm font-medium">{skill.name}</span>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
