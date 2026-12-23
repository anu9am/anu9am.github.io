export default function SectionBadge({ label }: { label: string }) {
  return (
    <div className="section-badge flex items-center w-full my-6">
      <div className="flex-1 h-px bg-linear-to-r from-transparent to-border" />
      <h2 className="border bg-primary text-primary-foreground text-sm font-medium rounded-xl px-4 py-1 text-center">
        {label}
      </h2>
      <div className="flex-1 h-px bg-linear-to-l from-transparent to-border" />
    </div>
  );
}
