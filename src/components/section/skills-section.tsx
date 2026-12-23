import { DATA } from "@/data/resume";

export default function SkillsSection() {
  return (
    <div className="mt-5 divide-y border-y">
      {DATA.skills.map(({ category, items }) => (
        <div key={category} className="grid gap-3 py-5 lg:grid-cols-[15rem_1fr] lg:items-baseline">
          <h3 className="text-base font-semibold">{category}</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {items.map(({ name, icon: Icon }) => (
              <li key={name} className="flex items-center gap-2">
                {typeof Icon === "string" ? (
                  <img
                    data-tech-icon=""
                    src={Icon}
                    alt=""
                    width={24}
                    height={24}
                    className="size-6 shrink-0 object-contain"
                  />
                ) : (
                  <Icon aria-hidden="true" className="size-6 shrink-0 text-foreground" />
                )}
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
