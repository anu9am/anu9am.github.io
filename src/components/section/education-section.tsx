import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

export default function EducationSection() {
  return (
    <section id="education">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade>
          <h2 className="text-xl font-bold">{DATA.sections.education.heading}</h2>
        </BlurFade>
        <div className="flex flex-col gap-8">
          {DATA.education.map((education) => (
            <BlurFade key={education.school}>
              <div className="flex items-start gap-x-3 w-full">
                {education.logoUrl ? (
                  <img src={education.logoUrl} alt="" className="homepage-logo" />
                ) : (
                  <div className="homepage-logo" />
                )}

                <div className="w-full flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4 min-w-0">
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg leading-none">
                      {education.school}
                    </h3>
                    <p className="text-sm text-muted-foreground">{education.college}</p>
                    <div className="font-medium text-sm text-foreground">{education.degree}</div>
                    {education.department && (
                      <div className="text-sm text-muted-foreground">{education.department}</div>
                    )}
                  </div>

                  <div className="text-sm text-muted-foreground sm:text-right shrink-0 mt-1 sm:mt-0">
                    {education.start} - {education.end}
                  </div>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
