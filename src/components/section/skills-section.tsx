import { DATA } from "@/data/resume";

export default function SkillsSection() {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 border-t pt-7 text-sm font-medium sm:grid-cols-3 xl:grid-cols-5">
      {DATA.skills.map(({ name, icon: Icon }) => (
        <li key={name} className="flex items-center gap-2.5">
          {typeof Icon === "string" ? (
            <img data-tech-icon="" src={Icon} alt="" className="size-6 shrink-0 object-contain" />
          ) : (
            <Icon aria-hidden="true" className="size-6 shrink-0" />
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}
