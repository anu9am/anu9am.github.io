import type { ReactNode } from "react";

export default function DetailPage({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  return (
    <>
      {hero}
      <div className="site-width flex flex-col gap-8 pt-6">{children}</div>
    </>
  );
}
