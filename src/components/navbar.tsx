import { ArrowUpRight, ChevronDown, Moon, Sun } from "lucide-react";
import { achievements, achievementHref } from "@/data/achievements";
import { internships } from "@/data/internships";
import { projects } from "@/data/projects";
import { publicationGroups } from "@/data/publications";
import { DATA } from "@/data/resume";

type Section = keyof typeof DATA.sections;
type Link = { label: string; href: string };
interface Branch {
  key: Section;
  label: string;
  compact?: string;
  links: Link[];
}

function sectionLinks(...keys: Section[]): Link[] {
  return keys
    .filter((key) => DATA.sections[key].enabled)
    .map((key) => ({
      label: DATA.sections[key].heading,
      href: key === "contact" ? "#contact" : "/#" + key,
    }));
}

const branches: Branch[] = [
  {
    key: "work",
    label: "Experience",
    compact: "Work",
    links: [
      ...sectionLinks("work"),
      ...Object.values(internships).map((work) => ({
        label: work.company + " · " + work.location.split(",")[0],
        href: work.href,
      })),
      ...sectionLinks("leadership"),
    ],
  },
  {
    key: "publications",
    label: "Publications",
    compact: "Papers",
    links: [
      ...sectionLinks("publications"),
      ...publicationGroups.flatMap((group) =>
        group.items.map((paper) => ({
          label: paper.title.split(":")[0],
          href: "/#" + paper.id,
        })),
      ),
      ...sectionLinks("patent"),
    ],
  },
  {
    key: "projects",
    label: "Projects",
    links: [
      { label: "All projects", href: "/#projects" },
      ...Object.values(projects).map((project) => ({ label: project.title, href: project.href })),
    ],
  },
  {
    key: "hackathons",
    label: DATA.sections.hackathons.heading,
    compact: "Awards",
    links: [
      ...sectionLinks("hackathons"),
      ...Object.entries(achievements).map(([slug, event]) => ({
        label: event.menuTitle,
        href: achievementHref(slug),
      })),
    ],
  },
  {
    key: "education",
    label: "Education",
    compact: "Study",
    links: [
      ...sectionLinks("education"),
      { label: "B.Tech. at AKTU", href: DATA.education[0].href },
      ...sectionLinks("skills"),
    ],
  },
  {
    key: "contact",
    label: "Contact",
    links: [
      ...sectionLinks("contact"),
      ...Object.values(DATA.contact.social).map(({ name, url }) => ({ label: name, href: url })),
      ...DATA.academicProfiles.map(({ name, url }) => ({ label: name, href: url })),
    ],
  },
];

export default function Navbar() {
  const social = Object.values(DATA.contact.social)
    .filter((item) => item.navbar)
    .map(({ name, url, icon }) => ({ label: name, href: url, icon }));

  const controls = (
    <>
      {social.map(({ href, icon: Icon, label }) => {
        const external = href.startsWith("https://");
        return (
          <a
            key={href}
            href={href}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
          >
            <Icon aria-hidden="true" className="size-5" />
          </a>
        );
      })}
      <button
        type="button"
        data-theme-toggle=""
        hidden
        aria-label="Dark mode"
        title="Toggle dark mode"
      >
        <Moon aria-hidden="true" className="size-5 dark:hidden" />
        <Sun aria-hidden="true" className="hidden size-5 dark:block" />
      </button>
    </>
  );

  return (
    <header className="profile-header">
      <nav aria-label="Main">
        <a href="/" className="profile-brand">
          {DATA.name}
        </a>
        <div className="profile-sections">
          {branches
            .filter(({ key }) => DATA.sections[key].enabled)
            .map(({ key, label, compact, links }) => (
              <details key={key} name="navigation" className="nav-branch">
                <summary>
                  {compact ? (
                    <>
                      <span className="nav-label">{label}</span>
                      <span className="nav-compact">{compact}</span>
                    </>
                  ) : (
                    label
                  )}
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                </summary>
                <ul className="nav-links">
                  {links.map(({ label, href }) => {
                    const external = href.startsWith("https://");
                    return (
                      <li key={href}>
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                        >
                          {label}
                          {external && (
                            <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ))}
        </div>
        <div className="profile-tools">{controls}</div>
      </nav>
    </header>
  );
}
