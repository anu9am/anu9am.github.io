import type { ReactNode } from "react";
import { ArrowUpRight, Users } from "lucide-react";

interface Props {
  logo: string;
  href?: string;
  context: ReactNode;
  date: string;
  title: string;
  children: ReactNode;
}

export default function PortfolioEntry({ logo, href, context, date, title, children }: Props) {
  return (
    <li className="portfolio-entry relative group">
      {logo ? (
        <img src={logo} alt="" className="homepage-logo" />
      ) : (
        <div
          className="homepage-logo grid place-items-center text-muted-foreground"
          aria-hidden="true"
        >
          <Users className="size-9 md:size-11" strokeWidth={1.5} />
        </div>
      )}
      <div className="flex flex-col-reverse gap-1 md:flex-row md:items-baseline md:justify-between md:gap-5">
        <p className="text-sm font-medium text-muted-foreground">{context}</p>
        <p className="portfolio-date md:shrink-0">{date}</p>
      </div>
      <div className="entry-body">
        <h3 className="entry-title">
          {href ? (
            <a
              className="project-link flex items-center gap-1 group-hover:underline underline-offset-4"
              href={href}
            >
              {title}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground"
              />
            </a>
          ) : (
            title
          )}
        </h3>
        {children}
      </div>
    </li>
  );
}
