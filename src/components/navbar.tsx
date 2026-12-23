import { ArrowUpRight, ChevronDown, Menu, X, Moon, Sun } from "lucide-react";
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
  intro: string;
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
    intro: "Research labs and leadership roles",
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
    intro: "Papers, preprints and patents",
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
    intro: "Robotics and medical devices",
    label: "Projects",
    links: [
      { label: "All projects", href: "/#projects" },
      ...Object.values(projects).map((project) => ({ label: project.title, href: project.href })),
    ],
  },
  {
    key: "hackathons",
    intro: "Competitions and achievements",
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
    intro: "Academic background and skills",
    label: "Education",
    compact: "Study",
    links: [
      ...sectionLinks("education"),
      { label: "B.Tech. at AKTU", href: DATA.education[0].href },
      ...sectionLinks("skills", "languages"),
    ],
  },
  {
    key: "contact",
    intro: "Contact and academic profiles",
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
        <button
          type="button"
          className="menu-toggle"
          hidden
          aria-expanded="false"
          aria-controls="main-sections"
          aria-label="Main menu"
        >
          <Menu aria-hidden="true" />
          <X aria-hidden="true" />
        </button>
        <div className="profile-sections" id="main-sections">
          {branches
            .filter(({ key }) => DATA.sections[key].enabled)
            .map(({ key, label, compact, links, intro }) => (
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
                <div className="nav-panel">
                  <p className="nav-intro">{intro}</p>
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
                </div>
              </details>
            ))}
        </div>
        <div className="profile-tools">{controls}</div>
      </nav>
    </header>
  );
}
