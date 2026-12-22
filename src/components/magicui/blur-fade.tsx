import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function BlurFade({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("blur-fade", className)}>{children}</div>;
}
