import { Check, Copy } from "lucide-react";

interface Props {
  text: string;
  label: string;
  kind: "BibTeX" | "Email" | "Application number";
}

export default function CopyButton({ text, label, kind }: Props) {
  const citation = kind === "BibTeX";
  return (
    <div data-clipboard={kind} className="max-w-full min-w-0">
      <button
        type="button"
        data-copy-text={text}
        hidden
        aria-label={label}
        title={label}
        className={
          kind !== "Email"
            ? "group research-link cursor-pointer"
            : "group size-10 rounded-full border bg-background cursor-pointer hover:bg-muted"
        }
      >
        <Copy aria-hidden="true" className="size-4 mx-auto group-data-[copied]:hidden" />
        <Check
          aria-hidden="true"
          className="size-4 mx-auto hidden group-data-[copied]:block text-emerald-700 dark:text-emerald-400"
        />
        {citation && "BibTeX"}
        {kind === "Application number" && "Copy number"}
      </button>
      <span role="status" className="sr-only" />
      {citation && (
        <details className="text-sm">
          <summary className="cursor-pointer underline underline-offset-4">BibTeX</summary>
          <pre className="text-xs whitespace-pre-wrap select-all py-2">{text}</pre>
        </details>
      )}
    </div>
  );
}
