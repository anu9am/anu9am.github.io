import type { ReactNode } from "react";

function heroImage(src: string, institution: boolean) {
  if (!institution) return { src, width: 400, height: 400 };
  if (src === "/Logos/EPFL.svg") {
    return { src: "/Logos/EPFL-wordmark.svg", width: 372, height: 110 };
  }
  return { src: src.replace("/Logos/", "/institution-logos/"), width: 512, height: 512 };
}

interface Props {
  label: string | readonly string[];
  title: ReactNode;
  image?: string;
  alt?: string;
  profile?: boolean;
  institution?: boolean;
  children?: ReactNode;
}

export default function SignalHero({
  label,
  title,
  image,
  alt = "",
  profile = false,
  institution = false,
  children,
}: Props) {
  return (
    <section id="hero" className={profile ? "signal-hero" : "signal-hero detail-hero"}>
      <canvas className="signal-waves" aria-hidden="true" />
      <div className="site-width">
        {typeof label === "string" ? (
          <p className="hero-kicker">{label}</p>
        ) : (
          <ul className="hero-kicker hero-interests" aria-label="Research interests">
            {label.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        )}
        <div className="hero-identity">
          <h1 className="signal-title">{title}</h1>
          {image && (
            <img
              className={institution ? "hero-institution" : "hero-portrait"}
              {...heroImage(image, institution)}
              alt={alt}
            />
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
