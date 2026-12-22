import type { ReactNode } from "react";
import SignalWaves from "@/components/SignalWaves";

interface Props {
  label: string | readonly string[];
  title: ReactNode;
  image?: string;
  alt?: string;
  profile?: boolean;
  children?: ReactNode;
}

export default function SignalHero({
  label,
  title,
  image,
  alt = "",
  profile = false,
  children,
}: Props) {
  return (
    <section id="hero" className={profile ? "signal-hero" : "signal-hero detail-hero"}>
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
          <SignalWaves />
          <h1 className="signal-title">{title}</h1>
          {image && (
            <img className="hero-portrait" src={image} width="400" height="400" alt={alt} />
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
