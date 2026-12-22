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
      <div className="flex flex-col gap-2">
        {people.map(({ name, role, photo, email }) => (
          <BlurFade key={email}>
            <div className="flex items-start md:items-center gap-4 w-full text-left py-4">
              <img
                src={photo}
                alt=""
                className="size-16 md:size-20 p-1 border rounded-xl shadow ring-4 ring-border overflow-hidden object-contain flex-none bg-muted"
              />
              <div className="flex-1 min-w-0 gap-1 flex flex-col">
                <div className="font-semibold text-lg leading-none">{name}</div>
                <div className="font-sans text-sm font-medium text-foreground">{role}</div>
                <a
                  href={"mailto:" + email}
                  className="font-sans text-sm italic text-primary hover:underline mt-1 break-all w-fit"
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
