import { cn } from "@/lib/utils";

interface BlurFadeTextProps {
  as?: "h1" | "p";
  text: string;
  className?: string;
}

export default function BlurFadeText({ as: Tag = "h1", text, className }: BlurFadeTextProps) {
  return (
    <Tag className={cn("blur-fade", className)}>
      {text}
    </Tag>
  );
}
