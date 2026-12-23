import BlurFade from "@/components/magicui/blur-fade";
import SectionBadge from "@/components/SectionBadge";

export default function References({
  people,
}: {
  people: readonly { name: string; role: string; photo: string; email: string }[];
}) {
  return (
    <section id="reference">
      <SectionBadge label={people.length === 1 ? "Reference" : "References"} />
      <div className="grid gap-6 md:grid-cols-2">
        {people.map(({ name, role, photo, email }) => (
          <BlurFade key={email}>
            <div className="flex items-start md:items-center gap-4 w-full text-left">
              <img
                src={photo}
                alt=""
                className="size-16 md:size-20 rounded-xl object-cover flex-none"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">{name}</div>
                <div className="font-sans text-sm font-medium text-foreground">{role}</div>
                <a
                  href={"mailto:" + email}
                  className="font-sans text-sm text-primary underline underline-offset-4 mt-1 max-w-full w-fit"
                >
                  {email}
                </a>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
