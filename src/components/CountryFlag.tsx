// Decorative only. The adjacent location text always names the country.
export default function CountryFlag({ country }: { country: "IN" | "CH" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[1em] shrink-0 rounded-full ring-1 ring-border">
      {country === "CH" ? (
        <>
          <path fill="#d52b1e" d="M0 0h24v24H0z" />
          <path stroke="white" strokeWidth="4" d="M5 12h14M12 5v14" />
        </>
      ) : (
        <>
          <path fill="#ff9933" d="M0 0h24v8H0z" />
          <path fill="white" d="M0 8h24v8H0z" />
          <path fill="#138808" d="M0 16h24v8H0z" />
          <circle cx="12" cy="12" r="3.5" fill="none" stroke="#000080" strokeWidth=".65" />
          <circle cx="12" cy="12" r="1.9" fill="none" stroke="#000080" strokeWidth="3.2" strokeDasharray=".25 .2474" />
        </>
      )}
    </svg>
  );
}
