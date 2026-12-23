import type { ReactNode } from "react";

export default function DetailPage({
  hero,
  children,
  study = false,
}: {
  hero: ReactNode;
  children: ReactNode;
  study?: boolean;
}) {
  return (
    <>
      {hero}
      <div data-study={study ? "" : undefined} className="site-width flex flex-col gap-8 pt-6">
        {children}
      </div>
    </>
  );
}
