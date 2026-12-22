import type { ReactNode } from "react";

export default function DetailPage({
  type,
  children,
}: {
  type: "PROJECT" | "INTERNSHIP";
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh flex flex-col gap-8 relative">
      <div
        aria-hidden="true"
        className="detail-watermark"
        data-text={type === "INTERNSHIP" ? type : undefined}
      >
        {type}
      </div>
      {children}
    </div>
  );
}
