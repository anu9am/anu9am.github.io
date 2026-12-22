import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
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
    <section id="hero" className="mt-8 md:mt-10">
      <div className="mx-auto w-full space-y-8">
        <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
          <div className="gap-2 flex flex-col order-2 md:order-1">
            <BlurFadeText
              className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
              text={title}
            />
            <BlurFade>
              <p className="text-xl font-bold mt-2 flex items-center gap-2">
                {work.location}
                <CountryFlag country={work.country} />
              </p>

              <p className="text-lg font-medium text-muted-foreground italic mt-1">
                {internshipDates(work)}
              </p>
            </BlurFade>
          </div>
          <BlurFade className="order-1 md:order-2 shrink-0">
            <div className="size-24 max-sm:size-28 md:size-32 border rounded-full shadow-lg ring-4 ring-muted flex items-center justify-center overflow-hidden">
              <img alt="" src={work.logoUrl} className="w-full h-full object-cover" />
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
