// 4:3 SVGs from https://flagicons.lipis.dev/ (see public/flags/LICENSE).
const flags = {
  IN: "/flags/in.svg",
  CH: "/flags/ch.svg",
};

// The adjacent location text already names the country.
export default function CountryFlag({
  country,
  compact = false,
}: {
  country: keyof typeof flags;
  compact?: boolean;
}) {
  return (
    <img
      src={flags[country]}
      alt=""
      width={compact ? 20 : 24}
      height={compact ? 15 : 18}
      className="shrink-0 rounded-[2px] ring-1 ring-foreground/10"
    />
  );
}
