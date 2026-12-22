import { Moon, Sun } from "lucide-react";
import { DATA } from "@/data/resume";

const sections = [
  ["work", "Experience"],
  ["publications", "Publications"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

export default function Navbar({ home = false }: { home?: boolean }) {
  const social = Object.values(DATA.contact.social)
    .filter((item) => item.navbar)
    .map(({ name, url, icon }) => ({ label: name, href: url, icon }));

  const controls = (
    <>
      {(home ? social : [...DATA.navbar, ...social]).map(({ href, icon: Icon, label }) => {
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

  if (!home) {
    return (
      <nav
        aria-label="Main"
        className="portfolio-dock fixed z-30 rounded-full border bg-card/95 shadow-lg backdrop-blur-lg"
      >
        {controls}
      </nav>
    );
  }

  return (
    <header className="profile-header">
      <nav aria-label="Main">
        <a href="/" className="profile-brand">
          <img src={DATA.avatarUrl} width="42" height="42" alt="" />
          {DATA.name}
        </a>
        <div className="profile-sections">
          {sections.map(
            ([key, label]) =>
              DATA.sections[key].enabled && (
                <a key={key} href={"#" + key}>
                  {label}
                </a>
              ),
          )}
        </div>
        <div className="profile-tools">{controls}</div>
      </nav>
    </header>
  );
}
