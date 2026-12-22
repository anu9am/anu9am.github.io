const flags = {
  IN: "https://cdn-icons-png.flaticon.com/512/330/330439.png",
  CH: "https://cdn-icons-png.flaticon.com/512/330/330480.png",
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
      className={compact ? "size-4 shrink-0 object-contain" : "size-5 shrink-0 object-contain"}
    />
  );
}
