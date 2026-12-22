import { Moon, Sun } from "lucide-react";
import { DATA } from "@/data/resume";

const sections = [
  ["work", "Experience"],
  ["publications", "Publications"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
] as const;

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
          {sections.map(
            ([key, label]) =>
              DATA.sections[key].enabled && (
                <a key={key} href={key === "contact" ? "#contact" : "/#" + key}>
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
