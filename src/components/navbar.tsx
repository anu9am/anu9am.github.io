import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import {
  achievements,
  achievementHref,
  seasons,
  seasonHref,
  type SeasonId,
} from "@/data/achievements";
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
      label: key === "education" ? "Education overview" : DATA.sections[key].heading,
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
      { label: "Projects overview", href: "/#projects" },
      ...Object.values(projects).map((project) => ({ label: project.title, href: project.href })),
    ],
  },
  {
    key: "hackathons",
    intro: "Robotics competitions and innovation challenges",
    label: "Achievements",
    compact: "Awards",
    links: [
      ...sectionLinks("hackathons"),
      ...Object.entries(achievements).flatMap(([slug, event]) => {
        const overview = { label: event.menuTitle, href: achievementHref(slug) };
        if (slug !== "e-yantra") return [overview];
        return [
          overview,
          ...(Object.keys(seasons) as SeasonId[]).map((year) => ({
            label: seasons[year].menuTitle + " · " + seasons[year].title,
            href: seasonHref(year),
          })),
        ];
      }),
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

type PageProps = { pathname: string };

export function Breadcrumbs({ pathname }: PageProps) {
  const branch = branches.find(({ links }) => links.some(({ href }) => href === pathname));
  if (!branch) return null;
  const current = branch.links.find(({ href }) => href === pathname)!;
  const parents = [
    { label: "Home", href: "/" },
    { label: branch.label, href: branch.links[0].href },
    ...branch.links
      .filter(({ href }) => href !== pathname && pathname.startsWith(href))
      .map(({ label, href }) => ({
        href,
        label: href === achievementHref("e-yantra") ? "e-Yantra" : label,
      })),
  ];
  return (
    <nav className="breadcrumbs site-width" aria-label="Breadcrumb">
      <ol>
        {parents.map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{label}</a>
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page">{current.label}</li>
      </ol>
    </nav>
  );
}

export default function Navbar({ pathname }: PageProps) {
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
        disabled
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
        <a href="/" className="profile-brand" aria-current={pathname === "/" ? "page" : undefined}>
          {DATA.name}
        </a>
        <details className="mobile-menu">
          <summary className="menu-toggle" aria-controls="main-sections" aria-label="Main menu">
            <Menu aria-hidden="true" />
            <X aria-hidden="true" />
          </summary>
        </details>
        <div className="profile-sections" id="main-sections">
          {branches
            .filter(({ key }) => DATA.sections[key].enabled)
            .map(({ key, label, compact, links, intro }) => (
              <details key={key} name="navigation" className="nav-branch" data-branch={key}>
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
                      const jump =
                        href.startsWith("#") || (pathname === "/" && href.startsWith("/#"));
                      const Arrow = external ? ArrowUpRight : jump ? ArrowDown : ArrowRight;
                      return (
                        <li key={href}>
                          <a
                            href={href}
                            aria-current={pathname === href ? "page" : undefined}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                          >
                            {label}
                            {!href.startsWith("mailto:") && (
                              <Arrow aria-hidden="true" className="size-3.5 shrink-0" />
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
